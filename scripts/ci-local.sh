#!/usr/bin/env bash
# Run the CI checks on this machine and, if they pass, mark the pushed commit
# with the same green "check" that GitHub Actions gives. Maintainers only:
# posting a commit status needs write access to the repository.
set -euo pipefail

sha=$(git rev-parse HEAD)
branch=$(git rev-parse --abbrev-ref HEAD)

# The status must describe exactly the code that is on GitHub.
if [ -n "$(git status --porcelain)" ]; then
  echo "ci:local: commit or stash your changes first; the check must match the pushed commit." >&2
  exit 1
fi
git fetch --quiet origin "$branch"
if [ "$(git rev-parse "origin/$branch")" != "$sha" ]; then
  echo "ci:local: push $branch first; origin/$branch is not at $sha." >&2
  exit 1
fi

repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
post() {
  gh api --silent "repos/$repo/statuses/$sha" \
    -f state="$1" -f context=check -f description="$2"
}

post pending "Running on a maintainer machine"
if pnpm run ci; then
  post success "Passed on a maintainer machine ($(gh api user --jq .login))"
  echo "ci:local: check passed and posted for $sha"
else
  post failure "Failed on a maintainer machine"
  echo "ci:local: check failed" >&2
  exit 1
fi
