// @ts-check

import { expect } from "../../assertions";
import { test } from "../../fixtures";
import { login } from "../../helpers/Auth";
import { ModelListPage } from "./ModelListPage";

test.describe("Filter validations", { tag: "@filtering" }, () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  /**
   * Verifies that the Models toolbar renders the search input directly without
   * a Filter or Search category dropdown.
   */
  test("Renders direct search input without filter dropdown", async ({
    page,
  }) => {
    // Given the Models list page
    const listPage = await ModelListPage.build(page);
    const toolbar = await listPage.getToolbar();

    // Then the search textbox is visible directly and no category dropdown exists
    await expect(
      toolbar._toolbar.getByRole("textbox", { name: "Search filter" }),
    ).toBeVisible();
    await expect(
      toolbar._toolbar.locator('button[aria-label="filtered-by"]'),
    ).toHaveCount(0);
  });

  /**
   * Verifies that entering and clearing a search query filters the Models table
   * and restores unfiltered results.
   */
  test("Search matches model name and clears filters", async ({ page }) => {
    // Given the Models list page with ingested models
    const listPage = await ModelListPage.build(page);
    const toolbar = await listPage.getToolbar();
    const table = await listPage.getTable();

    // When searching for an existing model directly in the search input
    await listPage.search("claude-4-opus");

    // Then the Search label chip and matching model row are displayed
    await expect(toolbar).toHaveLabels({ Search: "claude-4-opus" });
    await expect(table).toHaveColumnWithValue("Name", "claude-4-opus");

    // When clearing all filters
    await toolbar.clearAllFilters();

    // Then filter chips are removed and table rows remain visible
    await expect(toolbar).toHaveNoLabels();
    await expect(table).toHaveColumnWithValue("Name", "claude-4-opus");
  });

  /**
   * Verifies that searching for a non-existent model shows the empty state and
   * clearing restores results.
   */
  test("Search with non-existent model shows empty state", async ({ page }) => {
    // Given the Models list page
    const listPage = await ModelListPage.build(page);
    const toolbar = await listPage.getToolbar();
    const table = await listPage.getTable();

    // When searching for a model name that does not exist
    await listPage.search("nonexistent-model-12345");

    // Then the empty state is shown
    await expect(toolbar).toHaveLabels({ Search: "nonexistent-model-12345" });
    await expect(table).toHaveEmptyState();

    // When clearing all filters
    await toolbar.clearAllFilters();

    // Then results are restored
    await expect(toolbar).toHaveNoLabels();
    await expect(table).toHaveColumnWithValue("Name", "claude-4-opus");
  });
});
