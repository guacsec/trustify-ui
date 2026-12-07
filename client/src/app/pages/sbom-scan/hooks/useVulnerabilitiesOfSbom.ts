import React from "react";

import {
  compareByScoreTypeFn,
  extractPriorityScoreFromScores,
  extractSeverityForFinding,
} from "@app/api/model-utils";
import {
  type ExtendedSeverity,
  type VulnerabilityStatus,
  extendedSeverityFromSeverity,
} from "@app/api/models";
import type { AdvisoryHead, Score, VulnerabilityHead } from "@app/client";
import {
  DEFAULT_SUMMARY,
  type VulnerabilityOfSbomSummary,
} from "@app/hooks/domain-controls/useVulnerabilitiesOfSbom";
import { useFetchVulnerabilitiesByPackageIds } from "@app/queries/vulnerabilities";

type AdvisoryFromAnalysis = {
  advisory: AdvisoryHead;
  scores: Score[];
  opinionatedScore: Score | null;
  opinionatedExtendedSeverity: ExtendedSeverity;
};

export interface VulnerabilityOfSbomFromAnalysis {
  vulnerability: VulnerabilityHead;
  status: VulnerabilityStatus;
  advisories: Map<string, AdvisoryFromAnalysis>;
  purls: Set<string>;
  opinionatedAdvisory: {
    advisory: AdvisoryHead | null;
    score: Score | null;
    extendedSeverity: ExtendedSeverity;
  };
}

export const useVulnerabilitiesOfSbomByPurls = (purls: string[]) => {
  const { analysisResponse, isFetching, fetchError } =
    useFetchVulnerabilitiesByPackageIds(purls);

  const result = React.useMemo(() => {
    if (
      isFetching ||
      fetchError ||
      Object.keys(analysisResponse).length === 0
    ) {
      return {
        summary: { ...DEFAULT_SUMMARY },
        vulnerabilities: [],
      };
    }

    const vulnerabilities = Object.entries(analysisResponse)
      .flatMap(([purl, analysisDetails]) => {
        return analysisDetails.details.flatMap((vulnerability) => {
          return vulnerability.purl_statuses.flatMap((status) => {
            return {
              purl,
              vulnerability: status.vulnerability,
              status: status.status as VulnerabilityStatus,
              advisory: status.advisory,
              scores: status.scores,
            };
          });
        });
      })
      //group
      .reduce((prev, current) => {
        const areVulnerabilityOfPackageEqual = (
          a: Pick<VulnerabilityOfSbomFromAnalysis, "vulnerability" | "status">,
          b: Pick<VulnerabilityOfSbomFromAnalysis, "vulnerability" | "status">,
        ) => {
          return (
            a.vulnerability.identifier === b.vulnerability.identifier &&
            a.status === b.status
          );
        };

        let result: VulnerabilityOfSbomFromAnalysis[];

        const existingElement = prev.find((item) => {
          return areVulnerabilityOfPackageEqual(item, current);
        });

        if (existingElement) {
          const arrayWithoutExistingItem = prev.filter(
            (item) => !areVulnerabilityOfPackageEqual(item, existingElement),
          );

          // A score is asserted by the source that states it, so the grouping only selects
          // and ranks the scores the advisories actually report; a finding's own severity is
          // a different question, answered below.
          const score = extractPriorityScoreFromScores(current.scores);
          const extendedSeverity = extractSeverityForFinding(
            current.scores,
            current.vulnerability.base_score,
          );

          // new advisories
          const advisories = new Map<string, AdvisoryFromAnalysis>(
            existingElement.advisories,
          );
          advisories.set(current.advisory.identifier, {
            advisory: current.advisory,
            scores: current.scores,
            opinionatedScore: score,
            opinionatedExtendedSeverity: extendedSeverity,
          });

          // new purls
          const purls = new Set(existingElement.purls);
          purls.add(current.purl);

          // new opinionated advisory
          //
          // The group points at a source that stated a score, never at one that stayed silent:
          // a missing score is not a preference, and ranking it as one (it sorts first) would
          // name an advisory that said nothing about the finding.
          const existingScore = existingElement.opinionatedAdvisory.score;
          let opinionatedAdvisory: AdvisoryHead | null;
          let opinionatedScore: Score | null;
          if (!score) {
            opinionatedAdvisory = existingElement.opinionatedAdvisory.advisory;
            opinionatedScore = existingScore;
          } else if (!existingScore) {
            opinionatedAdvisory = current.advisory;
            opinionatedScore = score;
          } else if (existingScore.type !== score.type) {
            const preferedAdvisoryScore = [
              {
                advisory: existingElement.opinionatedAdvisory.advisory,
                score: existingScore,
              },
              {
                advisory: current.advisory,
                score: score,
              },
            ].sort(compareByScoreTypeFn((item) => item.score.type))[0]!;

            opinionatedAdvisory = preferedAdvisoryScore.advisory;
            opinionatedScore = preferedAdvisoryScore.score;
          } else {
            const {
              advisory: newOpinionatedAdvisory,
              score: newOpinionatedScore,
            } =
              score.value > existingScore.value
                ? {
                    score: score,
                    advisory: current.advisory,
                  }
                : {
                    score: existingScore,
                    advisory: existingElement.opinionatedAdvisory.advisory,
                  };

            opinionatedAdvisory = newOpinionatedAdvisory;
            opinionatedScore = newOpinionatedScore;
          }

          // The group follows the advisory it points at, and keeps that advisory's own
          // severity view. Every advisory in a group reports on the same vulnerability, so
          // the vulnerability's own severity answers for the group when none states one.
          const selectedAdvisory = opinionatedAdvisory
            ? advisories.get(opinionatedAdvisory.identifier)
            : undefined;
          const opinionatedExtendedSeverity =
            selectedAdvisory?.opinionatedExtendedSeverity ??
            extendedSeverityFromSeverity(
              current.vulnerability.base_score?.severity,
            );

          const updatedItemInArray: VulnerabilityOfSbomFromAnalysis = {
            // existing element
            vulnerability: existingElement.vulnerability,
            status: existingElement.status,
            // new values,
            advisories,
            purls,
            opinionatedAdvisory: {
              advisory: opinionatedAdvisory,
              score: opinionatedScore,
              extendedSeverity: opinionatedExtendedSeverity,
            },
          };

          result = [...arrayWithoutExistingItem, updatedItemInArray];
        } else {
          const score = extractPriorityScoreFromScores(current.scores);
          const extendedSeverity = extractSeverityForFinding(
            current.scores,
            current.vulnerability.base_score,
          );

          // advisories
          const advisories = new Map<string, AdvisoryFromAnalysis>();
          advisories.set(current.advisory.identifier, {
            advisory: current.advisory,
            scores: current.scores,
            opinionatedExtendedSeverity: extendedSeverity,
            opinionatedScore: score,
          });

          // purls
          const purls = new Set<string>();
          purls.add(current.purl);

          const newItemInArray: VulnerabilityOfSbomFromAnalysis = {
            vulnerability: current.vulnerability,
            status: current.status,
            advisories,
            purls,
            opinionatedAdvisory: {
              advisory: current.advisory,
              score: score,
              extendedSeverity: extendedSeverity,
            },
          };
          result = [...prev.slice(), newItemInArray];
        }

        return result;
      }, [] as VulnerabilityOfSbomFromAnalysis[]);

    const summary = vulnerabilities.reduce(
      (prev, current) => {
        const vulnStatus = current.status as VulnerabilityStatus;
        const severity = current.opinionatedAdvisory.extendedSeverity;

        const prevVulnStatusValue = prev.vulnerabilityStatus[vulnStatus];

        const result: VulnerabilityOfSbomSummary = Object.assign(prev, {
          vulnerabilityStatus: {
            ...prev.vulnerabilityStatus,
            [vulnStatus]: {
              total: prevVulnStatusValue.total + 1,
              severities: {
                ...prevVulnStatusValue.severities,
                [severity]: prevVulnStatusValue.severities[severity] + 1,
              },
            },
          },
        });
        return result;
      },
      { ...DEFAULT_SUMMARY } as VulnerabilityOfSbomSummary,
    );

    return {
      vulnerabilities,
      summary,
    };
  }, [analysisResponse, isFetching, fetchError]);

  return {
    data: result,
    analysisResponse,
    isFetching,
    fetchError,
  };
};
