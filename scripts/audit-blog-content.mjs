import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const registryPath = 'lib/blog-posts.ts';
const registry = { exports: {} };
vm.runInNewContext(ts.transpileModule(fs.readFileSync(registryPath, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, registry);

const articles = registry.exports.blogPosts.map((post) => {
  const file = `app/blog/${post.slug}/page.tsx`;
  if (!fs.existsSync(file)) return { slug: post.slug, missing: true };
  const source = fs.readFileSync(file, 'utf8');
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const blocks = [];
  const links = [];
  const headings = [];
  let examples = 0;
  const contentStrings = new Map();
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name) && declaration.initializer && ts.isStringLiteral(declaration.initializer)) {
        contentStrings.set(declaration.name.text, declaration.initializer.text);
      }
    }
  }

  function visit(node) {
    if (ts.isJsxElement(node)) {
      const tag = node.openingElement.tagName.getText(ast);
      if (['h1', 'h2', 'h3'].includes(tag)) headings.push(tag);
      if (['pre', 'table'].includes(tag)) examples += 1;
    }
    if (ts.isJsxText(node) && node.text.trim()) blocks.push(node.text);
    if (ts.isJsxExpression(node) && node.expression && ts.isIdentifier(node.expression)) {
      const value = contentStrings.get(node.expression.text);
      if (value !== undefined) blocks.push(value);
    }
    if (ts.isStringLiteral(node) && ts.isPropertyAssignment(node.parent)) {
      const key = node.parent.name.getText(ast);
      if (['body', 'desc', 'detail', 'q', 'a', 'question', 'answer'].includes(key)) blocks.push(node.text);
    }
    if (ts.isJsxAttribute(node) && node.name.getText(ast) === 'href' && node.initializer && ts.isStringLiteral(node.initializer)) {
      links.push(node.initializer.text);
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  const text = blocks.join(' ').replace(/&(?:[a-z]+|#\d+);/gi, ' ').replace(/\s+/g, ' ').trim();
  const warnings = [];
  if (headings.filter((tag) => tag === 'h1').length !== 1) warnings.push('heading-count');
  if (!links.some((href) => /^https?:/.test(href))) warnings.push('no-external-reference-links');
  if (links.includes('/')) warnings.push('homepage-link-review');
  if (/\b(?:expert.tested|our tests?|we tested|our benchmarks?|hands.on test)\b/i.test(source)) warnings.push('testing-claim-review');
  if (/bypass|undetectable|without.getting.caught|evad/i.test(text)) warnings.push('detector-evasion-review');
  if (/guarantee|guaranteeing|guarantees|permanently|without fail/i.test(text)) warnings.push('absolute-claim-review');
  if (/(?:10|60|99|100)%/.test(text)) warnings.push('numeric-claim-review');
  const internalLinks = [...new Set(links.filter((href) => href.startsWith('/') && !href.startsWith('//')))];
  return {
    slug: post.slug, file, title: post.title,
    approximateWords: text ? text.split(/\s+/).length : 0,
    h1Count: headings.filter((tag) => tag === 'h1').length,
    exampleBlocks: examples,
    externalReferences: [...new Set(links.filter((href) => /^https?:/.test(href)))],
    internalLinks,
    warnings,
  };
});

console.log(JSON.stringify({
  articleCount: articles.length,
  missingRoutes: articles.filter((article) => article.missing).map((article) => article.slug),
  articles,
}, null, 2));
