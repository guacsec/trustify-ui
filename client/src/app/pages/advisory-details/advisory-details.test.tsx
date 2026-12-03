import { BrowserRouter, Route, Routes } from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";

import { Paths } from "@app/Routes";
import { advisoryByIdQueryOptions } from "@app/queries/advisories";

import { AdvisoryDetails } from "./advisory-details";

const cve = "CVE-2024-26308";

function renderAdvisory(documentId: string, description: string | null) {
  const key = "urn:uuid:00000000-0000-0000-0000-000000000001";
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  });
  client.setQueryData(advisoryByIdQueryOptions(key).queryKey, {
    data: {
      document_id: documentId,
      labels: {},
      size: 100,
      vulnerabilities: [
        { identifier: "CVE-2024-11111", description: "Other CVE", cwes: [] },
        { identifier: cve, title: "CVE title", description, cwes: [] },
      ],
    },
  });
  window.history.replaceState({}, "", `/advisories/${key}`);
  render(
    <BrowserRouter>
      <QueryClientProvider client={client}>
        <Routes>
          <Route path={Paths.advisoryDetails} element={<AdvisoryDetails />} />
        </Routes>
      </QueryClientProvider>
    </BrowserRouter>,
  );
  return screen.getByRole("heading", { level: 1, name: documentId });
}

describe("Advisory details header", () => {
  /** The header describes the named CVE, not the first vulnerability or its title. */
  it("shows the matching CVE description beneath its name", () => {
    const heading = renderAdvisory(cve, "Description of this CVE.");
    expect(heading.nextElementSibling).toHaveTextContent(
      "Description of this CVE.",
    );
  });

  /** Do not substitute another CVE's description or show an empty placeholder. */
  it.each([
    ["vendor-advisory", "Description of a related CVE."],
    [cve, null],
    [cve, "   "],
  ] as const)(
    "omits the subtitle for %s with description %j",
    (id, description) => {
      const heading = renderAdvisory(id, description);
      expect(heading.nextElementSibling).toBeNull();
    },
  );
});
