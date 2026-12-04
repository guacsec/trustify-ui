# Backport workflow trigger research

Researched 2026-12-04. The source findings below preceded implementation; the draft adaptation and its validation limits are recorded separately below.

## Conclusions

- **Fullsend v0.58.0 does use `workflow_run` for GitHub fork PRs.** It is not merely `pull_request` plus a same-repository guard, and its GitHub fork path is not polling. The release notes explicitly announce restored automatic fork review through a new unprivileged stub and `workflow_run`. [Release][release] [Shim template][shim] [Fork stub][stub]
- **ADR 0164 describes the earlier decision, not the complete v0.58.0 implementation.** It chose same-repository `pull_request`, authorized `/fs-review` comments for forks, and explicitly rejected a `workflow_run` continuation. v0.58.0 subsequently added that continuation with API-based resolution and authorization. Do not cite the ADR alone as evidence of shipped fork behavior. [ADR][adr] [Release][release] [Dispatcher][dispatch]
- **For Trustify, privilege separation is viable but is not a trigger-only replacement.** The shared backport workflow currently depends on the caller's PR/issue event context. A `workflow_run` or `push` caller needs an explicit, validated source PR number and an adapter or an upstream interface change. [Local caller](../../.github/workflows/pr-closed.yaml) [Shared workflow][backport] [Reusable-workflow context][reuse]

## Fullsend: documentation versus tagged source

The annotated `v0.58.0` tag resolves to commit `c34159a7bda2872758778b456b6fb9b9e211bd62`; the source citations below are pinned to that commit. The release was published on 2026-12-01. [Tag object][tag] [Release][release]

The requested [operations guide][operations] describes upgrading the CLI, rerunning setup for a standalone installation, or converging manifest-managed installations. Its example changes `pull_request_target` to `pull_request` and updates the reusable-workflow pin together. That abbreviated example is **not** evidence that the release has no `workflow_run` path. The installer tests explicitly cover delivering the fork stub together with the updated shim. [Installer tests][install-tests]

### Same-repository PRs

- The shim directly handles `pull_request` activity (`opened`, `synchronize`, `ready_for_review`, `closed`, `labeled`, `unlabeled`) only when `head.repo.id == github.repository_id`. The dispatcher separately rejects direct `pull_request` events whose head/base repository names differ. [Shim][shim] [Dispatcher: direct PR route][direct-route]
- This is **not secret-free PR execution**: the PR-modifiable shim forwards repository secrets. ADR 0164 explicitly accepts the exposure because repository writers are already trusted with those secrets. The dispatcher checks out base-side configuration rather than PR code; that does not make the shim itself trusted default-branch code. Dependabot direct PR runs are skipped. [ADR][adr] [Dispatcher][dispatch]

### Fork PRs in v0.58.0

1. `fullsend-fork-pr.yaml` receives fork `pull_request` events (`opened`, `synchronize`, `ready_for_review`, `closed`). The shipped stub has `permissions: {}`, uses a GitHub-hosted runner, only echoes, checks out nothing, and uploads no artifacts. A fork can alter its copy, so these steps are **not** trusted evidence. [Stub][stub]
2. The default-branch shim receives `workflow_run: completed` for `fullsend-fork-pr`. Its dispatch guard requires original event `pull_request`, conclusion `success`, the expected workflow file path, and a different head repository ID. [Shim][shim]
3. The trusted dispatcher repeats those checks and resolves the PR through GitHub's API using the fork owner/branch, head repository ID, and SHA. It rechecks the returned PR's head and skips stale heads. It reads no stub artifacts, logs, or run-name output. The source explicitly calls run metadata **lookup metadata, not provenance**. [Resolver][resolver]
4. Review requires the API-resolved PR author to have triage-or-higher access (including configured OWNERS equivalents). A bot author is not automatically trusted. Retro requires a write-authorized closer; merged PRs use `merged_by`, otherwise issue events identify the closer. Close timing is bounded relative to run creation (300 seconds before, with 60 seconds clock tolerance). Labels do not authorize fork review. [Resolver][resolver] [Authorization route][fork-route]
5. `/fs-review` remains an authorized comment fallback. Fork workflow approval settings can hold the stub before continuation; authors without the required authorization still need a maintainer's command. [Release][release] [Dispatcher][dispatch]

Thus: **same repo → direct guarded PR dispatch; fork → unprivileged PR stub → privileged `workflow_run` → API validation and authorization**. No GitHub fork polling is involved in this path. The source includes focused tests for malformed/failed runs, wrong workflow paths, stale heads, close timing, and actor permissions; these tests were inspected, not executed here. [Tests][fork-tests]

## GitHub's official guidance and limits

- GitHub's secure-use reference says to avoid unnecessary `pull_request_target` and explicitly calls `workflow_run` a better trigger **for privilege separation**. This does not make the second workflow unprivileged: it may access secrets and write tokens even when its predecessor could not. [Secure use][secure] [Workflow-run event][wr-event]
- Fork `pull_request` runs normally receive no repository secrets and a read-only `GITHUB_TOKEN`; same-repository PRs are a different trust case. Private-repository settings can weaken fork protections; ADR 0164 requires keeping fork secret/write-token forwarding disabled. Fork approval policies and Dependabot restrictions also matter. [PR event][pr-event] [Secure PR-target use][target] [ADR][adr]
- Neither `workflow_run`, `pull_request_target`, nor `issue_comment` makes executing untrusted PR code safe. The privileged side must not build/test PR code or execute downloaded PR-produced artifacts. Artifacts are untrusted data, not authorization. GitHub Security Lab illustrates the two-workflow pattern and suggests API-based PR lookup as an alternative to an artifact containing a PR number. [Secure use][secure] [Secure PR-target use][target] [Security Lab][lab]
- `workflow_run` must exist on the default branch; its `GITHUB_SHA`/`GITHUB_REF` refer to that branch, not the original PR. Completion triggers regardless of upstream success unless explicitly filtered. At most three `workflow_run` continuation levels are supported. Do not assume the original PR event or an always-populated PR association is carried into the new context. [Workflow-run event][wr-event] [Security Lab][lab]
- GitHub documents a default policy blocking `pull_request_target` for affected public repositories, with enforcement announced for 2026-12-02; private/internal repositories and existing applicable event policies differ. The retrieved page still contains pre-enforcement “evaluate mode” text. **Actual Trustify policy/enforcement state was not inspected.** [Secure PR-target use][target]

## Implications for Trustify backporting

At the inspected local revision (`62b75a49267edba58fdc54597e54362534986385`), `pr-closed.yaml` handles merged PRs targeting `main` through `pull_request_target`, plus `/backport` comments. It inherits secrets and calls `trustify-release-tools/.../backport.yaml@main`. The shared workflow takes no PR-number input, gets labels via `context.issue.number`, checks out a label-selected target branch, mints the bot token, and invokes `korthout/backport-action@v5` without a source PR override. [Local caller](../../.github/workflows/pr-closed.yaml) [Shared workflow][backport]

### Option A: unprivileged receiver plus privileged continuation

Recommended design constraints, derived from GitHub guidance and Fullsend's resolver:

- Let a minimal `pull_request: closed` receiver run without secrets/write permissions; do not exclude fork-origin merged PRs merely to copy Fullsend's direct-dispatch guard.
- In the default-branch `workflow_run` handler, validate the expected original event, workflow identity/path, successful conclusion, and run/PR relationship. Resolve the source PR through the API and require it to be merged into this repository's `main` before minting credentials. A successful stub is not evidence of merge or authorization. Avoid artifacts entirely if API lookup suffices. [Resolver][resolver] [Lab][lab]
- Pass the validated PR number explicitly through the backport implementation; do not expect `workflow_call` to reconstruct the old event. Current `korthout/backport-action@v5` exposes `source_pr_number`, and its code uses that override before fetching/checking the merged PR. The current shared Trustify workflow does not expose or forward it. [Shared workflow][backport] [Action inputs][action-inputs] [Action implementation][action-code]
- Keep privileged processing limited to trusted automation and repository changes as data: no PR tests/install scripts, fork actions, or artifact execution. Validate allowed target branches and minimize forwarded secrets/token permissions. [Secure use][secure] [Secure PR-target use][target]

### Option B: trusted post-merge trigger

A `push` workflow restricted to protected `main` avoids an untrusted predecessor entirely. Resolve associated PRs using GitHub's commit-to-PR API, then verify merged/base-repository/base-branch state and invoke the same explicit-PR backport interface. This is a proposed design, not a verified drop-in: direct pushes, multiple commits/PRs in one push, squash/rebase merges, merge queues, and replay/deduplication need deliberate handling. [Push event][push-event] [Commit-to-PR API][commit-pr]

Preserve an independently authorized `/backport` retry path if required. The current caller only excludes one bot ID and checks the comment prefix; that is not a commenter permission check. The fetched shared workflow contains no commenter authorization step. Validate the requested operation and current user permission before privileged work. [Local caller](../../.github/workflows/pr-closed.yaml) [Shared workflow][backport]

## Confidence and unverified integration limits

- **High confidence:** Fullsend v0.58.0's actual two-path implementation, the ADR/source difference, and documented GitHub privilege boundaries; checked against pinned source, release notes, and official documentation.
- **Source-verified, not integration-tested:** Trustify's event-context incompatibility and the action's explicit PR-number mechanism. No workflows, installs, tokens, comments, pushes, or PRs were created.
- **Still requires live validation:** merged fork/same-repository payloads and PR resolution; deleted fork branches/repositories; missing PR associations; stale/replayed runs; failed/skipped/approval-held receivers; merge strategies/queues; target-branch restrictions; bot installation permissions; and whether changing the shared release-tools interface is acceptable. GitHub's PR-event documentation both warns about empty merged/fork payloads and shows `closed`/`merged` filtering, so do not treat the example alone as proof of all payload shapes. [PR event][pr-event]
- This research does not audit every transitive action or Fullsend agent sandbox. A runtime workflow using a moving ref is not made immutable merely because its containing file was inspected at a release tag.

## Draft adaptation in this repository

- `pr-closed.yaml` becomes a `pull_request: closed` receiver for `main`, for both same-repository and fork PRs. It has no permissions, checkout, secrets, artifacts, or caches. Its success is only a notification, not authorization.
- `backport.yaml` handles its completion in the trusted default-branch context. It checks out `github.workflow_sha`, never the triggering PR's SHA. The resolver checks the REST run's identity, attempt, workflow path, original event, conclusion, repository, and SHA; then paginates commit-associated PRs and re-fetches candidates through the PR API.
- Exactly one candidate must be confirmed merged into this repository's `main`, match the run's head or merge SHA, and have merged within 300 seconds before to 60 seconds after the run's creation. Old/unmerged/unrelated candidates are skipped; ambiguous matches fail closed. Delayed reruns use original creation time. No original PR association array, artifacts, logs, titles, or branch names authorize the operation.
- Matching `backport <branch>` labels are read afresh, deduplicated, and checked for target existence. The source branch and option-like targets are rejected. Only then can the separate backport job mint the existing bot token. The action receives the validated source PR number and explicit targets, with label re-reading disabled. The app token is used for both Git pushes and PR creation, and revoked at job completion.
- `/backport` remains available on merged-main PRs, but now checks the commenter's current write/maintain/admin permission before selecting targets. An old, approval-held, or unresolved automatic notification can use this retry path.
- New privileged action references are pinned to commit SHAs. Per-PR concurrency serializes automatic/manual attempts. Neither job installs, builds, tests, or executes cherry-picked PR code. Existing bot installation privileges are not expanded.
- This is intentionally a **single-repository draft**, directly using the existing backport action rather than changing the shared release-tools workflow. A later shared interface could accept the same validated PR-number/target inputs; that cross-repository rollout is not part of this draft.

### Validation and rollout limits

The original [failed run][failed-run] exposes GitHub's policy error under **Summary → Annotations**. Local resolver regressions cover positive same-repository/fork paths, missing PR associations, wrong provenance, stale/ambiguous lookups, invalid targets, and command authorization. The actual workflow glue is also exercised by tests; GitHub Actions syntax is checked separately with actionlint. A read-only test against GitHub resolves #1482 to `release/0.7.z` using a simulated retry webhook; it does not mint credentials or execute a backport.

**High confidence in the documented architecture; integration confidence remains conditional.** A new `workflow_run` consumer must be present on the default branch before GitHub can exercise it. Local fixtures and read-only API checks do not prove live event delivery, closed-fork SHA semantics, fork approval behavior, deleted-fork lookup, token installation scope, or end-to-end push/PR creation. Keep the PR draft pending review and a controlled rollout plan. After approval/merge, validate automatic backports for same-repository and fork-origin merges (including supported merge strategies), no-ops for unmerged/unlabeled PRs, authorized retry, and rejection of an unauthorized retry. Do not loosen the checks if lookup fails; use the authorized retry while investigating.

[release]: https://github.com/fullsend-ai/fullsend/releases/tag/v0.58.0
[tag]: https://api.github.com/repos/fullsend-ai/fullsend/git/tags/20d1a8dcb70e9fc5be9f3257e4906f3a1fbf58fa
[operations]: https://fullsend.sh/docs/v/v0.58.0/guides/getting-started/operations#syncing-workflow-templates
[adr]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/docs/ADRs/0164-run-the-shim-on-pull-request-for-same-repo-prs.md
[shim]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/internal/scaffold/fullsend-repo/templates/shim-per-repo.yaml
[stub]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/internal/scaffold/fullsend-repo/templates/fork-pr-per-repo.yaml
[dispatch]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/.github/workflows/reusable-dispatch.yml
[resolver]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/.github/workflows/reusable-dispatch.yml#L188-L375
[direct-route]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/.github/workflows/reusable-dispatch.yml#L600-L650
[fork-route]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/.github/workflows/reusable-dispatch.yml#L652-L683
[fork-tests]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/internal/scaffold/fork_pr_workflow_run_test.go
[install-tests]: https://github.com/fullsend-ai/fullsend/blob/c34159a7bda2872758778b456b6fb9b9e211bd62/internal/repos/fork_pr_stub_test.go
[secure]: https://docs.github.com/en/actions/reference/security/secure-use#mitigating-the-risks-of-untrusted-code-checkout
[target]: https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target
[wr-event]: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_run
[pr-event]: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#pull_request
[push-event]: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#push
[lab]: https://securitylab.github.com/resources/github-actions-preventing-pwn-requests/
[reuse]: https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations#github-context
[backport]: https://github.com/guacsec/trustify-release-tools/blob/8cf68715153d0fbc28ca5ab553711cb05f2cb19b/.github/workflows/backport.yaml
[action-inputs]: https://github.com/korthout/backport-action/blob/ad272ff24e4a8593bf18a951a154ae6af93b26b8/action.yml
[action-code]: https://github.com/korthout/backport-action/blob/ad272ff24e4a8593bf18a951a154ae6af93b26b8/src/backport.ts
[commit-pr]: https://docs.github.com/en/rest/commits/commits#list-pull-requests-associated-with-a-commit
[failed-run]: https://github.com/guacsec/trustify-ui/actions/runs/47107719623
