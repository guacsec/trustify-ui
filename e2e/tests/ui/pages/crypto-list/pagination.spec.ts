// @ts-check

import { expect } from "../../assertions";
import { test } from "../../fixtures";
import { login } from "../../helpers/Auth";
import { CryptoListPage } from "./CryptoListPage";

test.describe("Pagination validations", { tag: "@tier1" }, () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  test("Navigation button validations", async ({ page }) => {
    const listPage = await CryptoListPage.build(page);
    const pagination = await listPage.getPagination();

    await expect(pagination).toBeFirstPage();
    await expect(pagination).toHaveNextPage();

    await pagination.getNextPageButton().click();

    await expect(pagination).toHavePreviousPage();
  });

  test("Items per page changes row count", async ({ page }) => {
    const listPage = await CryptoListPage.build(page);
    const pagination = await listPage.getPagination();
    const table = await listPage.getTable();

    await pagination.selectItemsPerPage(10);
    await expect(table).toHaveNumberOfRows({ equal: 10 });

    await pagination.selectItemsPerPage(20);
    await expect(table).toHaveNumberOfRows({ greaterThan: 10, lessThan: 21 });
  });
});
