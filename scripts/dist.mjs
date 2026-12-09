import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";
import manifest from "../package.json" with { type: "json" };

// Stage only workspace manifests and build outputs, not nested node_modules.
function stage(src) {
  cpSync(src, join("dist", src), { recursive: true });
}

stage("entrypoint.sh");
stage("package.json");
for (const workspace of manifest.workspaces) {
  stage(join(workspace, "package.json"));
  const build = join(workspace, "dist");
  if (existsSync(build)) stage(build);
}
