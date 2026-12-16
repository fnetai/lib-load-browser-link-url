# @fnet/load-browser-link-url

> **New name.** From version 0.1.5, this package is published as `@fnet/load-browser-link-url`. The old name, `@flownet/lib-load-browser-link-url`, stays on npm (last version 0.1.4) and gets no more updates.

A browser Flownet node that dynamically appends a `<link rel="stylesheet">` element to `document.head` and resolves when it loads.

```js
import loadLinkUrl from '@fnet/load-browser-link-url';

await loadLinkUrl({
  src: 'https://example.com/theme.css',
  id: 'app-theme',
  attrs: { media: 'screen' },
});
```

| Input | Purpose |
|---|---|
| `src` | Stylesheet URL assigned to `link.href` |
| `id` | Optional element `id`; if `<link id="...">` already exists, reuses it instead of appending a duplicate |
| `exists` | Optional `() => boolean` guard; resolves immediately when it returns truthy |
| `defer` | When `true`, sets `link.defer = true`; otherwise sets `link.async = true` |
| `attrs` | Optional map of extra HTML attributes applied with `setAttribute` |

## Build and test

```sh
fnode build
bun test test
```
