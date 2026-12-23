#!/usr/bin/env bash
# Run the CI checks on this machine, push, and mark the commit with the same
# green "check" that GitHub Actions gives. GitHub Actions then does not run
# for that commit, so the pull request can merge at once.
# Maintainers only: posting a commit status needs write access.
#
# Use it instead of "git push": commit, then run "pnpm run ci:local".
set -euo pipefail

branch=$(git rev-parse --abbrev-ref HEAD)
case "$branch" in
  main|staging) echo "ci:local: run it on a work branch, not $branch." >&2; exit 1 ;;
esac

# The status must describe exactly the code that is on GitHub.
if [ -n "$(git status --porcelain)" ]; then
  echo "ci:local: commit or stash your changes first." >&2
  exit 1
fi

# The API tests need the local Postgres.
pnpm run db:up
pnpm run ci

# Tell GitHub Actions to skip this commit, but only if it is not pushed yet:
# never rewrite a commit that is already on a remote.
if [ -z "$(git branch -r --contains HEAD)" ]; then
  msg=$(git log -1 --format=%B)
  if ! grep -qF '[skip ci]' <<<"$msg"; then
    git commit --quiet --amend -m "$msg" -m "[skip ci]"
  fi
else
  echo "ci:local: HEAD is already pushed, so GitHub Actions may also run for it." >&2
fi

git push --quiet -u origin "$branch"
sha=$(git rev-parse HEAD)
repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
gh api --silent "repos/$repo/statuses/$sha" -f state=success -f context=check \
  -f description="Passed on a maintainer machine ($(gh api user --jq .login))"
echo "ci:local: check passed and posted for $sha"
