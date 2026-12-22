# One public MIT monorepo for the platform

The Frutero ecosystem (Budi, Frutero Club, AgentCamp) shares one platform API, one contract and one design system. All of it lives in one public repository, `fruteroclub/frutero-platform`, under the MIT license (copyright Frutero LLC), open to outside contributions. Budi and AgentCamp keep their own repositories and call the API; only shared platform code and the Frutero Club app live here.

## Considered Options

- **Separate `platform` and `club` repositories.** Rejected: the contracts would need publishing and versioning across repositories from day one, which duplicates work the monorepo gets for free.
- **Private repository.** Rejected: the platform is meant to be built in the open with the community.

## Consequences

Nothing secret can live in the repository, including private paths and descriptions of weaknesses in systems that are still live.
