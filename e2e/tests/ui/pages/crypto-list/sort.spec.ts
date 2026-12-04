// @ts-check

import { expect } from "../../assertions";
import { test } from "../../fixtures";
import { login } from "../../helpers/Auth";
import { CryptoListPage } from "./CryptoListPage";

test.describe("Sort validations", { tag: "@tier1" }, () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("Sort by Algorithm name ascending then descending", async ({ page }) => {
    const listPage = await CryptoListPage.build(page);
    const table = await listPage.getTable();

    await table.clickSortBy("Algorithm name");
    await expect(table).toBeSortedBy("Algorithm name", "ascending");

    await table.clickSortBy("Algorithm name");
    await expect(table).toBeSortedBy("Algorithm name", "descending");
  });
});
