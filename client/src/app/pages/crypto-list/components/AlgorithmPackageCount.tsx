import React from "react";
import { Link } from "react-router-dom";

import { useHasGeneratingPackagePurl } from "@app/queries/packages";

import type { CryptoAlgorithm } from "../crypto-context";

export const AlgorithmPackageCount: React.FC<{
  algorithm: CryptoAlgorithm;
}> = ({ algorithm: { sbom_id, node_id, name, packages_count } }) => {
  const hasPurl = useHasGeneratingPackagePurl(sbom_id, node_id, packages_count);
  if (!packages_count) return 0;

  const label = `${packages_count} ${packages_count === 1 ? "package" : "packages"}`;
  return hasPurl ? (
    <Link to={`/packages?crypto=${encodeURIComponent(name)}`}>{label}</Link>
  ) : (
    label
  );
};
