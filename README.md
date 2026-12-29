# dephgraph-test-express

A tiny Express API whose dependencies are **intentionally pinned to old versions with published advisories**, used to demo DephGraph. **Do not deploy.**

`package.json` holds the production dependencies; `eslint` and `jest` are dev dependencies, which DephGraph does not count.

Demo branch: `add-http-client` adds `got` (same job as `axios`) and an old `handlebars`, to show the DephGraph PR gate.
