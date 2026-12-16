---
tags:
  - load-browser-link-url
  - reference
  - browser
  - html-link
  - node

summary: |
  The reference for `@fnet/load-browser-link-url`: a browser Flownet node that appends a
  `<link rel="stylesheet">` element to `document.head` (or reuses an existing tag by `id`),
  resolves on `onload`, and rejects with the URL string on `onerror`. Backs the `html-link`
  block in `@fnet/cli`. Covers inputs, return behavior, build/test, and the npm rename from
  `@flownet/lib-load-browser-link-url`.

queries:
  # Questions
  - "What options does @fnet/load-browser-link-url accept?"
  - "What does the html-link block in Flownet generate?"
  - "How does load-browser-link-url avoid duplicate link tags?"
  - "Should I use @flownet/lib-load-browser-link-url or @fnet/load-browser-link-url?"

  # Noun/keyword phrases
  - "loadBrowserLinkUrl src id exists defer attrs"
  - "html-link stylesheet loader"

  # Imperative/task forms
  - "Load an external stylesheet dynamically in the browser"
---

# `@fnet/load-browser-link-url`

## What it is for

Browser flows often need an external CSS stylesheet loaded on demand without duplicating tags.
This node injects a `<link rel="stylesheet">` into `document.head` and returns a Promise that
resolves when the stylesheet finishes loading.

## Input

| Field | Required | |
|---|---|---|
| `src` | yes | URL assigned to `link.href` |
| `id` | no | DOM `id`; if `link[id='<id>']` already exists, attaches handlers to it instead of appending a new tag |
| `exists` | no | `() => boolean` guard; if it returns truthy, resolves immediately without touching the DOM |
| `defer` | no | When `true`, sets `link.defer = true`; otherwise sets `link.async = true` |
| `attrs` | no | Plain object of extra HTML attributes set via `link.setAttribute(key, value)` |

## What it returns

```js
import loadLinkUrl from '@fnet/load-browser-link-url';

await loadLinkUrl({
  src: 'https://example.com/styles.css',
  id: 'theme-css',
  attrs: { crossorigin: 'anonymous' },
});
```

- Resolves with `undefined` when `exists()` is truthy or when the `<link>` element fires `onload` (preserving any previous `onload` handler on a reused tag).
- Rejects with `${src}` (the URL string) when the `<link>` element fires `onerror`.

## Who composes it

- **`@fnet/cli`** (`src/builder/runtimes/bun/flow-builder.js`): backs the `html-link` flow block (`master: "src"`), generating code that imports and calls this package in browser apps.

## The npm name

The node was published as `@flownet/lib-load-browser-link-url` (last version `0.1.4`). From
version `0.1.5` it is published as `@fnet/load-browser-link-url`. The old name stays on npm
and receives no further updates.

## Build and test

```sh
fnode build          # builds .workspace/dist (bun runtime)
bun test test        # test/load-browser-link-url.test.js
```

## Limits

- Browser-only: requires a global `document` with `querySelector`, `createElement`, and `head.appendChild`.
- If a `<link id="...">` already exists and has already finished loading before the call, the Promise waits for a future `onload` event unless `exists` returns truthy.
