import { decomposePurl } from "@app/utils/utils";

/** Extract the package name from a PURL string (type+namespace+name+version). */
export const extractName = (purl: string): string => {
  return (
    purl
      .split("@")[0]
      ?.replace(/^pkg:[^/]+\//, "")
      ?.split("/")
      .pop() ?? purl
  );
};

/** Extract the decoded display version, or an empty string for invalid PURLs. */
export const extractVersion = (purl: string): string => {
  return decomposePurl(purl)?.version ?? "";
};
