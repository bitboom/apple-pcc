import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const appendixArrays = [
  'appleRequestFlowDetail',
  'appleReleaseTransparencyAnatomy',
  'appleAttestationBundleAnatomy',
  'appleIntelligenceReportAnatomy',
  'appleVreSourceMatrix',
  'appleThreatControlMap',
];

const appendixAnchors = [
  'request-flow-detail',
  'release-transparency-anatomy',
  'attestation-bundle-anatomy',
  'apple-intelligence-report-anatomy',
  'vre-source-matrix',
  'threat-control-map',
  'logging-telemetry-egress-map',
  'release-transparency-map',
];

function collectRecords(value, records = []) {
  if (Array.isArray(value)) {
    for (const item of value) collectRecords(item, records);
  } else if (value && typeof value === 'object') {
    if ('refs' in value) records.push(value);
    for (const item of Object.values(value)) collectRecords(item, records);
  }
  return records;
}

test('Apple appendix review data exports source-backed parity arrays', async () => {
  const appendixReview = await import('../src/data/apple-appendix-review.js');

  for (const name of appendixArrays) {
    assert.ok(Array.isArray(appendixReview[name]), name);
    assert.ok(appendixReview[name].length > 0, name);
    for (const record of collectRecords(appendixReview[name])) {
      assert.ok(Array.isArray(record.refs), `${name} record is missing refs`);
      assert.ok(record.refs.length > 0, `${name} record has empty refs`);
      for (const ref of record.refs) assert.match(ref, /^apple\/wiki\/sources\/.+\.md:\d+-\d+$/, `${name} bad ref: ${ref}`);
    }
  }
});

test('technical appendix exposes stable appendix and existing map anchors', () => {
  const text = fs.readFileSync(path.join(process.cwd(), 'src/content/docs/projects/apple-pcc/technical-appendix.mdx'), 'utf8');

  for (const anchor of appendixAnchors) {
    assert.match(text, new RegExp(`#${anchor}\\b|id=["']${anchor}["']`), anchor);
  }
});
