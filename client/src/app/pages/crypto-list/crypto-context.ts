import React from "react";

import type { AxiosError } from "axios";

import type { WithUiId } from "@app/api/models";
import type { ITableControls } from "@app/hooks/table-controls";

import type { CryptoAlgorithmFilterKey } from "./algorithm-filters";

/** Context interface for the cryptography algorithm search page. */
export interface ICryptoSearchContext {
  tableControls: ITableControls<
    WithUiId<CryptoAlgorithm>,
    | "name"
    | "primitive"
    | "occurrences"
    | "policy"
    | "recommendation"
    | "usage"
    | "packages"
    | "sboms"
    | "type"
    | "size",
    "name",
    CryptoAlgorithmFilterKey,
    string
  >;

  totalItemCount: number;
  isFetching: boolean;
  fetchError: AxiosError | null;
}

/** Shape of a single cryptographic algorithm returned by the backend API. */
export interface CryptoAlgorithm {
  sbom_id: string;
  node_id: string;
  name: string;
  asset_type: string;
  oid: string | null;
  primitive?: string | null;
  properties: Record<string, unknown>;
  policy_status: string;
  packages_count: number;
  has_package_purl: boolean;
  sboms_count: number;
  recommendation?: string | null;
}

/** Shape of the policy evaluation summary returned by POST /v3/crypto/policy/evaluate. */
export interface CryptoPolicySummary {
  total: number;
  compliant: number;
  warning: number;
  non_compliant: number;
}

const contextDefaultValue = {} as ICryptoSearchContext;

export const CryptoSearchContext =
  React.createContext<ICryptoSearchContext>(contextDefaultValue);
