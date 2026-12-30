# Approval Lens

Pre-event feasibility experiment for Checkmate 2027. This repository tests a narrow English permission contract against synthetic examples. It is not a finished submission or a live authorization system.

The January competition work and best-save pull request will be documented separately.

## Reproduce the smoke test

Run `node lens/smoke.cjs` from the repository root. With chainctl installed, run `chainctl checks validate .` to lint the workflow. The hosted workflow runs the same eight examples using Node.js without a browser or model API.

For “Requested Viewer; granting Editor” the parser returns Editor. Unsupported or ambiguous messages return null and must be treated as unverified. Passing this smoke test only demonstrates that the parser recognizes its documented formats. It makes no claim about arbitrary prose or what an agent executes.
