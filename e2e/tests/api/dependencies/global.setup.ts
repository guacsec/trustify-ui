import { readdir } from "node:fs/promises";
import path from "node:path";

import { logger, SETUP_TIMEOUT } from "../../common/constants";
import { updateCveDatesForLastSevenDays } from "../../common/cve-date-updater";
import { expect, test as setup } from "../fixtures";
import { uploadFiles } from "../helpers/general-helpers";

type SbomListItem = {
  id: string;
  name: string;
  advisories?: { critical?: number } | null;
};

setup.describe("Ingest initial data", () => {
  setup.skip(
    process.env.SKIP_INGESTION === "true",
    "Skipping global.setup data ingestion",
  );

  setup("Upload files", async ({ axios }) => {
    setup.setTimeout(SETUP_TIMEOUT);

    logger.info("Setup: start uploading assets");

    await updateCveDatesForLastSevenDays();

    const SBOM_FILES = await readDirectoryRecursively(
      path.join(__dirname, "../../common/dataset/sbom"),
    );
    const ADVISORY_FILES = await readDirectoryRecursively(
      path.join(__dirname, "../../common/dataset/advisory"),
    );

    const sbomIds = await uploadFiles(axios, "sbom", SBOM_FILES);
    await uploadFiles(axios, "advisory", ADVISORY_FILES);

    logger.info("Setup: upload finished successfully");

    if (process.env.CHECK_SEEDED_SBOM_LIST === "true") {
      await setup.step(
        "Load the first SBOM page with advisory counts",
        async () => {
          const url =
            "/api/v3/sbom?limit=10&offset=0&sort=name%3Aasc&total=true&q=&advisories=true";
          const start = Date.now();
          let status = "no response";
          try {
            const response = await axios.get<{ items: SbomListItem[] }>(url, {
              // Match the browser assertion timeout for the first data row.
              timeout: 5_000,
              validateStatus: () => true,
            });
            status = String(response.status);
            expect(response.status).toBe(200);
            const fixture = response.data.items.find(
              ({ id, name }) =>
                name === "multi-advisory-cvss-test" && sbomIds.includes(id),
            );
            expect(
              fixture,
              "Expected multi-advisory-cvss-test on the first page",
            ).toBeDefined();
            // The seeded minimist dependency is affected by CVE-2021-44906.
            expect(
              fixture?.advisories?.critical ?? 0,
              "Expected a critical advisory count for multi-advisory-cvss-test",
            ).toBeGreaterThan(0);
          } finally {
            logger.info(`GET ${url}: ${status} in ${Date.now() - start}ms`);
          }
        },
      );
    }
  });
});

const readDirectoryRecursively = async (dir: string) => {
  const result: string[] = [];

  const directoryFiles = await readdir(dir, { withFileTypes: true });
  for (const file of directoryFiles) {
    const filePath = path.join(dir, file.name);
    if (file.isDirectory()) {
      const subDirectoryFiles = await readDirectoryRecursively(filePath);
      result.push(...subDirectoryFiles);
    } else {
      result.push(filePath);
    }
  }

  return result;
};
