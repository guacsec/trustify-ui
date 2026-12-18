import type { Page } from "@playwright/test";

import { expect } from "../../assertions";
import { Navigation } from "../Navigation";
import { Pagination } from "../Pagination";
import { Table } from "../Table";
import { Toolbar } from "../Toolbar";

/**
 * Page object for the Models list page (`/models`).
 */
export class ModelListPage {
  private readonly _page: Page;

  private constructor(page: Page) {
    this._page = page;
  }

  /**
   * Navigates to the Models list page via the sidebar and builds the page object.
   */
  static async build(page: Page) {
    const navigation = await Navigation.build(page);
    await navigation.goToSidebar("Models");

    return new ModelListPage(page);
  }

  /**
   * Returns the Models toolbar page object.
   */
  async getToolbar() {
    return await Toolbar.build(this._page, "model-toolbar", {
      Search: "string",
    });
  }

  /**
   * Returns the Models table page object.
   */
  async getTable() {
    return await Table.build(
      this._page,
      "model-table",
      ["Name", "Supplied by", "License", "SBOMs"],
      [],
    );
  }

  /**
   * Returns the top or bottom pagination control for the Models table.
   */
  async getPagination(top: boolean = true) {
    return await Pagination.build(
      this._page,
      `model-table-pagination-${top ? "top" : "bottom"}`,
    );
  }

  /**
   * Submits a text query directly into the Models search input (without using
   * a filter category dropdown).
   */
  async search(query: string) {
    const toolbar = await this.getToolbar();
    const searchInput = toolbar._toolbar.getByRole("textbox", {
      name: "Search filter",
    });
    await expect(searchInput).toBeVisible();
    await searchInput.fill(query);
    await this._page.keyboard.press("Enter");
  }
}
