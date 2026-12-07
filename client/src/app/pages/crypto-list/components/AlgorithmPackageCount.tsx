import React from "react";
import { Link } from "react-router-dom";

import type { CryptoAlgorithm } from "../crypto-context";

export const AlgorithmPackageCount: React.FC<{
  algorithm: CryptoAlgorithm;
}> = ({ algorithm: { name, packages_count, has_package_purl } }) => {
  if (!packages_count) return 0;

  const label = `${packages_count} ${packages_count === 1 ? "package" : "packages"}`;
  return has_package_purl ? (
    <Link to={`/packages?crypto=${encodeURIComponent(name)}`}>{label}</Link>
  ) : (
    label
  );
};
