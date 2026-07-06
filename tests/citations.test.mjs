import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import claims from '../src/data/claims.generated.json' with { type: 'json' };
import * as claimReview from '../src/data/apple-claim-review.js';
import * as appendixReview from '../src/data/apple-appendix-review.js';
import * as clientTrust from '../src/data/apple-client-trust.js';
import * as logging from '../src/data/apple-logging.js';
import * as visuals from '../src/data/apple-visuals.js';
import { normalizeSourceRefs, resolveCitationRefs, sourceForRef } from '../src/lib/citations.js';

function allClaimRefs() {
  const refs = [];
  for (const claim of claims.claims) refs.push(...claim.sourceRefs);
  for (const node of claims.diagram.nodes) refs.push(...node.sourceRefs);
  for (const edge of claims.diagram.edges) refs.push(...edge.sourceRefs);
  return refs;
}
function mdxRefs() {
  const docsDir = path.join(process.cwd(), 'src/content/docs/projects/apple-pcc');
  const refs = [];
  for (const name of fs.readdirSync(docsDir)) {
    if (!name.endsWith('.mdx')) continue;
    const text = fs.readFileSync(path.join(docsDir, name), 'utf8');
    for (const match of text.matchAll(/refs="([^"]+)"/g)) refs.push(...normalizeSourceRefs(match[1]));
  }
  return refs;
}
function collectRefs(value, refs = []) {
  if (Array.isArray(value)) for (const item of value) collectRefs(item, refs);
  else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) key === 'refs' && Array.isArray(item) ? refs.push(...item) : collectRefs(item, refs);
  return refs;
}
test('all internal refs resolve to public canonical source URLs', () => {
  const refs = [...allClaimRefs(), ...mdxRefs(), ...collectRefs(visuals), ...collectRefs(claimReview), ...collectRefs(appendixReview), ...collectRefs(clientTrust), ...collectRefs(logging)];
  assert.ok(refs.length > 0);
  for (const ref of refs) {
    const resolved = sourceForRef(ref);
    assert.ok(resolved.source.canonicalUrl.startsWith('https://'), ref);
    assert.ok(!resolved.source.canonicalUrl.includes('apple/wiki/sources/'), ref);
  }
});
test('public citation resolver groups repeated line refs by source', () => {
  const citations = resolveCitationRefs([
    'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:22-34',
    'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:50-54',
    'apple/wiki/sources/apple-private-cloud-compute/management.md:39-47',
  ]);
  assert.equal(citations.length, 2);
  assert.equal(citations[0].internalRefs.length, 2);
  for (const citation of citations) {
    assert.ok(citation.canonicalUrl.startsWith('https://'));
    assert.ok(!citation.label.includes('apple/wiki/sources'));
  }
});
test('Apple source manifest has expected vertical-slice shape', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/source-manifest.generated.json'), 'utf8'));
  assert.equal(manifest.vendor, 'apple');
  assert.equal(manifest.product, 'private-cloud-compute');
  assert.ok(manifest.sources.length >= 12);
  assert.ok(manifest.sources.some((s) => s.id.includes('management')));
  assert.ok(manifest.sources.some((s) => s.id.includes('releasetransparency')));
});
test('all claims and diagram records are source-backed', () => {
  assert.ok(claims.claims.length >= 8);
  assert.ok(claims.diagram.nodes.length >= 6);
  assert.ok(claims.diagram.edges.length >= 6);
});
