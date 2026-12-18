import { renderHook, waitFor } from "@testing-library/react";

import { useColumnState } from "./useColumnState";

describe("useColumnState", () => {
  const columnsKey = "crypto-algorithms";

  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  /** Verifies that persisted column entries refresh their labels from supportedColumns while preserving visibility and order. */
  it("refreshes stale persisted column labels while preserving visibility and order", async () => {
    // Given persisted columns with an outdated label, custom visibility, and custom order
    window.localStorage.setItem(
      columnsKey,
      JSON.stringify([
        { id: "policy", label: "Policy", isVisible: false },
        { id: "name", label: "Algorithm name", isVisible: true },
      ]),
    );

    // When rendering useColumnState with the updated column label
    const { result } = renderHook(() =>
      useColumnState({
        columnsKey,
        supportedColumns: {
          name: "Algorithm name",
          policy: "PQC compliance",
        },
      }),
    );

    // Then the persisted label is refreshed while visibility and order are preserved
    await waitFor(() => {
      expect(result.current.columns).toEqual([
        { id: "policy", label: "PQC compliance", isVisible: false },
        { id: "name", label: "Algorithm name", isVisible: true },
      ]);
    });
    expect(JSON.parse(window.localStorage.getItem(columnsKey) ?? "[]")).toEqual(
      [
        { id: "policy", label: "PQC compliance", isVisible: false },
        { id: "name", label: "Algorithm name", isVisible: true },
      ],
    );
  });

  /** Verifies that adding or removing columns reconciles against supportedColumns while retaining existing visibility. */
  it("reconciles added and removed columns while preserving visibility for surviving columns", async () => {
    // Given persisted columns with one removed column and one missing new column
    window.localStorage.setItem(
      columnsKey,
      JSON.stringify([
        { id: "policy", label: "Policy", isVisible: false },
        { id: "legacy", label: "Legacy", isVisible: true },
      ]),
    );

    // When rendering useColumnState with the current supported columns
    const { result } = renderHook(() =>
      useColumnState({
        columnsKey,
        supportedColumns: {
          name: "Algorithm name",
          policy: "PQC compliance",
        },
      }),
    );

    // Then the removed column is dropped, new column is added, and surviving visibility is kept with the updated label
    await waitFor(() => {
      expect(result.current.columns).toEqual([
        {
          id: "name",
          label: "Algorithm name",
          isVisible: true,
          isIdentity: undefined,
        },
        {
          id: "policy",
          label: "PQC compliance",
          isVisible: false,
          isIdentity: undefined,
        },
      ]);
    });
  });
});
