import manifest from '../data/source-manifest.generated.json' with { type: 'json' };

const labelsKo = {
  'apple-official-blog-private-cloud-compute': 'Apple Security Research, Private Cloud Compute 소개',
  'apple-pcc-blog-new-frontier-2024-06': 'Apple Security Research, Private Cloud Compute 소개',
  'apple-pcc-blog-expanding-pcc': 'Apple Security Research, Expanding PCC',
  'apple-private-cloud-compute-private-cloud-compute': 'Apple, PCC Security Guide 개요',
  'apple-private-cloud-compute-corerequirements': 'Apple, PCC 핵심 요구사항',
  'apple-private-cloud-compute-statelessandenforcable': 'Apple, Stateless computation',
  'apple-private-cloud-compute-noprivilegedaccess': 'Apple, No privileged runtime access',
  'apple-private-cloud-compute-nontargetability': 'Apple, Non-targetability',
  'apple-private-cloud-compute-verifiabletransparency': 'Apple, Verifiable transparency',
  'apple-private-cloud-compute-requestflow': 'Apple, PCC request flow',
  'apple-private-cloud-compute-requesthandling': 'Apple, Attested request handling',
  'apple-private-cloud-compute-runtimeconfigassets': 'Apple, Runtime configuration and assets',
  'apple-private-cloud-compute-releasetransparency': 'Apple, Release transparency',
  'apple-private-cloud-compute-management': 'Apple, Management & Operations',
  'apple-private-cloud-compute-softwarelayering': 'Apple, Software Layering',
  'apple-private-cloud-compute-vreinteraction': 'Apple, VRE interaction',
  'apple-private-cloud-compute-attacks': 'Apple, Anticipating attacks',
  'apple-private-cloud-compute-sourcecode': 'Apple, PCC source code',
  'apple-private-cloud-compute-virtualresearchenvironment': 'Apple, PCC VRE',
  'apple-private-cloud-compute-appendix_transparencylog': 'Apple, Transparency Log appendix',
  'apple-private-cloud-compute-appendix_appleintelligencereport': 'Apple, Apple Intelligence Report appendix',
  'apple-private-cloud-compute-appendix_attestationbundle': 'Apple, Attestation Bundle appendix',
};

const publisherKo = Object.fromEntries(Object.keys(labelsKo).map((id) => [id, id.includes('official-blog') ? 'Apple Security Research' : 'Apple Security']));

export function sourceLabelKo(source) { return labelsKo[source.id] ?? source.title; }
export function sourcePublisherKo(source) { return publisherKo[source.id] ?? 'Apple'; }
export function normalizeSourceRefs(rawRefs) {
  if (!rawRefs) return [];
  if (Array.isArray(rawRefs)) return rawRefs.map((ref) => String(ref).trim()).filter(Boolean);
  return String(rawRefs).split('|').map((ref) => ref.trim()).filter(Boolean);
}
export function sourceForRef(ref) {
  const match = /^(.+\.md):(\d+)-(\d+)$/.exec(ref);
  if (!match) throw new Error(`Bad source reference format: ${ref}`);
  const [, renderTarget, startRaw, endRaw] = match;
  const source = manifest.sources.find((item) => item.renderTarget === renderTarget);
  if (!source) throw new Error(`No source manifest entry for reference: ${ref}`);
  return { source, renderTarget, lineStart: Number(startRaw), lineEnd: Number(endRaw) };
}
export function resolveCitationRefs(rawRefs, { locale = 'ko' } = {}) {
  const refs = normalizeSourceRefs(rawRefs);
  const grouped = new Map();
  for (const ref of refs) {
    const resolved = sourceForRef(ref);
    const id = resolved.source.id;
    if (!grouped.has(id)) {
      grouped.set(id, {
        sourceId: id,
        label: locale === 'ko' ? sourceLabelKo(resolved.source) : resolved.source.title,
        publisher: locale === 'ko' ? sourcePublisherKo(resolved.source) : resolved.source.title,
        title: resolved.source.title,
        canonicalUrl: resolved.source.canonicalUrl,
        date: resolved.source.date,
        internalRefs: [],
      });
    }
    grouped.get(id).internalRefs.push(ref);
  }
  return [...grouped.values()];
}
export function allManifestSources() { return manifest.sources; }
