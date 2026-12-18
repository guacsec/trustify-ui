import React from "react";

import {
  FILTER_TEXT_CATEGORY_KEY,
  TablePersistenceKeyPrefixes,
} from "@app/Constants";
import { FilterType } from "@app/components/FilterToolbar";
import {
  getHubRequestParams,
  useTableControlProps,
  useTableControlState,
} from "@app/hooks/table-controls";
import { useFetchCryptoAlgorithms } from "@app/queries/crypto";
import { useWithUiId } from "@app/utils/query-utils";

import { algorithmColumnFilters } from "./algorithm-filters";
import { CryptoSearchContext } from "./crypto-context";

interface ICryptoProvider {
  children: React.ReactNode;
  assetType: string;
}

/** Context provider that manages table state and data fetching for the cryptography algorithm list. */
export const CryptoSearchProvider: React.FunctionComponent<ICryptoProvider> = ({
  children,
  assetType,
}) => {
  const isAlgorithms = assetType === "algorithm";

  const tableControlState = useTableControlState({
    tableName: isAlgorithms ? "crypto-algorithms" : "crypto-keys",
    persistenceKeyPrefix: isAlgorithms
      ? TablePersistenceKeyPrefixes.cryptography
      : TablePersistenceKeyPrefixes.cryptoKeys,
    persistTo: "urlParams",
    columnNames: {
      name: isAlgorithms ? "Algorithm name" : "Name",
      primitive: "Primitive",
      occurrences: "Occurrences",
      policy: "PQC compliance",
      recommendation: "Recommendation",
      usage: "Usage",
      packages: "Packages",
      sboms: "SBOMs",
      type: "Type",
      size: "Size",
    },
    isPaginationEnabled: true,
    isSortEnabled: true,
    sortableColumns: ["name"],
    initialSort: {
      columnKey: "name",
      direction: "asc",
    },
    isFilterEnabled: true,
    filterCategories: isAlgorithms
      ? [
          {
            categoryKey: FILTER_TEXT_CATEGORY_KEY,
            title: "Search",
            placeholderText: "Search by algorithm name",
            type: FilterType.search,
          },
          ...algorithmColumnFilters,
        ]
      : [
          {
            categoryKey: FILTER_TEXT_CATEGORY_KEY,
            title: "Search",
            placeholderText: "Search by key name",
            type: FilterType.search,
            // Scope the search to the name field; an unqualified query would
            // full-text match every string-like field (e.g. key metadata).
            serverFilterField: "name",
          },
        ],
    isExpansionEnabled: false,
  });

  const {
    result: { data: algorithms, total: totalItemCount },
    isFetching,
    fetchError,
  } = useFetchCryptoAlgorithms(
    {
      ...getHubRequestParams({
        ...tableControlState,
        hubSortFieldKeys: {
          name: "name",
        },
      }),
      total: true,
    },
    false,
    assetType,
  );

  // Node IDs are only unique within an SBOM, not across this global list.
  const tableDataWithUiId = useWithUiId(algorithms, (item) =>
    JSON.stringify([item.sbom_id, item.node_id]),
  );

  const tableControls = useTableControlProps({
    ...tableControlState,
    idProperty: "_ui_unique_id",
    currentPageItems: tableDataWithUiId,
    totalItemCount,
    isLoading: isFetching,
    forceNumRenderedColumns: isAlgorithms ? 8 : 5,
  });

  return (
    <CryptoSearchContext.Provider
      value={{ totalItemCount, isFetching, fetchError, tableControls }}
    >
      {children}
    </CryptoSearchContext.Provider>
  );
};
