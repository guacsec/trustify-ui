import React from "react";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { vi } from "vitest";

import { MAX_ITEMS_PER_PAGE } from "@app/Constants";
import type { HubRequestParams } from "@app/api/models";
import type { ListRelatedPackagesData } from "@app/client";

import type { CryptoAlgorithm, CryptoPolicySummary } from "./crypto-context";

const mockSummary: CryptoPolicySummary = {
  total: 22,
  compliant: 9,
  warning: 5,
  non_compliant: 8,
};

const mockAlgorithms: CryptoAlgorithm[] = [
  {
    sbom_id: "test-sbom-id",
    node_id: "alg-1",
    name: "AES-256-GCM",
    asset_type: "algorithm",
    oid: null,
    properties: { primitive: "pke", cryptoFunctions: ["keygen"] },
    policy_status: "compliant",
    packages_count: 0,
    sboms_count: 0,
  },
  {
    sbom_id: "test-sbom-id",
    node_id: "alg-2",
    name: "RSA-2048",
    asset_type: "algorithm",
    oid: null,
    properties: {
      primitive: "signature",
      parameterSetIdentifier: "2048",
    },
    policy_status: "non_compliant",
    packages_count: 0,
    sboms_count: 0,
  },
];

const mockKeys: CryptoAlgorithm[] = [
  {
    sbom_id: "test-sbom-id",
    node_id: "key-1",
    name: "my-rsa-key",
    asset_type: "related-crypto-material",
    oid: null,
    properties: { type: "private-key" },
    policy_status: "compliant",
    packages_count: 0,
    sboms_count: 0,
  },
];

let mockAlgorithmResponse = mockAlgorithms;
let mockKeyResponse = mockKeys;
const fetchCryptoAlgorithmsSpy = vi.hoisted(() => vi.fn());

const listRelatedPackages = vi.hoisted(() => vi.fn());
vi.mock("@app/client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@app/client")>()),
  listRelatedPackages,
}));

vi.mock("@app/queries/crypto", () => ({
  useFetchCryptoPolicySummary: () => ({
    result: mockSummary,
    isFetching: false,
    fetchError: null,
    refetch: vi.fn(),
  }),
  useFetchCryptoAlgorithms: (
    params: HubRequestParams,
    _disable: boolean,
    assetType?: string,
  ) => {
    fetchCryptoAlgorithmsSpy(params, assetType);
    const items =
      assetType === "related-crypto-material"
        ? mockKeyResponse
        : mockAlgorithmResponse;
    const { page } = params;
    const offset = page ? (page.pageNumber - 1) * page.itemsPerPage : 0;
    return {
      result: {
        data: page ? items.slice(offset, offset + page.itemsPerPage) : items,
        total: items.length,
        params,
      },
      isFetching: false,
      fetchError: null,
      refetch: vi.fn(),
    };
  },
}));

vi.mock("@app/components/DocumentMetadata", () => ({
  DocumentMetadata: () => null,
}));

vi.mock("@app/components/LoadingWrapper", () => ({
  LoadingWrapper: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

import { CryptoList } from "./crypto-list";

/** Verifies that the page renders the title, KPI cards, tabs, and table content. */
// Table pagination interactions need extra headroom under coverage on CI runners.
describe("CryptoList", { timeout: 15_000 }, () => {
  beforeEach(() => {
    mockAlgorithmResponse = mockAlgorithms;
    mockKeyResponse = mockKeys;
    listRelatedPackages.mockReset();
  });

  afterEach(() => {
    window.history.replaceState({}, "", "/");
  });

  const createQueryClient = () =>
    new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const renderComponent = (
    Router: React.ComponentType<React.PropsWithChildren> = MemoryRouter,
    client = createQueryClient(),
  ) =>
    render(
      <QueryClientProvider client={client}>
        <Router>
          <CryptoList />
        </Router>
      </QueryClientProvider>,
    );
  const renderBrowserComponent = () => renderComponent(BrowserRouter);

  const getLastAlgorithmCall = () => {
    const calls = (
      fetchCryptoAlgorithmsSpy.mock.calls as [
        HubRequestParams,
        string | undefined,
      ][]
    ).filter(([, assetType]) => assetType === "algorithm");
    expect(calls.length).toBeGreaterThan(0);
    return calls[calls.length - 1];
  };

  const submitAlgorithmFilter = async (
    toolbar: HTMLElement,
    category: string,
    placeholder: string,
    value: string,
  ) => {
    await act(async () => {
      fireEvent.click(within(toolbar).getByLabelText("filtered-by"));
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("menuitem", { name: category }));
    });
    const input = within(toolbar).getByPlaceholderText(placeholder);
    expect(input).toBeVisible();
    fireEvent.change(input, { target: { value } });
    fireEvent.keyDown(input, { key: "Enter" });
  };

  /** Verifies that the page title is rendered. */
  it("renders the page title", () => {
    renderComponent();
    expect(screen.getByText("Cryptography")).toBeInTheDocument();
  });

  /** Verifies that the compliant algorithms KPI card shows the correct percentage and count. */
  it("displays the compliant algorithms KPI card with correct values", () => {
    renderComponent();

    const card = screen.getByTestId("kpi-compliant");
    expect(card).toHaveTextContent("41%");
    expect(card).toHaveTextContent("9 of 22 algorithms");
    expect(card).toHaveTextContent("Compliant algorithms");
  });

  /** Verifies that the warning algorithms KPI card shows the correct percentage and count. */
  it("displays the warning algorithms KPI card with correct values", () => {
    renderComponent();

    const card = screen.getByTestId("kpi-warning");
    expect(card).toHaveTextContent("23%");
    expect(card).toHaveTextContent("5 of 22 algorithms");
    expect(card).toHaveTextContent("Algorithms with warnings");
  });

  /** Verifies that the non-compliant algorithms KPI card shows the correct percentage and count. */
  it("displays the non-compliant algorithms KPI card with correct values", () => {
    renderComponent();

    const card = screen.getByTestId("kpi-non-compliant");
    expect(card).toHaveTextContent("36%");
    expect(card).toHaveTextContent("8 of 22 algorithms");
    expect(card).toHaveTextContent("Non-compliant algorithms");
  });

  /** Verifies that both Algorithms and Keys tabs are rendered with item counts. */
  it("renders tabs with item counts", () => {
    renderComponent();

    expect(screen.getByText("Algorithms (2)")).toBeInTheDocument();
    expect(screen.getByText("Keys (1)")).toBeInTheDocument();
  });

  /** Verifies that the Algorithms tab renders all 8 table columns. */
  it("renders all 8 algorithm table columns", () => {
    renderComponent();

    expect(screen.getByText("Algorithm name")).toBeInTheDocument();
    expect(screen.getByText("Primitive")).toBeInTheDocument();
    expect(screen.getAllByText("Occurrences").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Policy")).toBeInTheDocument();
    expect(screen.getByText("Recommendation")).toBeInTheDocument();
    expect(screen.getAllByText("Usage").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Packages")).toBeInTheDocument();
    expect(screen.getAllByText("SBOMs").length).toBeGreaterThanOrEqual(1);
  });

  /** Only a non-empty Packages result should offer navigation. */
  it("links only packages with a PURL for the asset in its own SBOM", async () => {
    mockAlgorithmResponse = [
      mockAlgorithms[0]!,
      { ...mockAlgorithms[1]!, name: "RSA/SHA 256", packages_count: 2 },
      {
        ...mockAlgorithms[1]!,
        sbom_id: "other-sbom",
        name: "RSA/SHA 256",
        packages_count: 1,
      },
    ];
    listRelatedPackages.mockImplementation(
      ({ path, query }: ListRelatedPackagesData) => {
        // One related package per page; only the second provider has a PURL.
        const providers =
          path.id === "urn:uuid:test-sbom-id"
            ? [[], [{ purl: "pkg:maven/org.acme/crypto-library@1.0.0" }]]
            : [[]];
        const offset = query?.offset ?? 0;
        const items = providers
          .slice(offset, offset + 1)
          .map((purl) => ({ package: { purl } }));
        return { data: { items, total: providers.length } };
      },
    );
    renderComponent();

    const packagesCell = (name: string) =>
      screen
        .getByText(name)
        .closest("tr")!
        .querySelector<HTMLElement>('[data-label="Packages"]')!;
    const empty = packagesCell("AES-256-GCM");
    expect(empty).toHaveTextContent(/^0$/);
    expect(within(empty).queryByRole("link")).not.toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "2 packages" }),
    ).toHaveAttribute("href", "/packages?crypto=RSA%2FSHA%20256");
    expect(screen.getByText("1 package")).toBeVisible();
    expect(
      screen.queryByRole("link", { name: "1 package" }),
    ).not.toBeInTheDocument();
    expect(
      listRelatedPackages.mock.calls.map(([{ path, query }]) => [
        path.id,
        query.reference,
        query.which,
        query.relationship,
        query.offset,
      ]),
    ).toEqual(
      expect.arrayContaining([
        ["urn:uuid:test-sbom-id", "alg-2", "right", "generates", 0],
        ["urn:uuid:test-sbom-id", "alg-2", "right", "generates", 1],
        ["urn:uuid:other-sbom", "alg-2", "right", "generates", 0],
      ]),
    );
    expect(listRelatedPackages).toHaveBeenCalledTimes(3);
    for (const [{ query }] of listRelatedPackages.mock.calls) {
      expect(query.limit).toBe(MAX_ITEMS_PER_PAGE);
    }
  });

  it("keeps the package count as text if the related-package lookup fails", async () => {
    mockAlgorithmResponse = [{ ...mockAlgorithms[0]!, packages_count: 1 }];
    const client = createQueryClient();
    const error = new Error("Lookup unavailable");
    listRelatedPackages
      .mockResolvedValueOnce({
        data: {
          items: [{ package: { purl: [{ purl: "pkg:generic/provider" }] } }],
          total: 1,
        },
      })
      .mockRejectedValueOnce(error);
    renderComponent(MemoryRouter, client);

    // Start with a real link: the initial pending render can't satisfy the assertion below.
    expect(
      await screen.findByRole("link", { name: "1 package" }),
    ).toBeVisible();
    await act(async () => {
      await client.invalidateQueries();
    });
    expect(
      client
        .getQueryCache()
        .getAll()
        .map((query) => query.state.error),
    ).toContain(error);
    await waitFor(() => {
      expect(
        screen.queryByRole("link", { name: "1 package" }),
      ).not.toBeInTheDocument();
    });
    expect(screen.getByText("1 package")).toBeVisible();
  });

  it.each([
    { count: 0, label: "0 SBOMs" },
    { count: 1, label: "1 SBOM" },
    { count: 2, label: "2 SBOMs" },
  ])("labels the algorithm SBOM link '$label'", ({ count, label }) => {
    mockAlgorithmResponse = [{ ...mockAlgorithms[0]!, sboms_count: count }];
    renderComponent();

    expect(screen.getByRole("link", { name: label })).toHaveAttribute(
      "href",
      "/sboms?crypto=AES-256-GCM",
    );
  });

  /** Verifies that algorithm data rows render with correct compliance badges. */
  it("renders algorithm data with compliance badges", () => {
    renderComponent();

    expect(screen.getByText("AES-256-GCM")).toBeInTheDocument();
    expect(screen.getByText("RSA-2048")).toBeInTheDocument();
    expect(screen.getByText("Compliant")).toBeInTheDocument();
    expect(screen.getByText("Non-compliant")).toBeInTheDocument();
  });

  it.each([
    {
      description: "nested primitive and joined cryptoFunctions",
      algorithm: {
        properties: {
          primitive: "signature",
          cryptoFunctions: ["sign", "verify"],
        },
      },
    },
    {
      description: "canonical fields instead of conflicting fallbacks",
      algorithm: {
        primitive: "unsupported-primitive",
        properties: {
          primitive: "signature",
          cryptoFunctions: ["sign", "verify"],
          detectionContext: "unsupported-usage",
        },
      },
    },
  ])("displays $description in the Algorithms table", ({ algorithm }) => {
    mockAlgorithmResponse = [{ ...mockAlgorithms[0]!, ...algorithm }];
    renderComponent();

    const row = screen.getByText("AES-256-GCM").closest("tr")!;
    expect(row.querySelector('[data-label="Primitive"]')).toHaveTextContent(
      /^signature$/,
    );
    expect(row.querySelector('[data-label="Usage"]')).toHaveTextContent(
      /^sign, verify$/,
    );
    expect(within(row).queryByText("unsupported-primitive")).toBeNull();
    expect(within(row).queryByText("unsupported-usage")).toBeNull();
  });

  it.each([
    { description: "absent", properties: {} },
    { description: "empty", properties: { cryptoFunctions: [] } },
  ])(
    "displays placeholders instead of unsupported fallbacks when cryptoFunctions is $description",
    ({ properties }) => {
      mockAlgorithmResponse = [
        {
          ...mockAlgorithms[0]!,
          primitive: "unsupported-primitive",
          properties: {
            ...properties,
            detectionContext: "unsupported-usage",
          },
        },
      ];
      renderComponent();

      const row = screen.getByText("AES-256-GCM").closest("tr")!;
      expect(row.querySelector('[data-label="Primitive"]')).toHaveTextContent(
        /^--$/,
      );
      expect(row.querySelector('[data-label="Usage"]')).toHaveTextContent(
        /^--$/,
      );
      expect(within(row).queryByText("unsupported-primitive")).toBeNull();
      expect(within(row).queryByText("unsupported-usage")).toBeNull();
    },
  );

  /** Verifies that the Keys tab renders its 5 columns and key data. */
  it("renders Keys tab with correct columns and data", () => {
    renderComponent();

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Type")).toBeInTheDocument();

    const keyRow = screen.getByText("my-rsa-key").closest("tr")!;
    const row = within(keyRow);
    expect(row.getByText("my-rsa-key")).toBeInTheDocument();
    expect(row.getByText("private-key")).toBeInTheDocument();
  });

  it("renders a standalone name search on the Keys tab", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("tab", { name: "Keys (1)" }));

    const toolbar = screen.getAllByLabelText("crypto-toolbar")[1]!;
    expect(
      within(toolbar).getByPlaceholderText("Search by key name"),
    ).toBeVisible();
    expect(within(toolbar).getAllByRole("textbox")).toHaveLength(1);
    expect(within(toolbar).queryByLabelText("filtered-by")).toBeNull();
    expect(within(toolbar).queryByRole("combobox")).toBeNull();
  });

  it("submits and clears the standalone Keys name search", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("tab", { name: "Keys (1)" }));
    const input = screen.getByPlaceholderText("Search by key name");

    fetchCryptoAlgorithmsSpy.mockClear();
    fireEvent.change(input, { target: { value: "rsa" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(fetchCryptoAlgorithmsSpy).toHaveBeenLastCalledWith(
      expect.objectContaining({
        filters: [{ field: "name", operator: "~", value: "rsa" }],
        total: true,
      }),
      "related-crypto-material",
    );

    fetchCryptoAlgorithmsSpy.mockClear();
    fireEvent.change(input, { target: { value: "" } });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(fetchCryptoAlgorithmsSpy).toHaveBeenLastCalledWith(
      expect.not.objectContaining({ filters: expect.anything() }),
      "related-crypto-material",
    );
  });

  /** Verifies that the Keys search is scoped to the name field instead of a full-text search. */
  it("scopes the Keys search to the name field", () => {
    fetchCryptoAlgorithmsSpy.mockClear();
    const filters = encodeURIComponent(JSON.stringify({ "": ["rsa"] }));
    // URL params are written through document.location, so a real browser router is needed
    window.history.replaceState({}, "", `/?ck:filters=${filters}`);
    renderBrowserComponent();

    const keysCalls = (
      fetchCryptoAlgorithmsSpy.mock.calls as [
        { filters?: unknown[] },
        string | undefined,
      ][]
    ).filter(([, assetType]) => assetType === "related-crypto-material");
    const keysCall = keysCalls[keysCalls.length - 1];
    window.history.replaceState({}, "", "/");
    expect(keysCall?.[0].filters).toEqual([
      { field: "name", operator: "~", value: "rsa" },
    ]);
  });

  it("offers only name, Primitive, and Usage algorithm filter categories", async () => {
    renderComponent();
    const toolbar = screen.getAllByLabelText("crypto-toolbar")[0]!;

    expect(within(toolbar).queryByText(/policy|recommendation/i)).toBeNull();
    expect(
      within(toolbar).queryByPlaceholderText(/policy|recommendation/i),
    ).toBeNull();
    expect(
      within(toolbar).queryByLabelText(/policy|recommendation/i),
    ).toBeNull();
    expect(within(toolbar).queryByLabelText("Select")).toBeNull();
    expect(within(toolbar).getAllByRole("textbox")).toHaveLength(1);
    expect(
      within(toolbar).getByPlaceholderText("Search by algorithm name"),
    ).toBeVisible();

    await act(async () => {
      fireEvent.click(within(toolbar).getByLabelText("filtered-by"));
    });
    expect(screen.getAllByRole("menuitem").map((c) => c.textContent)).toEqual([
      "Search",
      "Primitive",
      "Usage",
    ]);
  });

  it.each([
    ["Primitive", "Search by primitive", "pke", "properties:primitive"],
    ["Usage", "Search by usage", "keygen", "properties:cryptoFunctions"],
  ])(
    "submits and clears the %s algorithm search",
    async (category, placeholder, value, field) => {
      renderBrowserComponent();
      const toolbar = screen.getAllByLabelText("crypto-toolbar")[0]!;

      fetchCryptoAlgorithmsSpy.mockClear();
      await submitAlgorithmFilter(toolbar, category, placeholder, value);
      expect(getLastAlgorithmCall()).toEqual([
        expect.objectContaining({
          filters: [{ field, operator: "~", value }],
          total: true,
        }),
        "algorithm",
      ]);

      fetchCryptoAlgorithmsSpy.mockClear();
      const input = within(toolbar).getByPlaceholderText(placeholder);
      fireEvent.change(input, { target: { value: "" } });
      fireEvent.keyDown(input, { key: "Enter" });
      expect(getLastAlgorithmCall()).toEqual([
        expect.not.objectContaining({ filters: expect.anything() }),
        "algorithm",
      ]);
    },
  );

  it("combines name, primitive, and usage filters, persists them, and clears all", async () => {
    renderBrowserComponent();
    const toolbar = screen.getAllByLabelText("crypto-toolbar")[0]!;

    await submitAlgorithmFilter(
      toolbar,
      "Search",
      "Search by algorithm name",
      "rsa",
    );
    await submitAlgorithmFilter(
      toolbar,
      "Primitive",
      "Search by primitive",
      "pke",
    );
    fetchCryptoAlgorithmsSpy.mockClear();
    await submitAlgorithmFilter(toolbar, "Usage", "Search by usage", "keygen");

    expect(getLastAlgorithmCall()).toEqual([
      expect.objectContaining({
        filters: [
          { field: "", operator: "~", value: "rsa" },
          { field: "properties:primitive", operator: "~", value: "pke" },
          {
            field: "properties:cryptoFunctions",
            operator: "~",
            value: "keygen",
          },
        ],
        total: true,
      }),
      "algorithm",
    ]);
    expect(
      JSON.parse(
        new URLSearchParams(window.location.search).get("cr:filters")!,
      ),
    ).toEqual({ "": ["rsa"], primitive: ["pke"], usage: ["keygen"] });

    fetchCryptoAlgorithmsSpy.mockClear();
    fireEvent.click(
      within(toolbar).getByRole("button", { name: "Clear all filters" }),
    );
    expect(getLastAlgorithmCall()).toEqual([
      expect.not.objectContaining({ filters: expect.anything() }),
      "algorithm",
    ]);
    expect(
      new URLSearchParams(window.location.search).get("cr:filters"),
    ).toBeNull();
  });

  it("restores primitive, usage, and name from the URL while ignoring removed filters", () => {
    fetchCryptoAlgorithmsSpy.mockClear();
    // Removed categories precede valid ones so they cannot stop restoration.
    const filters = encodeURIComponent(
      JSON.stringify({
        policy_status: ["non_compliant"],
        recommendation: ["replace"],
        primitive: ["pke"],
        usage: ["keygen"],
        "": ["rsa"],
      }),
    );
    window.history.replaceState({}, "", `/?cr:filters=${filters}`);
    renderBrowserComponent();

    expect(getLastAlgorithmCall()).toEqual([
      expect.objectContaining({
        filters: [
          { field: "properties:primitive", operator: "~", value: "pke" },
          {
            field: "properties:cryptoFunctions",
            operator: "~",
            value: "keygen",
          },
          { field: "", operator: "~", value: "rsa" },
        ],
        total: true,
      }),
      "algorithm",
    ]);
  });

  it.each([
    { tab: "Algorithms", assetType: "algorithm", pageSize: 10 },
    { tab: "Keys", assetType: "related-crypto-material", pageSize: 10 },
    { tab: "Algorithms", assetType: "algorithm", pageSize: 25 },
    { tab: "Keys", assetType: "related-crypto-material", pageSize: 25 },
  ])(
    "keeps $tab pages at $pageSize rows when node IDs repeat across SBOMs",
    ({ tab, assetType, pageSize }) => {
      // Adjacent assets have the same node ID and name, but belong to different SBOMs.
      const items: CryptoAlgorithm[] = Array.from(
        { length: pageSize * 2 + 3 },
        (_, index) => ({
          ...mockAlgorithms[0]!,
          sbom_id: `sbom-${index % 2}`,
          node_id: `asset-${Math.floor(index / 2)}`,
          name: `Asset ${Math.floor(index / 2)}`,
          asset_type: assetType,
        }),
      );
      if (assetType === "algorithm") {
        mockAlgorithmResponse = items;
      } else {
        mockKeyResponse = items;
      }
      window.history.replaceState(
        {},
        "",
        `/?cr:pageNumber=1&cr:itemsPerPage=${pageSize}&ck:pageNumber=1&ck:itemsPerPage=${pageSize}`,
      );
      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});
      try {
        renderBrowserComponent();
        fireEvent.click(
          screen.getByRole("tab", { name: `${tab} (${items.length})` }),
        );
        const table = screen.getByRole("grid", { name: "crypto-table" });
        let pageIndex = 0;
        const expectPage = () => {
          const expected = items.slice(
            pageIndex * pageSize,
            (pageIndex + 1) * pageSize,
          );
          const rows = Array.from(table.querySelectorAll("tbody tr"));
          expect(rows).toHaveLength(expected.length);
          expect(
            rows.map((row) => row.querySelector("td")?.textContent),
          ).toEqual(expected.map((item) => item.name));
          expect(rows.map((row) => row.getAttribute("data-item-id"))).toEqual(
            expected.map((item) =>
              JSON.stringify([item.sbom_id, item.node_id]),
            ),
          );
          expect(new Set(rows.map((row) => row.id)).size).toBe(rows.length);
        };
        expectPage();
        for (const direction of [
          "next",
          "previous",
          "next",
          "previous",
          "next",
          "next",
          "previous",
          "previous",
        ]) {
          fireEvent.click(
            screen.getAllByRole("button", {
              name: `Go to ${direction} page`,
            })[0]!,
          );
          pageIndex += direction === "next" ? 1 : -1;
          expectPage();
        }
        expect(
          consoleError.mock.calls.filter(([message]) =>
            String(message).includes("same key"),
          ),
        ).toEqual([]);
      } finally {
        consoleError.mockRestore();
      }
    },
  );

  /** Verifies that pagination controls are rendered on the Algorithms tab. */
  it("renders pagination controls", () => {
    renderComponent();

    const paginationElements = screen.getAllByLabelText(/pagination/i);
    expect(paginationElements.length).toBeGreaterThan(0);
  });
});
