import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { client } from "../axios-config/apiInit";
import { recommend, recommendReport } from "../client";
import type { RecommendEntry } from "../client";

export { type RecommendEntry };

const RecommendationsQueryKey = "recommendations";

/** Batch-fetch vendor recommendations for the given PURLs via POST /api/v2/purl/recommend. */
export const useFetchRecommendations = (purls: string[]) => {
  const sortedPurls = useMemo(() => [...purls].sort(), [purls]);

  const { data, isLoading, error } = useQuery({
    queryKey: [RecommendationsQueryKey, sortedPurls],
    queryFn: () =>
      recommend({
        client,
        body: { purls: sortedPurls },
      }),
    enabled: sortedPurls.length > 0,
  });

  const recommendationsMap = useMemo(() => {
    const map = new Map<string, RecommendEntry[]>();
    const recs = data?.data?.recommendations;
    if (recs) {
      for (const [purl, entries] of Object.entries(recs)) {
        map.set(purl, entries);
      }
    }
    return map;
  }, [data]);

  return {
    recommendationsMap,
    isFetching: isLoading,
    fetchError: error as AxiosError | null,
  };
};

/** Probe whether the recommendation feature is configured on the server.
 * Returns false only when the endpoint responds with 422 and the structured
 * error code is CapabilityDisabled. */
export const useIsRecommendationEnabled = (): boolean => {
  const { error, isPending } = useQuery({
    queryKey: ["recommendation-feature-probe"],
    queryFn: () => recommend({ client, body: { purls: [] } }),
    retry: false,
    staleTime: Infinity,
  });
  if (isPending) return false;
  const axiosErr = error as AxiosError | null;
  if (axiosErr?.response?.status !== 422) return true;
  return (
    (axiosErr.response.data as { error?: string } | null)?.error !==
    "CapabilityDisabled"
  );
};

const RemediationReportQueryKey = "remediation-report";

export type ReportLimitExceededReason = "package" | "candidate" | "unknown";

export interface ReportLimitError {
  reason: ReportLimitExceededReason;
  message?: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const getNonEmptyString = (value: unknown): string | undefined => {
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

/** Classify HTTP 413 remediation report limit errors from ErrorInformation payloads. */
export const getReportLimitError = (
  error: AxiosError | null,
): ReportLimitError | null => {
  if (error?.response?.status !== 413) {
    return null;
  }

  const data = error.response.data;
  const errorCode =
    isRecord(data) && typeof data.error === "string" ? data.error : undefined;
  const message = isRecord(data)
    ? (getNonEmptyString(data.message) ?? getNonEmptyString(data.details))
    : undefined;

  switch (errorCode) {
    case "package_limit_exceeded":
      return { reason: "package", message };
    case "candidate_limit_exceeded":
      return { reason: "candidate", message };
    default:
      return { reason: "unknown", message };
  }
};

/** Fetch an aggregated vendor remediation report for the given SBOM IDs via POST /api/v3/purl/recommend/report. */
export const useFetchRemediationReport = (sbomIds: string[]) => {
  const sortedIds = useMemo(() => [...sbomIds].sort(), [sbomIds]);

  const { data, isLoading, error } = useQuery({
    queryKey: [RemediationReportQueryKey, sortedIds],
    queryFn: () =>
      recommendReport({
        client,
        body: { sbom_ids: sortedIds },
      }),
    enabled: sortedIds.length > 0,
    retry: false,
  });

  const fetchError = error as AxiosError | null;
  const limitError = getReportLimitError(fetchError);

  return {
    report: data?.data ?? null,
    isFetching: isLoading,
    fetchError,
    limitError,
  };
};
