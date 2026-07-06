import fs from 'node:fs';
import path from 'node:path';
import * as claimReview from '../src/data/apple-claim-review.js';
import * as appendixReview from '../src/data/apple-appendix-review.js';
import * as clientTrust from '../src/data/apple-client-trust.js';
import * as logging from '../src/data/apple-logging.js';
import * as visuals from '../src/data/apple-visuals.js';

const root = process.cwd();
const corpus = process.env.PCC_REF_DIR || path.resolve(root, '../pcc-ref');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/data/source-manifest.generated.json'), 'utf8'));
const claims = JSON.parse(fs.readFileSync(path.join(root, 'src/data/claims.generated.json'), 'utf8'));
const errors = [];

if (manifest.sourceCount !== manifest.sources.length) errors.push('sourceCount does not match sources length');
for (const source of manifest.sources) {
  if (!source.renderTarget || !source.sourceSha256 || !source.canonicalUrl) errors.push(`bad source manifest entry ${source.id}`);
  const p = path.join(corpus, source.renderTarget);
  if (fs.existsSync(corpus) && !fs.existsSync(p)) errors.push(`missing render target in corpus: ${source.renderTarget}`);
}
function lineCount(text) { return text.split(String.fromCharCode(10)).length; }
function checkRef(ref) {
  const match = /^(.+\.md):(\d+)-(\d+)$/.exec(ref);
  if (!match) { errors.push(`bad source ref format: ${ref}`); return; }
  const [, rel, startRaw, endRaw] = match;
  const source = manifest.sources.find((item) => item.renderTarget === rel);
  if (!source) errors.push(`source ref does not map to manifest renderTarget: ${ref}`);
  const file = path.join(corpus, rel);
  if (!fs.existsSync(corpus)) return;
  if (!fs.existsSync(file)) { errors.push(`missing source file: ${rel}`); return; }
  const lines = lineCount(fs.readFileSync(file, 'utf8'));
  const start = Number(startRaw); const end = Number(endRaw);
  if (start < 1 || end < start || end > lines) errors.push(`line range out of bounds: ${ref}`);
}
for (const claim of claims.claims) {
  if (!claim.sourceRefs?.length) errors.push(`claim missing refs: ${claim.id}`);
  for (const ref of claim.sourceRefs || []) checkRef(ref);
}
for (const node of claims.diagram.nodes) {
  if (!node.sourceRefs?.length) errors.push(`diagram node missing refs: ${node.id}`);
  for (const ref of node.sourceRefs || []) checkRef(ref);
}
for (const edge of claims.diagram.edges) {
  if (!edge.sourceRefs?.length) errors.push(`diagram edge missing refs: ${edge.from}->${edge.to}`);
  for (const ref of edge.sourceRefs || []) checkRef(ref);
}
function collectRefs(value, refs = []) {
  if (Array.isArray(value)) for (const item of value) collectRefs(item, refs);
  else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) key === 'refs' && Array.isArray(item) ? refs.push(...item) : collectRefs(item, refs);
  return refs;
}
for (const [name, module] of Object.entries({ visuals, claimReview, appendixReview, clientTrust, logging })) {
  const refs = collectRefs(module);
  if (!refs.length) errors.push(`${name} data has no source refs`);
  for (const ref of refs) checkRef(ref);
}
const publishable = ['src', 'astro.config.mjs', 'package.json', 'DESIGN.md', 'README.md'];
const forbidden = ['/Users/', '.venv', '/.git/', '.omo', '.omx', '.hermes', 'BEGIN PRIVATE KEY', 'API_KEY=', 'sk-', 'gho_'];
function scanFile(p) {
  if (!/\.(mjs|js|json|mdx|md|css|ts|astro|yml|yaml)$/.test(p)) return;
  const text = fs.readFileSync(p, 'utf8');
  for (const pat of forbidden) if (text.includes(pat)) errors.push(`forbidden pattern ${pat} in ${path.relative(root, p)}`);
}
function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (!['node_modules', 'dist', '.astro'].includes(entry.name)) scan(p); }
    else scanFile(p);
  }
}
for (const item of publishable) {
  const p = path.join(root, item);
  if (!fs.existsSync(p)) continue;
  if (fs.statSync(p).isDirectory()) scan(p); else scanFile(p);
}
if (errors.length) { console.error(errors.map((e) => `- ${e}`).join(String.fromCharCode(10))); process.exit(1); }
console.log(`OK evidence validation: ${manifest.sources.length} sources, ${claims.claims.length} claims, ${claims.diagram.nodes.length} diagram nodes, ${claims.diagram.edges.length} diagram edges`);
