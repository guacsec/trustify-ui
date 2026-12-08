import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

import manifest from "../package.json" with { type: "json" };

const stage = (src) => cpSync(src, join("dist", src), { recursive: true });

stage("entrypoint.sh");
stage("package.json");
for (const workspace of manifest.workspaces) {
  stage(join(workspace, "package.json"));
  const output = join(workspace, "dist");
  if (existsSync(output)) stage(output);
}
