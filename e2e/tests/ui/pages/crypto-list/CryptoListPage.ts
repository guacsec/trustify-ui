import type { Page } from "@playwright/test";

import { Navigation } from "../Navigation";
import { Pagination } from "../Pagination";
import { Table } from "../Table";
import { Toolbar } from "../Toolbar";

const ALGORITHM_COLUMNS = [
  "Algorithm name",
  "Primitive",
  "Occurrences",
  "Policy",
  "Recommendation",
  "Usage",
  "Packages",
  "SBOMs",
] as const;

export class CryptoListPage {
  private readonly _page: Page;

  private constructor(page: Page) {
    this._page = page;
  }

  static async build(page: Page) {
    const navigation = await Navigation.build(page);
    await navigation.goToSidebar("Cryptography");
    return new CryptoListPage(page);
  }

  // Both Algorithms and Keys tabs render tables and toolbars with the same
  // aria-labels simultaneously. Scope to the Algorithms tabpanel so locators
  // resolve to exactly one element.
  private algorithmsTabPanel() {
    return this._page.getByRole("tabpanel", { name: /^Algorithms/ });
  }

  async getToolbar() {
    const toolbarLocator = this.algorithmsTabPanel().locator(
      '[aria-label="crypto-toolbar"]',
    );
    // "Filter" is the current dropdown label for name search (UI bug: should be "Name").
    return Toolbar.fromLocator(this._page, toolbarLocator, {
      Filter: "string",
      Primitive: "string",
      Usage: "string",
    });
  }

  async getTable() {
    const tableLocator = this.algorithmsTabPanel().locator(
      'table[aria-label="crypto-table"]',
    );
    return Table.fromLocator(this._page, tableLocator, ALGORITHM_COLUMNS, []);
  }

  async getPagination(top: boolean = true) {
    const paginationLocator = this.algorithmsTabPanel().locator(
      `#crypto-table-pagination-${top ? "top" : "bottom"}`,
    );
    return Pagination.fromLocator(this._page, paginationLocator);
  }
}
