import test from 'node:test';
import assert from 'node:assert/strict';
import manifest from '../src/data/source-manifest.generated.json' with { type: 'json' };
import claims from '../src/data/claims.generated.json' with { type: 'json' };

test('Apple PCC source manifest has expected vertical-slice shape', () => {
  assert.equal(manifest.vendor, 'apple');
  assert.equal(manifest.product, 'private-cloud-compute');
  assert.equal(manifest.sourceCount, manifest.sources.length);
  assert.ok(manifest.sources.length >= 12);
  assert.ok(manifest.sources.some((s) => s.role.includes('operations')));
  assert.ok(manifest.sources.some((s) => s.role.includes('transparency')));
});

test('all claims and diagram records are source-backed', () => {
  for (const claim of claims.claims) assert.ok(claim.sourceRefs.length > 0, claim.id);
  for (const node of claims.diagram.nodes) assert.ok(node.sourceRefs.length > 0, node.id);
  for (const edge of claims.diagram.edges) assert.ok(edge.sourceRefs.length > 0, `${edge.from}->${edge.to}`);
});
