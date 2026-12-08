// @ts-check

import { test } from "../../fixtures";
import { login } from "../../helpers/Auth";
import {
  testClearAllFilters,
  testFilterMatches,
  testFilterShowsEmptyState,
} from "../common/filter-test-helpers";
import { CryptoListPage } from "./CryptoListPage";

test.describe("Filter validations", { tag: "@filtering" }, () => {
  test.beforeEach(async ({ page }) => {
    await login(page);
  });

  testFilterMatches("Filter by algorithm name", {
    filters: { Filter: "SHA" },
    assertions: { columnName: "Algorithm name", value: "SHA" },
    getConfig: async ({ page }) => {
      const listPage = await CryptoListPage.build(page);
      return {
        toolbar: await listPage.getToolbar(),
        table: await listPage.getTable(),
      };
    },
  });

  testFilterMatches("Filter by primitive", {
    filters: { Filter: "hash" },
    assertions: { columnName: "Primitive", value: "hash" },
    getConfig: async ({ page }) => {
      const listPage = await CryptoListPage.build(page);
      return {
        toolbar: await listPage.getToolbar(),
        table: await listPage.getTable(),
      };
    },
  });

  testFilterMatches("Filter by usage", {
    filters: { Filter: "verify" },
    assertions: { columnName: "Usage", value: "verify" },
    getConfig: async ({ page }) => {
      const listPage = await CryptoListPage.build(page);
      return {
        toolbar: await listPage.getToolbar(),
        table: await listPage.getTable(),
      };
    },
  });

  testFilterShowsEmptyState("Filter with non-existent algorithm name", {
    filters: { Filter: "this-algorithm-does-not-exist-xyzzy" },
    getConfig: async ({ page }) => {
      const listPage = await CryptoListPage.build(page);
      return {
        toolbar: await listPage.getToolbar(),
        table: await listPage.getTable(),
      };
    },
  });

  testClearAllFilters({
    filters: { Filter: "SHA" },
    getConfig: async ({ page }) => {
      const listPage = await CryptoListPage.build(page);
      return {
        toolbar: await listPage.getToolbar(),
        table: await listPage.getTable(),
      };
    },
  });
});
