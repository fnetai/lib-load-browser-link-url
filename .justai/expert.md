---
tags:
  - load-browser-link-url
  - flownet
  - index
  - node
  - browser
  - html-link

summary: |
  The index for `fnetai/lib-load-browser-link-url` (`@fnet/load-browser-link-url`, formerly
  `@flownet/lib-load-browser-link-url`): a browser Flownet node that loads an external
  stylesheet `<link>` tag into `document.head`. Used by `@fnet/cli`'s `html-link` flow block.

queries:
  # Questions
  - "What is @fnet/load-browser-link-url?"
  - "How does the Flownet html-link block load a stylesheet?"
  - "What happened to @flownet/lib-load-browser-link-url?"

  # Noun/keyword phrases
  - "load-browser-link-url"
  - "html-link flow block"

  # Imperative/task forms
  - "Dynamically load a CSS stylesheet link in a browser flow"
---

# `@fnet/load-browser-link-url`

A browser Flownet node that dynamically creates (or reuses by `id`) a `<link rel="stylesheet">`
tag in `document.head` and returns a Promise that settles on `onload` or `onerror`.

| Document | What it answers |
|---|---|
| [reference/load-browser-link-url.md](expert/reference/load-browser-link-url.md) | What it loads, its inputs and Promise behavior, who composes it, how to build and test it, and the move from `@flownet/lib-load-browser-link-url` to `@fnet/load-browser-link-url`. |

Sources synced with it: `src/` (the node).
