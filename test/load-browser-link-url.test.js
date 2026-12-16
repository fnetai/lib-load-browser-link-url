import { test, expect, describe, beforeEach, afterEach } from 'bun:test';
import loadLinkSrc from '../src/index.js';
import loadLinkDist from '../.workspace/dist/default/esm/index.js';

function createMockDocument() {
  const headChildren = [];

  function makeElement(tagName) {
    const attrs = new Map();
    return {
      tagName: tagName.toUpperCase(),
      id: '',
      rel: '',
      href: '',
      async: false,
      defer: false,
      onload: null,
      onerror: null,
      attributes: attrs,
      setAttribute(k, v) {
        attrs.set(k, String(v));
      },
      getAttribute(k) {
        return attrs.get(k) ?? null;
      },
    };
  }

  return {
    head: {
      children: headChildren,
      appendChild(el) {
        headChildren.push(el);
        return el;
      },
    },
    createElement(tag) {
      return makeElement(tag);
    },
    querySelector(selector) {
      const m = /^link\[id='([^']*)'\]$/.exec(selector);
      if (!m) return null;
      return headChildren.find((el) => el.tagName === 'LINK' && el.id === m[1]) || null;
    },
  };
}

for (const [label, loadLinkUrl] of [
  ['src', loadLinkSrc],
  ['dist', loadLinkDist],
]) {
  describe(`@fnet/load-browser-link-url (${label})`, () => {
    let prevDocument;
    let doc;

    beforeEach(() => {
      prevDocument = globalThis.document;
      doc = createMockDocument();
      globalThis.document = doc;
    });

    afterEach(() => {
      if (prevDocument === undefined) delete globalThis.document;
      else globalThis.document = prevDocument;
    });

    test('appends stylesheet link with async=true by default and resolves on onload', async () => {
      const p = loadLinkUrl({
        src: 'https://example.com/a.css',
        id: 'style-a',
        attrs: { media: 'screen', crossorigin: 'anonymous' },
      });

      expect(doc.head.children).toHaveLength(1);
      const link = doc.head.children[0];
      expect(link.rel).toBe('stylesheet');
      expect(link.href).toBe('https://example.com/a.css');
      expect(link.id).toBe('style-a');
      expect(link.async).toBe(true);
      expect(link.defer).toBe(false);
      expect(link.getAttribute('media')).toBe('screen');
      expect(link.getAttribute('crossorigin')).toBe('anonymous');

      link.onload({ type: 'load' });
      await expect(p).resolves.toBeUndefined();
    });

    test('sets defer=true instead of async when defer is true', async () => {
      const p = loadLinkUrl({ src: 'https://example.com/defer.css', defer: true });
      const link = doc.head.children[0];
      expect(link.defer).toBe(true);
      expect(link.async).toBe(false);
      link.onload({});
      await p;
    });

    test('resolves immediately without touching DOM when exists() returns truthy', async () => {
      await expect(
        loadLinkUrl({ src: 'https://example.com/skip.css', exists: () => true })
      ).resolves.toBeUndefined();
      expect(doc.head.children).toHaveLength(0);
    });

    test('reuses existing link tag by id and chains previous onload', async () => {
      const existing = doc.createElement('link');
      existing.id = 'existing-css';
      let prevCalled = false;
      existing.onload = () => { prevCalled = true; };
      doc.head.appendChild(existing);

      const p = loadLinkUrl({ src: 'https://example.com/ignored.css', id: 'existing-css' });
      expect(doc.head.children).toHaveLength(1);

      existing.onload({ type: 'load' });
      await p;
      expect(prevCalled).toBe(true);
    });

    test('rejects with src string on onerror', async () => {
      const p = loadLinkUrl({ src: 'https://example.com/broken.css' });
      doc.head.children[0].onerror({ type: 'error' });
      await expect(p).rejects.toBe('https://example.com/broken.css');
    });
  });
}
