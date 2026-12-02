import { PackageURL } from "packageurl-js";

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

/** Extract the decoded display version, silently returning "" for invalid PURLs. */
export const extractVersion = (purl: string): string => {
  try {
    return PackageURL.fromString(purl).version ?? "";
  } catch {
    return "";
  }
};
