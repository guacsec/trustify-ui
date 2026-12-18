import { BrowserRouter } from "react-router-dom";

import { fireEvent, render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

import type { HubRequestParams } from "@app/api/models";
import type { SbomModel } from "@app/client";
import {
  FILTER_TEXT_CATEGORY_KEY,
  TablePersistenceKeyPrefixes,
} from "@app/Constants";

const mockModels: SbomModel[] = [
  {
    id: "model-1",
    name: "claude-4-opus",
    properties: {},
    purls: [],
    sbom_count: 1,
  },
  {
    id: "model-2",
    name: "llama-3-70b",
    properties: {},
    purls: [],
    sbom_count: 2,
  },
];

const mockUseFetchAllModels = vi.fn();

vi.mock("@app/queries/models", () => ({
  useFetchAllModels: (...args: unknown[]) => {
    mockUseFetchAllModels(...args);
    return {
      result: { data: mockModels, total: mockModels.length, params: {} },
      isFetching: false,
      fetchError: null,
      refetch: vi.fn(),
    };
  },
}));

import { ModelList } from "./model-list";

describe("ModelList search toolbar", () => {
  const renderAt = (url = "/models") => {
    window.history.pushState({}, "", url);
    return render(
      <BrowserRouter>
        <ModelList />
      </BrowserRouter>,
    );
  };

  const lastRequestParams = (): HubRequestParams =>
    (mockUseFetchAllModels.mock.calls.at(-1)?.[0] as HubRequestParams) ?? {};

  beforeEach(() => {
    mockUseFetchAllModels.mockClear();
  });

  /**
   * Verifies that the Models toolbar renders the search field directly without
   * any Filter or Search category selector dropdown.
   */
  it("renders the search input directly without a filter category dropdown", () => {
    // Given the Models page rendered with default state
    renderAt("/models");

    // When inspecting the toolbar controls
    const toolbar = screen.getByLabelText("model-toolbar");
    const searchInput = within(toolbar).getByLabelText("Search filter");

    // Then the search field is immediately usable and no category dropdown exists
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute("placeholder", "Search");
    expect(
      within(toolbar).queryByRole("button", { name: "filtered-by" }),
    ).not.toBeInTheDocument();
    expect(
      within(toolbar).queryByRole("button", { name: /^Filter$/i }),
    ).not.toBeInTheDocument();
    expect(
      within(toolbar).queryByRole("button", { name: /^Search$/i }),
    ).not.toBeInTheDocument();
    expect(
      toolbar.querySelector(".pf-m-toggle-group button.pf-v6-c-menu-toggle"),
    ).toBeNull();
  });

  /**
   * Verifies that typing and submitting a query passes the filter parameter to
   * the models query, persists it in the URL, and displays a Search chip that
   * can be cleared to restore unfiltered results.
   */
  it("applies and clears a search query", () => {
    // Given the Models page rendered with no active filters
    renderAt("/models");
    const toolbar = screen.getByLabelText("model-toolbar");
    const searchInput = within(toolbar).getByLabelText("Search filter");

    // When entering a search query and pressing Enter
    fireEvent.change(searchInput, { target: { value: "claude-4-opus" } });
    fireEvent.keyDown(searchInput, { key: "Enter" });

    // Then the query params, URL persistence, and Search chip reflect the filter
    expect(lastRequestParams().filters).toEqual([
      {
        field: FILTER_TEXT_CATEGORY_KEY,
        operator: "~",
        value: "claude-4-opus",
      },
    ]);
    const params = new URLSearchParams(window.location.search);
    const filtersKey = `${TablePersistenceKeyPrefixes.models}:filters`;
    expect(JSON.parse(params.get(filtersKey) ?? "null")).toEqual({
      "": ["claude-4-opus"],
    });
    expect(within(toolbar).getByText("Search")).toBeInTheDocument();
    expect(within(toolbar).getByText("claude-4-opus")).toBeInTheDocument();

    // When clearing all filters
    mockUseFetchAllModels.mockClear();
    fireEvent.click(
      within(toolbar).getByRole("button", { name: "Clear all filters" }),
    );

    // Then the filter is removed from both the request params and toolbar chips
    expect(lastRequestParams().filters).toBeUndefined();
    expect(
      within(toolbar).queryByText("claude-4-opus"),
    ).not.toBeInTheDocument();
  });
});
