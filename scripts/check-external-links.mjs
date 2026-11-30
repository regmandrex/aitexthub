import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const policy = { exports: {}, URL };
vm.runInNewContext(ts.transpileModule(
  fs.readFileSync(new URL('../lib/external-links.ts', import.meta.url), 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } },
).outputText, policy);
export const { isExternalLink, externalLinkRel } = policy.exports;

function literal(node) {
  if (!node) return undefined;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isJsxExpression(node)) return literal(node.expression);
  return undefined;
}

export function checkSource(file, source) {
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const errors = [];
  const counts = { external: 0, dynamic: 0, previews: 0 };
  const linkTags = new Set(['a']);
  const relHelpers = new Set();
  const previewHelpers = new Set();
  for (const node of ast.statements) {
    if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) continue;
    if (node.moduleSpecifier.text === 'next/link' && node.importClause?.name) {
      linkTags.add(node.importClause.name.text);
    }
    if (node.moduleSpecifier.text === '@/lib/external-links') {
      const bindings = node.importClause?.namedBindings;
      if (bindings && ts.isNamedImports(bindings)) {
        for (const name of bindings.elements) {
          const imported = name.propertyName?.text ?? name.name.text;
          if (imported === 'externalLinkRel') relHelpers.add(name.name.text);
          if (imported === 'nofollowPreviewLinks') previewHelpers.add(name.name.text);
        }
      }
    }
  }
  function error(node, message) {
    errors.push({ file, line: ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1, message });
  }
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(ast);
      const attrs = node.attributes.properties.filter(ts.isJsxAttribute);
      const attr = name => attrs.find(item => item.name.getText(ast) === name);
      const href = attr('href');
      if (linkTags.has(tag)) {
        if (node.attributes.properties.some(ts.isJsxSpreadAttribute)) {
          error(node, 'Review spread link props so href and rel cannot bypass the policy.');
        }
        if (href) {
          const value = literal(href.initializer);
          const rel = attr('rel');
          const tokens = literal(rel?.initializer)?.toLowerCase().split(/\s+/) ?? [];
          const explicit = tokens.includes('nofollow') && !tokens.some(t => t === 'follow' || t === 'dofollow');
          const relExpression = rel?.initializer && ts.isJsxExpression(rel.initializer)
            ? rel.initializer.expression : undefined;
          const hrefExpression = href.initializer && ts.isJsxExpression(href.initializer)
            ? href.initializer.expression : undefined;
          const call = relExpression && ts.isCallExpression(relExpression) ? relExpression : undefined;
          const first = call?.arguments[0];
          const sameHref = first && (value !== undefined
            ? literal(first) === value
            : hrefExpression && first.getText(ast) === hrefExpression.getText(ast));
          const qualified = call && ts.isIdentifier(call.expression)
            && relHelpers.has(call.expression.text) && sameHref;
          if (value === undefined) {
            counts.dynamic += 1;
            if (!explicit && !qualified) error(node, 'Dynamic link needs externalLinkRel for its own href.');
          } else if (isExternalLink(value)) {
            counts.external += 1;
            if (!explicit && !qualified) error(node, 'External link is missing rel="nofollow".');
          }
        }
      }
      if (tag !== 'script' && attr('dangerouslySetInnerHTML')) {
        counts.previews += 1;
        const ref = attr('ref')?.initializer;
        const arrow = ref && ts.isJsxExpression(ref) && ref.expression;
        const call = arrow && ts.isArrowFunction(arrow) && ts.isCallExpression(arrow.body) && arrow.body;
        if (!call || !ts.isIdentifier(call.expression) || !previewHelpers.has(call.expression.text)
          || call.arguments[0]?.getText(ast) !== arrow.parameters[0]?.name.getText(ast)) {
          error(node, 'HTML preview needs a nofollowPreviewLinks ref for rendered outbound links.');
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return { errors, counts };
}

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? sourceFiles(file) : /\.[cm]?[jt]sx?$/.test(file) ? [file] : [];
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = ['app', 'components', 'lib'].flatMap(sourceFiles);
  const results = files.map(file => checkSource(file, fs.readFileSync(file, 'utf8')));
  const errors = results.flatMap(result => result.errors);
  const counts = results.reduce((total, result) => ({
    external: total.external + result.counts.external,
    dynamic: total.dynamic + result.counts.dynamic,
    previews: total.previews + result.counts.previews,
  }), { external: 0, dynamic: 0, previews: 0 });
  for (const error of errors) console.error(`${error.file}:${error.line} ${error.message}`);
  console.log(JSON.stringify({ files: files.length, ...counts, violations: errors.length }));
  if (errors.length) process.exitCode = 1;
}
