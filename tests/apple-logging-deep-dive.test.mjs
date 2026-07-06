import test from 'node:test';
import assert from 'node:assert/strict';
import { appleLoggingBoundaryNotes, appleLoggingChannels, appleLoggingExcluded, appleLoggingThreats } from '../src/data/apple-logging.js';

function collectRecords(value, records = []) {
  if (Array.isArray(value)) for (const item of value) collectRecords(item, records);
  else if (value && typeof value === 'object') {
    if ('refs' in value) records.push(value);
    for (const item of Object.values(value)) collectRecords(item, records);
  }
  return records;
}

test('Apple logging deep dive separates production egress, management, and VRE replay surfaces', () => {
  const ids = new Set(appleLoggingChannels.map((row) => row.id));
  for (const id of ['metrics', 'logs', 'crash-reports', 'panic-reports', 'remote-diagnostics', 'service-health', 'security-events', 'firewall-metrics', 'research-vre']) {
    assert.ok(ids.has(id), id);
  }

  assert.ok(appleLoggingBoundaryNotes.some((note) => note.id === 'five-egress-types'));
  assert.deepEqual(appleLoggingExcluded.map((row) => row.id), ['interactive-shell-debugging', 'sysdiagnose', 'os-analytics', 'execution-traces']);
  assert.ok(appleLoggingThreats.some((threat) => threat.risk.includes('Panic reports')));

  const panic = appleLoggingChannels.find((row) => row.id === 'panic-reports');
  assert.match(panic.caveat, /추가 redaction/);

  const sourceLinks = appleLoggingChannels.flatMap((row) => row.sourceLinks ?? []);
  assert.ok(sourceLinks.length >= 5);
  assert.ok(sourceLinks.some((source) => source.url.includes('PCCFrontend.swift')));
  assert.ok(sourceLinks.some((source) => source.url.includes('PanicMonitor.swift')));
  assert.ok(!sourceLinks.some((source) => source.url.endsWith('/SecurityMonitorLite/')));
  for (const source of sourceLinks) {
    assert.ok(source.url.startsWith('https://github.com/apple/security-pcc'), source.url);
    assert.ok(!source.url.includes('/Users/'), source.url);
  }

  for (const record of collectRecords([appleLoggingBoundaryNotes, appleLoggingExcluded, appleLoggingChannels, appleLoggingThreats])) {
    assert.ok(record.refs.length > 0);
    for (const ref of record.refs) assert.match(ref, /^apple\/wiki\/sources\/.+\.md:\d+-\d+$/, ref);
  }
});
