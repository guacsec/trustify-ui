import { MemoryRouter } from "react-router-dom";

import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { vi } from "vitest";

import "@app/dayjs";
import type { Importer, ImporterReport } from "@app/client";

const { mockImporters, mockReports } = vi.hoisted(() => {
  const buildImporter = (index: number): Importer => ({
    name: `importer-${String(index).padStart(2, "0")}`,
    state: "waiting",
    lastChange: "2026-01-01T00:00:00Z",
    configuration: {
      sbom: {
        description: `Test importer ${index}`,
        disabled: false,
        period: "1h",
        source: `https://example.com/importer-${index}`,
      },
    },
  });

  const buildReport = (importerName: string, index: number): ImporterReport => {
    const day = String(index).padStart(2, "0");
    return {
      id: `report-${day}`,
      importer: importerName,
      creation: `2026-01-${day}T01:00:00Z`,
      report: {
        startDate: `2026-01-${day}T00:00:00Z`,
        endDate: `2026-01-${day}T00:05:00Z`,
        numberOfItems: index * 10,
      },
    };
  };

  return {
    mockImporters: Array.from({ length: 12 }, (_, idx) =>
      buildImporter(idx + 1),
    ),
    mockReports: Array.from({ length: 25 }, (_, idx) =>
      buildReport("importer-01", idx + 1),
    ),
  };
});

vi.mock("@app/queries/importers", () => ({
  useFetchImporters: () => ({
    importers: mockImporters,
    isFetching: false,
    fetchError: null,
    refetch: vi.fn(),
  }),
  useFetchImporterReports: () => ({
    result: {
      data: mockReports,
      total: mockReports.length,
    },
    isFetching: false,
    fetchError: null,
    refetch: vi.fn(),
  }),
  useUpdateImporterMutation: () => ({
    mutate: vi.fn(),
  }),
}));

import { ImporterList } from "./importer-list";

describe("ImporterList pagination defaults", () => {
  const renderComponent = () =>
    render(
      <MemoryRouter>
        <ImporterList />
      </MemoryRouter>,
    );

  it("defaults the Importers table to 10 items per page", () => {
    renderComponent();

    const importerTable = screen.getByLabelText("Importer table");
    const nameCells = importerTable.querySelectorAll('td[data-label="Name"]');

    expect(nameCells).toHaveLength(10);

    const topPagination = document.getElementById(
      "importer-table-pagination-top",
    );
    expect(topPagination).toHaveTextContent("1 - 10 of 12");
  });

  it("defaults the expanded Importer reports table to 10 items per page and matches the per-page selector", async () => {
    renderComponent();

    const importerTable = screen.getByLabelText("Importer table");
    const expandButton = importerTable.querySelector<HTMLButtonElement>(
      'button[aria-label="Details"]',
    );
    expect(expandButton).not.toBeNull();

    fireEvent.click(expandButton!);

    const reportTable = screen.getByLabelText("Report table");
    expect(
      reportTable.querySelectorAll('td[data-label="Start date"]'),
    ).toHaveLength(10);

    const reportTopPagination = document.getElementById(
      "report-table-pagination-top",
    );
    expect(reportTopPagination).toHaveTextContent("1 - 10 of 25");

    // Open the per-page selector and verify 10 per page is currently selected
    const perPageToggle = reportTopPagination!.querySelector<HTMLButtonElement>(
      'button[aria-haspopup="listbox"], button.pf-v6-c-menu-toggle',
    );
    expect(perPageToggle).not.toBeNull();

    await act(async () => {
      fireEvent.click(perPageToggle!);
    });

    let menu = document.querySelector<HTMLElement>(".pf-v6-c-menu");
    expect(menu).not.toBeNull();
    const tenPerPageOption = menu!.querySelector<HTMLButtonElement>(
      'li[data-action="per-page-10"] button',
    );
    expect(tenPerPageOption).toHaveClass("pf-m-selected");
    expect(within(menu!).getByText(/10 per page/i)).toBeInTheDocument();

    // Switch to 20 per page and verify 20 rows are displayed and 20 per page is selected
    const twentyPerPageButton = within(menu!).getByText(/20 per page/i);
    await act(async () => {
      fireEvent.click(twentyPerPageButton);
    });

    expect(
      reportTable.querySelectorAll('td[data-label="Start date"]'),
    ).toHaveLength(20);
    expect(reportTopPagination).toHaveTextContent("1 - 20 of 25");

    await act(async () => {
      fireEvent.click(perPageToggle!);
    });

    menu = document.querySelector<HTMLElement>(".pf-v6-c-menu");
    expect(menu).not.toBeNull();
    expect(
      menu!.querySelector<HTMLButtonElement>(
        'li[data-action="per-page-20"] button',
      ),
    ).toHaveClass("pf-m-selected");
    expect(
      menu!.querySelector<HTMLButtonElement>(
        'li[data-action="per-page-10"] button',
      ),
    ).not.toHaveClass("pf-m-selected");
  });
});
