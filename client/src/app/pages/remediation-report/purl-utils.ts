import { decomposePurl } from "@app/utils/utils";

/** Preserve the legacy display name when the PURL cannot be parsed. */
const fallbackName = (purl: string): string => {
  return (
    purl
      .split("@")[0]
      ?.replace(/^pkg:[^/]+\//, "")
      ?.split("/")
      .pop() ?? purl
  );
};

/** Get shared report display fields without logging malformed PURLs. */
export const getRemediationPackageDisplay = (
  currentPurl: string,
  recommendedPurl: string,
) => {
  const current = decomposePurl(currentPurl, { logErrors: false });
  const recommended =
    currentPurl === recommendedPurl
      ? current
      : decomposePurl(recommendedPurl, { logErrors: false });

  return {
    name: current?.name ?? fallbackName(currentPurl),
    version: current?.version ?? "",
    recommendedVersion: recommended?.version ?? "",
  };
};
