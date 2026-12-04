/** Only authoritative merged-main PR data can authorize automatic backporting. */
function isMergedMain(pull, repository) {
  return (
    pull.merged === true &&
    pull.state === "closed" &&
    pull.base?.ref === "main" &&
    pull.base.repo?.full_name?.toLowerCase() === repository.toLowerCase()
  );
}

function assertPullNumber(number) {
  if (!Number.isSafeInteger(number) || number <= 0) {
    throw new Error("Invalid pull request number");
  }
}

/** Resolve a source PR using GitHub metadata, never artifacts, logs or run names. */
async function sourceFromRun(github, context, repository) {
  const trigger = context.payload.workflow_run;
  assertPullNumber(trigger?.id);
  const { data: run } = await github.rest.actions.getWorkflowRun({
    ...context.repo,
    run_id: trigger.id,
  });
  if (
    context.payload.action !== "completed" ||
    run.id !== trigger.id ||
    run.run_attempt !== trigger.run_attempt ||
    run.event !== "pull_request" ||
    run.conclusion !== "success" ||
    run.path !== ".github/workflows/pr-closed.yaml" ||
    run.repository?.full_name?.toLowerCase() !== repository.toLowerCase() ||
    run.head_sha !== trigger.head_sha ||
    !/^[a-f0-9]{40}$/.test(run.head_sha)
  ) {
    throw new Error("Unexpected backport receiver workflow run");
  }

  // Fork runs may have an empty pull_requests array. Resolve via the commit API
  // and then re-fetch each candidate, rather than treating run metadata as proof.
  const associated = await github.paginate(
    "GET /repos/{owner}/{repo}/commits/{commit_sha}/pulls",
    { ...context.repo, commit_sha: run.head_sha, per_page: 100 },
  );
  const eligible = [];
  const created = Date.parse(run.created_at);
  for (const { number } of associated) {
    assertPullNumber(number);
    const { data: pull } = await github.rest.pulls.get({
      ...context.repo,
      pull_number: number,
    });
    if (pull.number !== number) {
      throw new Error("Mismatched pull request response");
    }
    const merged = Date.parse(pull.merged_at);
    if (
      isMergedMain(pull, repository) &&
      [pull.head?.sha, pull.merge_commit_sha].includes(run.head_sha) &&
      Number.isFinite(created) &&
      Number.isFinite(merged) &&
      // Bound close-time lookups, as Fullsend does; reruns retain created_at.
      merged >= created - 300_000 &&
      merged <= created + 60_000
    ) {
      eligible.push(pull);
    }
  }
  if (eligible.length > 1) {
    throw new Error("Ambiguous merged pull requests for workflow run");
  }
  return eligible[0] ?? null;
}

/** A retry command requires the commenter's current repository write access. */
async function sourceFromComment(github, context, repository) {
  const { action, issue, comment } = context.payload;
  if (
    action !== "created" ||
    !issue?.pull_request ||
    comment?.user?.id === 229904336 ||
    !/^\/backport(?:\s|$)/.test(comment?.body ?? "")
  ) {
    return null;
  }
  const { data: collaborator } =
    await github.rest.repos.getCollaboratorPermissionLevel({
      ...context.repo,
      username: comment.user.login,
    });
  if (!["write", "maintain", "admin"].includes(collaborator.permission)) {
    throw new Error(
      "The /backport command requires repository write permission",
    );
  }
  assertPullNumber(issue.number);
  const { data: pull } = await github.rest.pulls.get({
    ...context.repo,
    pull_number: issue.number,
  });
  if (pull.number !== issue.number) {
    throw new Error("Mismatched pull request response");
  }
  return isMergedMain(pull, repository) ? pull : null;
}

/** Small read-only interface shared by the trusted workflow and regression tests. */
async function resolveBackport({ github, context }) {
  const repository = `${context.repo.owner}/${context.repo.repo}`;
  let pull;
  if (context.eventName === "workflow_run") {
    pull = await sourceFromRun(github, context, repository);
  } else if (context.eventName === "issue_comment") {
    pull = await sourceFromComment(github, context, repository);
  } else {
    throw new Error(`Unsupported backport event: ${context.eventName}`);
  }
  if (!pull) return null;

  const branches = [
    ...new Set(
      pull.labels.flatMap(({ name }) => {
        const match = /^backport ([^\s]+)$/.exec(name);
        return match && match[0] === name ? [match[1]] : [];
      }),
    ),
  ];
  if (branches.length === 0) return null;
  for (const branch of branches) {
    if (branch.startsWith("-")) {
      throw new Error("Target branch must not look like a git option");
    }
    if (branch === pull.base.ref) {
      throw new Error("Cannot backport onto the source branch");
    }
    // GitHub validates ref syntax and existence; no label is evaluated as code.
    await github.rest.repos.getBranch({ ...context.repo, branch });
  }
  return { number: pull.number, branches };
}

module.exports = { resolveBackport };
