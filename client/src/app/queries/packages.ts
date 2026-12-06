import { useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";

import { MAX_ITEMS_PER_PAGE } from "@app/Constants";
import type { HubRequestParams } from "@app/api/models";

import { client } from "../axios-config/apiInit";
import {
  getPurl,
  listPackages,
  listPurl,
  listRelatedPackages,
} from "../client";
import { requestParamsQuery } from "../hooks/table-controls";

const PackagesQueryKey = "packages";

export const useFetchPackages = (
  params: HubRequestParams = {},
  disableQuery = false,
  cryptoAlgorithms?: string[],
) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: [PackagesQueryKey, params, cryptoAlgorithms],
    queryFn: () =>
      listPurl({
        client: client,
        query: {
          ...requestParamsQuery(params),
          ...(cryptoAlgorithms?.length ? { crypto: cryptoAlgorithms } : {}),
        },
      }),
    enabled: !disableQuery,
  });

  return {
    result: {
      data: data?.data?.items || [],
      total: data?.data?.total ?? 0,
      params: params,
    },
    isFetching: isLoading,
    fetchError: error as AxiosError | null,
    refetch,
  };
};

/** The global Packages page lists PURLs, not all SBOM package nodes. */
export const useHasGeneratingPackagePurl = (
  sbomId: string,
  nodeId: string,
  packagesCount: number,
) => {
  const { data, isSuccess } = useQuery({
    queryKey: [PackagesQueryKey, "generating-package-has-purl", sbomId, nodeId],
    enabled: packagesCount > 0,
    queryFn: async ({ signal }) => {
      let offset = 0;
      for (;;) {
        const { data: page } = await listRelatedPackages({
          client,
          throwOnError: true,
          signal,
          path: { id: `urn:uuid:${sbomId}` },
          query: {
            reference: nodeId,
            which: "right",
            relationship: "generates",
            offset,
            limit: MAX_ITEMS_PER_PAGE,
            total: true,
          },
        });
        if (page.items.some(({ package: pkg }) => pkg.purl.length > 0)) {
          return true;
        }
        offset += page.items.length;
        if (
          !page.items.length ||
          (page.total != null && offset >= page.total)
        ) {
          return false;
        }
      }
    },
  });
  return isSuccess && data;
};

export const packageByIdQueryOptions = (id: string) => ({
  queryKey: [PackagesQueryKey, id],
  queryFn: () => getPurl({ client, path: { key: id } }),
});

export const useFetchPackageById = (id: string) => {
  const { data, isLoading, error } = useQuery(packageByIdQueryOptions(id));

  return {
    pkg: data?.data,
    isFetching: isLoading,
    fetchError: error as AxiosError | null,
  };
};

export const useFetchPackagesBySbomId = (
  sbomId: string,
  params: HubRequestParams = {},
) => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: [PackagesQueryKey, "by-sbom", sbomId, params],
    queryFn: () =>
      listPackages({
        client,
        path: { id: sbomId },
        query: { ...requestParamsQuery(params) },
      }),
  });

  return {
    result: {
      data: data?.data?.items || [],
      total: data?.data?.total ?? 0,
      params,
    },
    isFetching: isLoading,
    fetchError: error as AxiosError | null,
    refetch,
  };
};
