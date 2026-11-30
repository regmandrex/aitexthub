import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import test from 'node:test';
import ts from 'typescript';
import { checkSource, externalLinkRel, isExternalLink } from './check-external-links.mjs';

const check = source => {
  const ast = ts.createSourceFile('fixture.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.equal(ast.parseDiagnostics.length, 0, 'The fixture must be valid TSX.');
  return checkSource('fixture.tsx', source).errors;
};
const helperImport = "import { externalLinkRel, nofollowPreviewLinks } from '@/lib/external-links';";

test('structured-data examples stay inside their JSON script', () => {
  const payload = '</script><a href="https://example.com">Unexpected link</a><script>';
  for (const file of ['JsonLd.tsx', 'FaqJsonLd.tsx']) {
    const context = { exports: {}, require: createRequire(import.meta.url) };
    const source = fs.readFileSync(new URL(`../components/${file}`, import.meta.url), 'utf8');
    vm.runInNewContext(ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
    }).outputText, context);
    const element = file === 'JsonLd.tsx'
      ? context.exports.JsonLd({ data: { payload } })
      : context.exports.default({ faqs: [{ question: 'Example', answer: payload }] });
    const serialized = element.props.dangerouslySetInnerHTML.__html;
    assert.equal(serialized.includes('<'), false);
    const decoded = JSON.parse(serialized);
    assert.equal(file === 'JsonLd.tsx' ? decoded.payload : decoded.mainEntity[0].acceptedAnswer.text, payload);
  }
});

test('external hosts include subdomain tricks and protocol-relative URLs', () => {
  for (const href of ['https://example.com', '//example.com/path', 'HTTPS://EXAMPLE.COM',
    'https://aitextcleanuptools.com.example.org', 'https://aitextcleanuptools.com@example.com']) {
    assert.equal(isExternalLink(href), true, href);
    assert.equal(externalLinkRel(href), 'nofollow');
  }
});

test('internal navigation and non-web download schemes retain their rel', () => {
  for (const href of ['/blog', '#section', '?page=2', 'https://aitextcleanuptools.com/blog',
    'https://www.aitextcleanuptools.com/blog', 'blob:https://aitextcleanuptools.com/id',
    'data:image/svg+xml,test', 'mailto:support@aitextcleanuptools.com']) {
    assert.equal(externalLinkRel(href), undefined, href);
    assert.equal(externalLinkRel(href, 'noopener noreferrer'), 'noopener noreferrer', href);
  }
});

test('existing link qualifications survive and follow tokens are removed', () => {
  assert.equal(externalLinkRel('https://example.com', 'sponsored ugc noopener noreferrer dofollow follow'),
    'sponsored ugc noopener noreferrer nofollow');
  assert.equal(externalLinkRel('https://example.com', 'NOFOLLOW noopener nofollow'), 'nofollow noopener');
});

test('ordinary unqualified external anchors fail', () => {
  assert.equal(check('<a href="https://example.com">Source</a>').length, 1);
});
test('noopener and noreferrer alone do not qualify a link', () => {
  assert.equal(check('<a href="https://example.com" rel="noopener noreferrer">Source</a>').length, 1);
});
test('nofollow and existing qualifications are accepted', () => {
  assert.equal(check('<a href="https://example.com" rel="nofollow noopener sponsored">Source</a>').length, 0);
});
test('protocol-relative links also require qualification', () => {
  assert.equal(check('<a href="//example.com">Source</a>').length, 1);
});
test('same-site links remain crawlable without nofollow', () => {
  assert.equal(check('<><a href="/blog">Blog</a><a href="https://aitextcleanuptools.com/blog">Blog</a></>').length, 0);
});
test('Next Link aliases receive the same check', () => {
  assert.equal(check('import NextLink from "next/link"; <NextLink href="https://example.com">Source</NextLink>').length, 1);
});
test('dynamic URLs need their own qualification', () => {
  assert.equal(check('<a href={result}>Open</a>').length, 1);
  assert.equal(check(helperImport + '<a href={result} rel={externalLinkRel(result)}>Open</a>').length, 0);
  assert.equal(check(helperImport + '<a href={result} rel={externalLinkRel(other)}>Open</a>').length, 1);
});
test('HTML previews require the preview callback', () => {
  assert.equal(check('<div dangerouslySetInnerHTML={{__html: output}} />').length, 1);
  assert.equal(check(helperImport + '<div dangerouslySetInnerHTML={{__html: output}} ref={node => nofollowPreviewLinks(node)} />').length, 0);
});
test('scripts, resource links, and escaped code examples are outside anchor policy', () => {
  assert.equal(check('<><script type="application/ld+json" dangerouslySetInnerHTML={{__html: json}} /><link rel="preconnect" href="https://example.com" /><code>{"<a href=\\"https://example.com\\">example</a>"}</code></>').length, 0);
});
