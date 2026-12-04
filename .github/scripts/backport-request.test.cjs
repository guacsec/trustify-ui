const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");

const { resolveBackport } = require("./backport-request.cjs");

const head = "a".repeat(40);
const merge = "b".repeat(40);

/** Model the webhook and authoritative REST responses, without PR artifacts. */
function fixture(eventName = "workflow_run") {
  const calls = [];
  const run = {
    id: 42,
    run_attempt: 1,
    event: "pull_request",
    conclusion: "success",
    path: ".github/workflows/pr-closed.yaml",
    head_sha: head,
    created_at: "2026-12-03T12:39:09Z",
    repository: { full_name: "guacsec/trustify-ui" },
    pull_requests: [], // GitHub may omit fork PR associations.
  };
  const pull = {
    number: 1482,
    state: "closed",
    merged: true,
    merged_at: "2026-12-03T12:39:05Z",
    merge_commit_sha: merge,
    head: { sha: head, repo: { full_name: "ruromero/trustify-ui" } },
    base: { ref: "main", repo: { full_name: "guacsec/trustify-ui" } },
    labels: [{ name: "backport release/0.7.z" }],
  };
  const permission = { permission: "write" };
  const context = {
    eventName,
    repo: { owner: "guacsec", repo: "trustify-ui" },
    payload: {
      action: eventName === "workflow_run" ? "completed" : "created",
      workflow_run: { ...run },
      issue: { number: pull.number, pull_request: {} },
      comment: {
        body: "/backport",
        user: { id: 637557, login: "maintainer" },
      },
    },
  };
  const github = {
    paginate: async (route, params) => {
      assert.equal(
        route,
        "GET /repos/{owner}/{repo}/commits/{commit_sha}/pulls",
      );
      calls.push(["associated", params]);
      return [{ number: 1482 }];
    },
    rest: {
      actions: {
        getWorkflowRun: async (params) => {
          calls.push(["run", params]);
          return { data: run };
        },
      },
      pulls: {
        get: async (params) => {
          calls.push(["pull", params]);
          return { data: pull };
        },
      },
      repos: {
        getCollaboratorPermissionLevel: async (params) => {
          calls.push(["permission", params]);
          return { data: permission };
        },
        getBranch: async (params) => {
          calls.push(["branch", params]);
          return { data: { name: params.branch } };
        },
      },
    },
  };
  return {
    context,
    github,
    run,
    pull,
    permission,
    calls,
  };
}

test("accepts a merged fork PR even without workflow-run PR associations", async () => {
  const f = fixture();
  assert.deepEqual(await resolveBackport(f), {
    number: 1482,
    branches: ["release/0.7.z"],
  });
  assert.deepEqual(
    f.calls.map(([method]) => method),
    ["run", "associated", "pull", "branch"],
  );
  assert.deepEqual(f.calls[2][1], {
    owner: "guacsec",
    repo: "trustify-ui",
    pull_number: 1482,
  });
});

test("also accepts a same-repository PR or a run bound to the merge SHA", async () => {
  const f = fixture();
  f.pull.head.repo.full_name = "guacsec/trustify-ui";
  f.run.head_sha = merge;
  f.context.payload.workflow_run.head_sha = merge;
  assert.equal((await resolveBackport(f)).number, 1482);
});

for (const [name, mutate] of [
  ["another triggering event", (f) => (f.run.event = "push")],
  ["an unsuccessful run", (f) => (f.run.conclusion = "failure")],
  [
    "another workflow file",
    (f) => (f.run.path = ".github/workflows/evil.yaml"),
  ],
  ["another repository", (f) => (f.run.repository.full_name = "attacker/repo")],
  ["a stale run attempt", (f) => (f.run.run_attempt = 2)],
  ["a different run ID", (f) => (f.run.id = 43)],
  ["an unrelated head SHA", (f) => (f.run.head_sha = "c".repeat(40))],
  ["a mismatched PR response", (f) => (f.pull.number = 1490)],
]) {
  test(`rejects ${name} before selecting any target branch`, async () => {
    const f = fixture();
    mutate(f);
    await assert.rejects(resolveBackport(f));
    assert.equal(
      f.calls.some(([method]) => method === "branch"),
      false,
    );
  });
}

for (const [name, mutate] of [
  ["an open PR", (f) => (f.pull.state = "open")],
  ["an unmerged PR", (f) => (f.pull.merged = false)],
  ["another base branch", (f) => (f.pull.base.ref = "release/0.7.z")],
  [
    "another base repository",
    (f) => (f.pull.base.repo.full_name = "attacker/repo"),
  ],
  ["a PR with a different head", (f) => (f.pull.head.sha = "c".repeat(40))],
  [
    "an old merge replayed through another run",
    (f) => (f.pull.merged_at = "2026-12-01T12:00:00Z"),
  ],
  [
    "a merge after run creation",
    (f) => (f.pull.merged_at = "2026-12-04T12:00:00Z"),
  ],
]) {
  test(`skips ${name} before selecting any target branch`, async () => {
    const f = fixture();
    mutate(f);
    assert.equal(await resolveBackport(f), null);
    assert.equal(
      f.calls.some(([method]) => method === "branch"),
      false,
    );
  });
}

test("skips missing associations, fails closed on ambiguous merged PRs", async () => {
  const f = fixture();
  f.github.paginate = async () => [];
  assert.equal(await resolveBackport(f), null);
  f.github.paginate = async () => [{ number: 1482 }, { number: 1483 }];
  f.github.rest.pulls.get = async ({ pull_number }) => ({
    data: { ...f.pull, number: pull_number },
  });
  await assert.rejects(resolveBackport(f), /Ambiguous/);
});

test("ignores runs without backport labels and deduplicates matching labels", async () => {
  const f = fixture();
  f.pull.labels = [{ name: "bug" }];
  assert.equal(await resolveBackport(f), null);
  f.pull.labels = [
    { name: "backport release/0.7.z" },
    { name: "backport release/0.7.z" },
    { name: "backport release/0.6.z" },
  ];
  assert.deepEqual((await resolveBackport(f)).branches, [
    "release/0.7.z",
    "release/0.6.z",
  ]);
});

test("rejects the source branch and validates target existence through REST", async () => {
  const f = fixture();
  f.pull.labels = [{ name: "backport main" }];
  await assert.rejects(resolveBackport(f), /source branch/);
  f.pull.labels = [{ name: "backport missing" }];
  f.github.rest.repos.getBranch = async () => {
    throw Object.assign(new Error("Not Found"), { status: 404 });
  };
  await assert.rejects(resolveBackport(f), /Not Found/);
});

test("does not select malformed labels or whitespace-bearing targets", async () => {
  const f = fixture();
  f.pull.labels = [
    { name: "backport/0.7.z" },
    { name: "backport release/0.7.z\ninjected" },
    { name: "backport release/0.7.z other" },
  ];
  assert.equal(await resolveBackport(f), null);
});

for (const permission of ["write", "maintain", "admin"]) {
  test(`allows /backport from a current ${permission} collaborator`, async () => {
    const f = fixture("issue_comment");
    f.permission.permission = permission;
    assert.equal((await resolveBackport(f)).number, 1482);
    assert.equal(f.calls[0][0], "permission");
    assert.equal(
      f.calls.some(([method]) => method === "run"),
      false,
    );
  });
}

for (const permission of ["read", "triage", "none"]) {
  test(`rejects /backport from a ${permission} user`, async () => {
    const f = fixture("issue_comment");
    f.permission.permission = permission;
    await assert.rejects(resolveBackport(f), /write permission/);
    assert.deepEqual(
      f.calls.map(([method]) => method),
      ["permission"],
    );
  });
}

test("ignores noncommands, ordinary issues, the backport bot, and edited comments", async () => {
  for (const change of [
    (f) => (f.context.payload.comment.body = "hello /backport"),
    (f) => (f.context.payload.comment.body = "/backport-evil"),
    (f) => delete f.context.payload.issue.pull_request,
    (f) => (f.context.payload.comment.user.id = 229904336),
    (f) => (f.context.payload.action = "edited"),
  ]) {
    const f = fixture("issue_comment");
    change(f);
    assert.equal(await resolveBackport(f), null);
    assert.deepEqual(f.calls, []);
  }
});

test("rejects unsupported event types", async () => {
  await assert.rejects(resolveBackport(fixture("pull_request")), /Unsupported/);
});

test("rejects malformed API PR numbers without making a PR request", async () => {
  const f = fixture();
  f.github.paginate = async () => [{ number: "1482; echo injected" }];
  await assert.rejects(resolveBackport(f), /number/);
  assert.equal(
    f.calls.some(([method]) => method === "pull"),
    false,
  );
});

test("rejects option-like targets and skips unauthorized merge states on retries", async () => {
  const f = fixture("issue_comment");
  f.pull.labels = [{ name: "backport --orphan" }];
  await assert.rejects(resolveBackport(f), /git option/);
  f.pull.merged = false;
  assert.equal(await resolveBackport(f), null);
  f.pull.merged = true;
  f.pull.base.ref = "release/0.7.z";
  assert.equal(await resolveBackport(f), null);
});

test("accepts a delayed rerun using original creation time, not its start time", async () => {
  const f = fixture();
  f.run.run_attempt = 2;
  f.context.payload.workflow_run.run_attempt = 2;
  f.run.run_started_at = "2026-12-04T12:00:00Z";
  assert.equal((await resolveBackport(f)).number, 1482);
});

test("receiver has no credentials or executable checkout, consumer pins trusted code", () => {
  const receiver = readFileSync(
    join(__dirname, "../workflows/pr-closed.yaml"),
    "utf8",
  );
  const consumer = readFileSync(
    join(__dirname, "../workflows/backport.yaml"),
    "utf8",
  );
  assert.match(receiver, /^  pull_request:$/m);
  assert.match(receiver, /^permissions: \{\}$/m);
  assert.doesNotMatch(receiver, /pull_request_target|uses:|secrets:/);
  assert.match(consumer, /workflows: \[PR Closed\]/);
  assert.equal(
    (consumer.match(/ref: \$\{\{ github.workflow_sha \}\}/g) ?? []).length,
    2,
  );
  assert.match(
    consumer,
    /source_pr_number: \$\{\{ needs.request.outputs.number \}\}/,
  );
  assert.match(consumer, /label_pattern: ""/);
  assert.doesNotMatch(
    consumer,
    /secrets: inherit|download-artifact|upload-artifact/,
  );
  for (const [, action] of consumer.matchAll(/uses: ([^\s]+)/g)) {
    assert.match(action, /@[a-f0-9]{40}$/);
  }
});

test("actual workflow glue invokes the validator and emits only validated outputs", async () => {
  const consumer = readFileSync(
    join(__dirname, "../workflows/backport.yaml"),
    "utf8",
  );
  const [, block] = consumer.match(/script: \|\n((?: {12}.+\n)+)/);
  const script = block
    .split("\n")
    .map((line) => line.slice(12))
    .join("\n");
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  for (const withLabel of [true, false]) {
    const f = fixture();
    if (!withLabel) f.pull.labels = [];
    const outputs = {};
    const core = {
      setOutput: (name, value) => (outputs[name] = value),
      info: () => {},
    };
    await new AsyncFunction("require", "github", "context", "core", script)(
      (filename) => {
        assert.equal(filename, "./.github/scripts/backport-request.cjs");
        return { resolveBackport };
      },
      f.github,
      f.context,
      core,
    );
    assert.deepEqual(outputs, {
      number: withLabel ? 1482 : "",
      branches: withLabel ? "release/0.7.z" : "",
    });
  }
});
