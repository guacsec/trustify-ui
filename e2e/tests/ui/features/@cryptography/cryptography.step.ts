import { createBdd } from "playwright-bdd";
import type { Locator, Page } from "@playwright/test";

import { test } from "../../fixtures";
import { expect } from "../../assertions";
import { Pagination } from "../../pages/Pagination";

const VALID_POLICY_VALUES = ["Compliant", "Warning", "Non-compliant"];

// Shared between the "opens detail card" and "is visible with name" steps within a test run.

let lastClickedItemName: string | null = null;

// --- Detail-card helpers (reused across all drawer step definitions) ---

const getDetailDrawer = (page: Page) =>
  page.locator('[aria-label="page-drawer-content"]');

async function openFirstDetailCard(
  page: Page,
  tabName: RegExp,
  dataLabel: string,
  errorMessage: string,
): Promise<void> {
  const table = page
    .getByRole("tabpanel", { name: tabName })
    .locator('table[aria-label="crypto-table"]');

  await expect(table.locator("tbody tr").first()).toBeVisible({
    timeout: 15000,
  });

  const rows = await table.locator("tbody tr").all();
  if (rows.length === 0) {
    throw new Error(errorMessage);
  }

  const nameButton = rows[0].locator(`td[data-label="${dataLabel}"] button`);
  lastClickedItemName = ((await nameButton.textContent()) ?? "").trim();
  await nameButton.click();
}

// Chromium does not expose the ARIA "term" role for <dt> elements inside
// dl > div > dt (PatternFly's grouped DescriptionList layout), so getByRole("term")
// returns nothing. Use a plain DOM locator instead.
const getDrawerTerm = (drawer: Locator, termName: string) =>
  drawer.locator("dt").filter({ hasText: new RegExp(`^\\s*${termName}\\s*$`) });

const getDrawerTermValue = async (
  drawer: Locator,
  termName: string,
): Promise<string> =>
  (
    (await getDrawerTerm(drawer, termName)
      .locator("xpath=following-sibling::dd[1]")
      .textContent()) ?? ""
  ).trim();

// Fields that may appear in each conditional detail-card section.
// Used by the "shows at least one field when present" step.
const CONDITIONAL_SECTION_FIELDS: Record<string, string[]> = {
  Environment: ["Execution", "Platform", "Certification"],
  "Security levels": ["Classical", "NIST quantum level"],
};

async function verifyLinkedPage(
  page: Page,
  {
    tabName,
    column,
    urlPattern,
    tableAriaLabel,
    paginationId,
    noDataMessage,
  }: {
    tabName: RegExp;
    column: string;
    urlPattern: RegExp;
    tableAriaLabel: string;
    paginationId: string;
    noDataMessage: string;
  },
) {
  const algoTable = page
    .getByRole("tabpanel", { name: tabName })
    .locator('table[aria-label="crypto-table"]');

  await expect(algoTable.getByRole("row").nth(1)).toBeVisible();

  const rows = await algoTable.locator("tbody tr").all();

  let expectedCount: number | null = null;
  let link: Locator | null = null;

  for (const row of rows) {
    const cell = row.locator(`td[data-label="${column}"]`);
    const text = ((await cell.textContent()) ?? "").trim();
    const count = parseInt(text, 10);
    if (!isNaN(count) && count > 0) {
      expectedCount = count;
      link = cell.getByRole("link");
      break;
    }
  }

  if (link === null || expectedCount === null) {
    throw new Error(noDataMessage);
  }

  await link.click();
  await expect(page).toHaveURL(urlPattern);

  const linkedTable = page.locator(`table[aria-label="${tableAriaLabel}"]`);

  // Check for an error state early so a clear message surfaces before the poll times out.
  await expect(
    linkedTable.locator('tbody[aria-label="Table error"]'),
    `The ${column} table is showing an error instead of data`,
  ).not.toBeVisible({ timeout: 15000 });

  // Poll the pagination until it shows the expected item count. Polling avoids
  // races between fast-loading pages (no visible loading state) and slow-loading
  // pages (pagination briefly shows 0 while the fetch is in flight).
  // PF Pagination renders total as "1 - X of N items"; the regex extracts N.
  await expect
    .poll(
      async () => {
        const text = await page
          .locator(`#${paginationId}`)
          .textContent()
          .catch(() => null);
        const match = text?.match(/of\s+([\d,]+)/);
        return match ? parseInt(match[1].replace(/,/g, ""), 10) : null;
      },
      {
        timeout: 15000,
        message: `Expected ${column} page to show ${expectedCount} items`,
      },
    )
    .toBe(expectedCount);
}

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
  "the {string} table has column {string}",
  async ({ page }, tabName: string, column: string) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');
    await expect(
      table.getByRole("columnheader", { name: column, exact: true }),
    ).toBeVisible();
  },
);

Then(
  "the first row of the Keys table has each column populated correctly",
  async ({ page }) => {
    const table = page
      .getByRole("tabpanel", { name: /^Keys/ })
      .locator('table[aria-label="crypto-table"]');

    await expect(table.locator("tbody tr").first()).toBeVisible({
      timeout: 15000,
    });

    const rows = await table.locator("tbody tr").all();
    if (rows.length === 0) {
      throw new Error(
        "The Keys table contains no rows. Check if test data have been ingested.",
      );
    }

    const firstRow = rows[0];

    const getText = async (label: string) =>
      (
        (await firstRow.locator(`td[data-label="${label}"]`).textContent()) ??
        ""
      ).trim();

    const name = await getText("Name");
    if (typeof name !== "string" || name === "") {
      throw new Error(
        `Expected "Name" column to contain a non-empty string, got: "${name}"`,
      );
    }

    const type = await getText("Type");
    if (typeof type !== "string" || type === "") {
      throw new Error(
        `Expected "Type" column to contain a non-empty string, got: "${type}"`,
      );
    }

    const occurrencesText = await getText("Occurrences");
    if (!/^\d[\d,]*$/.test(occurrencesText)) {
      throw new Error(
        `Expected "Occurrences" column to contain a number, got: "${occurrencesText}"`,
      );
    }

    const sbomsText = await getText("SBOMs");
    if (!/^\d[\d,]*$/.test(sbomsText)) {
      throw new Error(
        `Expected "SBOMs" column to contain a number, got: "${sbomsText}"`,
      );
    }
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
  "the user opens the detail card of the first algorithm in the Algorithms table",
  async ({ page }) => {
    await openFirstDetailCard(
      page,
      /^Algorithms/,
      "Algorithm name",
      "No algorithms present in the Algorithms tab. Check that the test data has been ingested.",
    );
  },
);

When(
  "the user opens the detail card of the first key in the Keys table",
  async ({ page }) => {
    await openFirstDetailCard(
      page,
      /^Keys/,
      "Name",
      "No keys present in the Keys tab. Check that the test data has been ingested.",
    );
  },
);

Then(
  "the detail card is visible with the item's name as heading",
  async ({ page }) => {
    const drawer = getDetailDrawer(page);
    await expect(drawer).toBeVisible();
    if (lastClickedItemName) {
      await expect(
        drawer.getByRole("heading", {
          name: lastClickedItemName,
          exact: true,
        }),
      ).toBeVisible();
    }
  },
);

Then(
  "the detail card has a {string} section",
  async ({ page }, sectionName: string) => {
    await expect(
      getDetailDrawer(page).getByText(sectionName, { exact: true }),
    ).toBeVisible();
  },
);

Then(
  "the detail card {string} section has a non-empty {string} field",
  async ({ page }, _sectionName: string, fieldName: string) => {
    const drawer = getDetailDrawer(page);
    await expect(getDrawerTerm(drawer, fieldName)).toBeVisible();
    expect(await getDrawerTermValue(drawer, fieldName)).not.toBe("");
  },
);

Then(
  "the detail card {string} section has a valid policy in the {string} field",
  async ({ page }, _sectionName: string, fieldName: string) => {
    const drawer = getDetailDrawer(page);
    await expect(getDrawerTerm(drawer, fieldName)).toBeVisible();
    expect(VALID_POLICY_VALUES).toContain(
      await getDrawerTermValue(drawer, fieldName),
    );
  },
);

Then(
  "the detail card {string} section shows at least one field when present",
  async ({ page }, sectionName: string) => {
    const drawer = getDetailDrawer(page);
    if (!(await drawer.getByText(sectionName, { exact: true }).isVisible())) {
      return; // Section is not rendered for this item — that is valid.
    }
    const fields = CONDITIONAL_SECTION_FIELDS[sectionName];
    if (!fields) {
      throw new Error(
        `No fields configured for section "${sectionName}". Add it to CONDITIONAL_SECTION_FIELDS.`,
      );
    }
    const visibilities = await Promise.all(
      fields.map((t) => getDrawerTerm(drawer, t).isVisible()),
    );
    expect(
      visibilities.some(Boolean),
      `"${sectionName}" section must show at least one of: ${fields.join(", ")}`,
    ).toBe(true);
  },
);

When(
  "the user sets the {string} table page size to {int}",
  async ({ page }, tabName: string, pageSize: number) => {
    const tabPanel = page.getByRole("tabpanel", {
      name: new RegExp(`^${tabName}`),
    });
    const pagination = await Pagination.fromLocator(
      page,
      tabPanel.locator("#crypto-table-pagination-top"),
    );
    await pagination.selectItemsPerPage(pageSize as 10 | 20 | 50 | 100);
  },
);

Then(
  "the {string} table shows exactly {int} rows",
  async ({ page }, tabName: string, expectedRows: number) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');
    // Count tbodies that contain at least one data cell (td[data-label]), which
    // excludes the single no-data / loading / error tbody that uses a colspan td.
    await expect
      .poll(() => table.locator("tbody:has(td[data-label])").count())
      .toBe(expectedRows);
  },
);

When(
  "the user navigates to the next page of the {string} table",
  async ({ page }, tabName: string) => {
    const tabPanel = page.getByRole("tabpanel", {
      name: new RegExp(`^${tabName}`),
    });
    const pagination = await Pagination.fromLocator(
      page,
      tabPanel.locator("#crypto-table-pagination-top"),
    );
    await pagination.getNextPageButton().click();
  },
);

When(
  "the user sorts the {string} table by {string}",
  async ({ page }, tabName: string, columnName: string) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');
    await table.getByRole("button", { name: columnName, exact: true }).click();
  },
);

Then(
  "the {string} table is sorted {string} by {string}",
  async ({ page }, tabName: string, order: string, columnName: string) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');
    await expect(
      table.getByRole("columnheader", { name: columnName, exact: true }),
    ).toHaveAttribute("aria-sort", order);
  },
);

When(
  "the user filters the {string} table using the {string} filter with value {string}",
  async (
    { page },
    tabName: string,
    filterCategory: string,
    filterValue: string,
  ) => {
    const tabPanel = page.getByRole("tabpanel", {
      name: new RegExp(`^${tabName}`),
    });
    const toolbarEl = tabPanel.locator('[aria-label="crypto-toolbar"]');
    await expect(toolbarEl).toBeVisible();

    // Toolbars with multiple filter categories render a category dropdown toggle.
    // Single-category toolbars (e.g. Keys) skip the toggle and render the input inline.
    const categoryToggle = toolbarEl.locator(
      ".pf-m-toggle-group button.pf-v6-c-menu-toggle",
    );
    if (await categoryToggle.isVisible({ timeout: 2000 })) {
      await categoryToggle.click();
      await page.getByRole("menuitem", { name: filterCategory }).click();
    }

    await toolbarEl.getByRole("textbox").fill(filterValue);
    await page.keyboard.press("Enter");
  },
);

Then(
  "the {string} table shows at least one result",
  async ({ page }, tabName: string) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');
    await expect(table.locator("tbody tr").first()).toBeVisible();
  },
);

Then(
  "the {string} table has a result with {string} in the {string} column",
  async ({ page }, tabName: string, value: string, column: string) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');
    await expect(
      table.locator(`td[data-label="${column}"]`, { hasText: value }).first(),
    ).toBeVisible();
  },
);

Then(
  "clicking the packages count for an algorithm with related packages opens the Packages page with the correct number of packages",
  async ({ page }) => {
    await verifyLinkedPage(page, {
      tabName: /^Algorithms/,
      column: "Packages",
      urlPattern: /\/packages/,
      tableAriaLabel: "Package table",
      paginationId: "package-table-pagination-bottom",
      noDataMessage:
        "No algorithms with related packages are available. This might be a test data issue.",
    });
  },
);

Then(
  "clicking the SBOMs count in the {string} table opens the SBOMs page with the correct number of SBOMs",
  async ({ page }, tabName: string) => {
    await verifyLinkedPage(page, {
      tabName: new RegExp(`^${tabName}`),
      column: "SBOMs",
      urlPattern: /\/sboms/,
      tableAriaLabel: "sbom-table",
      paginationId: "sbom-table-pagination-bottom",
      noDataMessage: `No ${tabName.toLowerCase()} entries with related SBOMs are available. This might be a test data issue.`,
    });
  },
);

Then(
  "there are no duplicate rows in the {string} table",
  async ({ page }, tabName: string) => {
    const table = page
      .getByRole("tabpanel", { name: new RegExp(`^${tabName}`) })
      .locator('table[aria-label="crypto-table"]');

    const rows = await table.locator("tbody tr").all();

    if (rows.length < 2) {
      return;
    }

    // Derive column list from the first row's data-label attributes so this
    // step works for any tab without hardcoding column names.
    const firstRowCells = await rows[0].locator("td[data-label]").all();
    const columns = (
      await Promise.all(
        firstRowCells.map((cell) => cell.getAttribute("data-label")),
      )
    ).filter((l): l is string => l !== null);

    const rowData: string[][] = await Promise.all(
      rows.map(async (row) =>
        Promise.all(
          columns.map(async (col) =>
            (
              (await row.locator(`td[data-label="${col}"]`).textContent()) ?? ""
            ).trim(),
          ),
        ),
      ),
    );

    for (let i = 0; i < rowData.length - 1; i++) {
      const current = rowData[i];
      const next = rowData[i + 1];
      const isDuplicate = columns.every((_, j) => current[j] === next[j]);
      expect(
        isDuplicate,
        `Row ${i + 1} and row ${i + 2} are identical: ${JSON.stringify(current)}`,
      ).toBe(false);
    }
  },
);
