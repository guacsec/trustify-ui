import { createBdd } from "playwright-bdd";

import { test } from "../../fixtures";
import { expect } from "../../assertions";
import { Pagination } from "../../pages/Pagination";
import { Toolbar } from "../../pages/Toolbar";

const VALID_POLICY_VALUES = ["Compliant", "Warning", "Non-compliant"];

export const { Given, When, Then } = createBdd(test);

// KPI card labels map to their data-testid attributes as defined in crypto-list.tsx.
// Using data-testid keeps the locator stable even when count or percentage values
// on the card change between test runs.
const KPI_TESTID: Record<string, string> = {
  "Compliant algorithms": "kpi-compliant",
  "Algorithms with warnings": "kpi-warning",
  "Non-compliant algorithms": "kpi-non-compliant",
};

// Navigate to a lightweight page to avoid heavy Dashboard data loading while
// still having the full application shell (sidebar) rendered.
When("User is on any application page", async ({ page }) => {
  await page.goto("/importers");
  await page.waitForLoadState("networkidle");
});

Then(
  "a {string} navigation link should be visible in the sidebar",
  async ({ page }, linkName: string) => {
    const sidebar = page.getByRole("navigation", { name: "nav-sidebar" });
    await expect(sidebar.getByRole("link", { name: linkName })).toBeVisible();
  },
);

Then(
  "the {string} sidebar link should point to {string}",
  async ({ page }, linkName: string, expectedHref: string) => {
    const sidebar = page.getByRole("navigation", { name: "nav-sidebar" });
    const link = sidebar.getByRole("link", { name: linkName });
    await expect(link).toHaveAttribute("href", expectedHref);
  },
);

Then(
  "the application navigates to the {string} URL",
  async ({ page }, path: string) => {
    await expect(page).toHaveURL(new RegExp(`${path}(/.*)?$`));
  },
);

Then("the KPI card {string} is visible", async ({ page }, label: string) => {
  const testId = KPI_TESTID[label];
  if (!testId) {
    throw new Error(
      `Unknown KPI card label "${label}". ` +
        `Valid labels: ${Object.keys(KPI_TESTID).join(", ")}`,
    );
  }
  await expect(page.getByTestId(testId)).toBeVisible();
});

Then(
  "the Algorithms table has column {string}",
  async ({ page }, column: string) => {
    const table = page
      .getByRole("tabpanel", { name: /^Algorithms/ })
      .locator('table[aria-label="crypto-table"]');
    await expect(
      table.getByRole("columnheader", { name: column, exact: true }),
    ).toBeVisible();
  },
);

Then("the Algorithms tab count matches the KPI total", async ({ page }) => {
  const tabText = await page
    .getByRole("tab", { name: /^Algorithms/ })
    .textContent();
  const tabCount = parseInt(tabText!.match(/\((\d+)\)/)?.[1] ?? "", 10);

  // The KPI cards show "{count} of {total} algorithms" in a <small> element.
  // All three cards share the same total, so we read it from the first one.
  const smallText = await page
    .getByTestId("kpi-compliant")
    .locator("small")
    .textContent();
  const kpiTotal = parseInt(
    smallText!.match(/of (\d+) algorithms/)?.[1] ?? "",
    10,
  );

  expect(tabCount).not.toBeNaN();
  expect(kpiTotal).not.toBeNaN();
  expect(tabCount).toBe(kpiTotal);
});

Then(
  "the first row of the Algorithms table has each column populated correctly",
  async ({ page }) => {
    const table = page
      .getByRole("tabpanel", { name: /^Algorithms/ })
      .locator('table[aria-label="crypto-table"]');

    // Wait for at least one data row to be present before reading cell values.
    await expect(table.getByRole("row").nth(1)).toBeVisible();

    const getText = async (label: string) =>
      (await table
        .locator(`td[data-label="${label}"]`)
        .first()
        .textContent())!.trim();

    expect(await getText("Algorithm name")).not.toBe("");

    // Occurrences, Packages, SBOMs must be integer values (commas allowed for thousands).
    for (const numericColumn of ["Occurrences", "Packages", "SBOMs"]) {
      expect(await getText(numericColumn)).toMatch(/^\d[\d,]*$/);
    }

    expect(VALID_POLICY_VALUES).toContain(await getText("Policy"));
  },
);

When(
  "the user sets the Algorithms table page size to {int}",
  async ({ page }, pageSize: number) => {
    const tabPanel = page.getByRole("tabpanel", { name: /^Algorithms/ });
    const pagination = await Pagination.fromLocator(
      page,
      tabPanel.locator("#crypto-table-pagination-top"),
    );
    await pagination.selectItemsPerPage(pageSize as 10 | 20 | 50 | 100);
  },
);

Then(
  "the Algorithms table shows exactly {int} rows",
  async ({ page }, expectedRows: number) => {
    const table = page
      .getByRole("tabpanel", { name: /^Algorithms/ })
      .locator('table[aria-label="crypto-table"]');
    await expect
      .poll(() => table.locator('td[data-label="Algorithm name"]').count())
      .toBe(expectedRows);
  },
);

When(
  "the user navigates to the next page of the Algorithms table",
  async ({ page }) => {
    const tabPanel = page.getByRole("tabpanel", { name: /^Algorithms/ });
    const pagination = await Pagination.fromLocator(
      page,
      tabPanel.locator("#crypto-table-pagination-top"),
    );
    await pagination.getNextPageButton().click();
  },
);

When(
  "the user sorts the Algorithms table by {string}",
  async ({ page }, columnName: string) => {
    const table = page
      .getByRole("tabpanel", { name: /^Algorithms/ })
      .locator('table[aria-label="crypto-table"]');
    await table.getByRole("button", { name: columnName, exact: true }).click();
  },
);

Then(
  "the Algorithms table is sorted {string} by {string}",
  async ({ page }, order: string, columnName: string) => {
    const table = page
      .getByRole("tabpanel", { name: /^Algorithms/ })
      .locator('table[aria-label="crypto-table"]');
    await expect(
      table.getByRole("columnheader", { name: columnName, exact: true }),
    ).toHaveAttribute("aria-sort", order);
  },
);

When(
  "the user filters the Algorithms table using the {string} filter with value {string}",
  async ({ page }, filterCategory: string, filterValue: string) => {
    const tabPanel = page.getByRole("tabpanel", { name: /^Algorithms/ });
    const toolbar = await Toolbar.fromLocator(
      page,
      tabPanel.locator('[aria-label="crypto-toolbar"]'),
      { Filter: "string", Primitive: "string", Usage: "string" },
    );
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await toolbar.applyFilter({ [filterCategory]: filterValue } as any);
  },
);

Then("the Algorithms table shows at least one result", async ({ page }) => {
  const table = page
    .getByRole("tabpanel", { name: /^Algorithms/ })
    .locator('table[aria-label="crypto-table"]');
  await expect(table.locator("tbody tr").first()).toBeVisible();
});

Then(
  "the Algorithms table has a result with {string} in the {string} column",
  async ({ page }, value: string, column: string) => {
    const table = page
      .getByRole("tabpanel", { name: /^Algorithms/ })
      .locator('table[aria-label="crypto-table"]');
    await expect(
      table.locator(`td[data-label="${column}"]`, { hasText: value }).first(),
    ).toBeVisible();
  },
);
