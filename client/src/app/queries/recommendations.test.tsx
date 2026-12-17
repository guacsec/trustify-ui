import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { AxiosError } from "axios";
import {
  type MockedFunction,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { recommendReport } from "../client";
import {
  getReportLimitError,
  useFetchRemediationReport,
} from "./recommendations";

vi.mock("../client", () => ({
  recommend: vi.fn(),
  recommendReport: vi.fn(),
}));

const mockedRecommendReport = recommendReport as MockedFunction<
  typeof recommendReport
>;

const makeAxiosError = (status: number, data?: unknown): AxiosError =>
  ({
    message: `Request failed with status code ${status}`,
    response: { status, data },
  }) as unknown as AxiosError;

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return Wrapper;
};

describe("getReportLimitError", () => {
  it("returns null for null or non-413 errors", () => {
    expect(getReportLimitError(null)).toBeNull();
    expect(
      getReportLimitError(
        makeAxiosError(503, {
          error: "ReportEvidenceLimitExceeded",
          message: "Recovery limit exceeded",
        }),
      ),
    ).toBeNull();
    expect(
      getReportLimitError(
        makeAxiosError(409, {
          error: "Conflict",
          message: "Ambiguous supplier",
        }),
      ),
    ).toBeNull();
  });

  it("classifies package_limit_exceeded 413 responses", () => {
    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "package_limit_exceeded",
          message: "Total packages (12500) exceeds maximum (10000).",
        }),
      ),
    ).toEqual({
      reason: "package",
      message: "Total packages (12500) exceeds maximum (10000).",
    });
  });

  it("classifies candidate_limit_exceeded 413 responses", () => {
    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "candidate_limit_exceeded",
          message:
            "Remediation report candidate targets exceed maximum (20000)",
        }),
      ),
    ).toEqual({
      reason: "candidate",
      message: "Remediation report candidate targets exceed maximum (20000)",
    });
  });

  it("classifies unrecognized or non-JSON 413 responses as unknown", () => {
    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "some_other_limit",
          message: "Limit reached",
        }),
      ),
    ).toEqual({
      reason: "unknown",
      message: "Limit reached",
    });

    expect(
      getReportLimitError(
        makeAxiosError(413, "<html>413 Request Entity Too Large</html>"),
      ),
    ).toEqual({
      reason: "unknown",
      message: undefined,
    });

    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "candidate_limit_exceeded",
          message: "   ",
        }),
      ),
    ).toEqual({
      reason: "candidate",
      message: undefined,
    });
  });

  it("falls back to ErrorInformation details when message is missing or blank", () => {
    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "candidate_limit_exceeded",
          details: "Candidate targets (25000) exceed maximum (20000)",
        }),
      ),
    ).toEqual({
      reason: "candidate",
      message: "Candidate targets (25000) exceed maximum (20000)",
    });

    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "package_limit_exceeded",
          message: "   ",
          details: "  Total packages (12500) exceeds maximum (10000).  ",
        }),
      ),
    ).toEqual({
      reason: "package",
      message: "Total packages (12500) exceeds maximum (10000).",
    });

    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "package_limit_exceeded",
          message: "Primary message",
          details: "Secondary details",
        }),
      ),
    ).toEqual({
      reason: "package",
      message: "Primary message",
    });

    expect(
      getReportLimitError(
        makeAxiosError(413, {
          error: "candidate_limit_exceeded",
          message: "   ",
          details: "   ",
        }),
      ),
    ).toEqual({
      reason: "candidate",
      message: undefined,
    });
  });
});

describe("useFetchRemediationReport", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("exposes candidate limitError when the report endpoint rejects with candidate_limit_exceeded", async () => {
    mockedRecommendReport.mockRejectedValueOnce(
      makeAxiosError(413, {
        error: "candidate_limit_exceeded",
        message: "Remediation report candidate targets exceed maximum (20000)",
      }),
    );

    const { result } = renderHook(
      () => useFetchRemediationReport(["sbom-id-1"]),
      { wrapper: createWrapper() },
    );

    await waitFor(() => {
      expect(result.current.limitError).not.toBeNull();
    });

    expect(result.current.limitError).toEqual({
      reason: "candidate",
      message: "Remediation report candidate targets exceed maximum (20000)",
    });
    expect(result.current.report).toBeNull();
  });

  it("exposes package limitError when the report endpoint rejects with package_limit_exceeded", async () => {
    mockedRecommendReport.mockRejectedValueOnce(
      makeAxiosError(413, {
        error: "package_limit_exceeded",
        message: "Total packages (10001) exceeds maximum (10000).",
      }),
    );

    const { result } = renderHook(
      () => useFetchRemediationReport(["sbom-id-1", "sbom-id-2"]),
      { wrapper: createWrapper() },
    );

    await waitFor(() => {
      expect(result.current.limitError).not.toBeNull();
    });

    expect(result.current.limitError).toEqual({
      reason: "package",
      message: "Total packages (10001) exceeds maximum (10000).",
    });
  });
});
