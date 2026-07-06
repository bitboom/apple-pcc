export const appleRequestFlowDetail = [
  {
    id: 'orchestration-token-relay',
    step: '1',
    title: '기기 orchestration, anonymous token, relay',
    summary: '요청은 기기 orchestration에서 시작해 anonymous authorization token을 받고, third-party relay/OHTTP 경로로 PCC Gateway에 도달한다.',
    caveat: 'routing에 필요한 rough region과 pipeline parameter처럼 payload 밖에 남는 최소 메타데이터는 별도 검토 축으로 남긴다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/requestflow.md:26-35',
      'apple/wiki/sources/apple-private-cloud-compute/requestflow.md:45-54',
      'apple/wiki/sources/apple-private-cloud-compute/requestflow.md:63-76',
      'apple/wiki/sources/apple-private-cloud-compute/requestflow.md:101-116',
    ],
  },
  {
    id: 'dek-rek-node-validation',
    step: '2',
    title: 'DEK/REK wrapping, node validation, response path',
    summary: '기기는 attested node의 REK를 확인하고 request DEK를 감싼 뒤, node 검증과 proxy/response 흐름을 통해 결과를 받는다.',
    caveat: 'Apple silicon, SEP, provisioning, gateway eligibility는 여전히 trust anchor에 가깝고 공개 문서만으로 완전히 닫히지 않는다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/requesthandling.md:22-42',
      'apple/wiki/sources/apple-private-cloud-compute/requesthandling.md:48-63',
      'apple/wiki/sources/apple-private-cloud-compute/requesthandling.md:67-91',
    ],
  },
  {
    id: 'transitive-rel',
    step: '3',
    title: 'Transitive trust와 REL',
    summary: 'PCC는 request execution을 release evidence와 연결해 기기가 어느 software state에 key를 release했는지 검토할 수 있게 한다.',
    caveat: 'transitive trust는 release transparency와 attestation 검증에 기대므로, report와 operational observability를 같은 증거로 취급하면 안 된다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/transitivetrust.md:22-42',
      'apple/wiki/sources/apple-private-cloud-compute/transitivetrust.md:44-48',
    ],
  },
];

export const appleReleaseTransparencyAnatomy = [
  {
    id: 'release-record',
    layer: 'Release record',
    title: 'Release digest와 data dependency',
    summary: 'release transparency는 PCC software release와 public metadata를 Merkle log에 묶어 기기와 auditor가 inclusion을 확인하게 하는 표면이다.',
    caveat: '이 표면은 runtime operational logs나 production telemetry sample 공개가 아니다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:22-34',
      'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:36-54',
      'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:56-67',
    ],
  },
  {
    id: 'inclusion-grace',
    layer: 'Inclusion policy',
    title: 'Inclusion, grace period, alert boundary',
    summary: 'release inclusion은 기기 검증 경로에 연결되고, Apple 문서는 inclusion 상태와 alert/grace period를 별도 정책으로 설명한다.',
    caveat: '실제 제품 UX에서 stale proof, log outage, alert가 어떻게 보이는지는 추가 확인 대상이다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:69-84',
      'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:86-88',
    ],
  },
  {
    id: 'transparency-log-protocol',
    layer: 'Log protocol',
    title: 'Merkle log, integrity proof, auditor API',
    summary: 'appendix는 transparency log protocol, checkpoint/inclusion/consistency proof, auditor API를 세부 검토 표면으로 제공한다.',
    caveat: 'auditor API 검증은 release evidence 검증이며 backend retention이나 operator ACL 증명으로 확장하면 안 된다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/appendix_transparencylog.md:24-35',
      'apple/wiki/sources/apple-private-cloud-compute/appendix_transparencylog.md:51-76',
      'apple/wiki/sources/apple-private-cloud-compute/appendix_transparencylog.md:118-139',
      'apple/wiki/sources/apple-private-cloud-compute/appendix_transparencylog.md:141-190',
      'apple/wiki/sources/apple-private-cloud-compute/appendix_transparencylog.md:192-215',
    ],
  },
];

export const appleAttestationBundleAnatomy = [
  {
    id: 'bundle-schema',
    layer: 'Schema',
    title: 'Attestation bundle fields',
    summary: 'attestation bundle은 node identity, measurements, release/transparency evidence를 기기가 검증 가능한 형태로 묶는 request-time 증거다.',
    caveat: 'bundle은 해당 요청의 node evidence이지, 운영 backend telemetry policy 전체를 증명하지 않는다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/appendix_attestationbundle.md:22-33',
      'apple/wiki/sources/apple-private-cloud-compute/appendix_attestationbundle.md:73-91',
    ],
  },
  {
    id: 'bundle-constraints',
    layer: 'Constraints',
    title: '검증 제약과 trust anchor',
    summary: 'bundle 검증은 measurement와 release transparency를 연결하지만, silicon root, SEP, provisioning chain은 설계상 신뢰 전제로 남는다.',
    caveat: '이는 Apple PCC의 강점과 한계가 같은 위치에 있다는 뜻이다. 검증 surface는 넓지만 hardware/provisioning root는 대체되지 않는다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/appendix_attestationbundle.md:94-108'],
  },
];

export const appleIntelligenceReportAnatomy = [
  {
    id: 'report-export',
    layer: 'User report',
    title: 'Apple Intelligence Report export',
    summary: 'Apple Intelligence Report는 사용자가 특정 요청에 사용된 attestation bundle을 export하고 pccvre로 검토할 수 있는 사용자-facing 표면이다.',
    caveat: 'report는 사용자 요청의 attestation evidence이지, logging backend retention/access control의 운영 로그가 아니다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/appendix_appleintelligencereport.md:22-37'],
  },
  {
    id: 'report-boundary',
    layer: 'Evidence boundary',
    title: 'Release/report/observability 분리',
    summary: 'report는 release transparency와 attestation을 사용자가 확인하도록 돕지만, management telemetry와 incident workflow 질문은 따로 남는다.',
    caveat: 'backend retention, operator ACL, incident workflow, exact telemetry sample은 이 report만으로 닫을 수 없다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/appendix_appleintelligencereport.md:22-37',
      'apple/wiki/sources/apple-private-cloud-compute/management.md:39-57',
      'apple/wiki/sources/apple-private-cloud-compute/management.md:110-126',
    ],
  },
];

export const appleVreSourceMatrix = [
  {
    id: 'source-availability',
    axis: 'Source',
    title: '공개 source code',
    summary: '공개 source는 CloudAttestation, Thimble, logging tooling 같은 보안 핵심 경로를 분석하는 데 쓰인다.',
    caveat: '공개 source는 analysis aid이며 production binary의 reproducible-build proof가 아니다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/sourcecode.md:22-29'],
  },
  {
    id: 'vre-analysis',
    axis: 'VRE',
    title: 'Virtual Research Environment',
    summary: 'VRE는 연구자가 PCC software stack을 Apple silicon Mac에서 boot하고 release/tooling을 실험할 수 있게 한다.',
    caveat: 'VRE는 real SEP/GPU 경로와 production 운영 환경을 완전히 재현하지 않는다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/virtualresearchenvironment.md:22-45',
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:166-177',
    ],
  },
  {
    id: 'cross-scope-2026',
    axis: 'Scope',
    title: '2026 Google Cloud/NVIDIA 확장 caveat',
    summary: '2026 확장 PCC는 같은 핵심 요구사항을 유지한다고 설명되지만, Google Cloud/NVIDIA Confidential Computing 범위는 별도 hardware/runtime 분석이 필요하다.',
    caveat: '이 appendix의 현재 근거는 Apple silicon 중심 PCC Security Guide가 주축이며, 2026 확장은 scope-qualified로만 읽는다.',
    refs: ['apple/wiki/sources/apple-official-blog/expanding-pcc.md:24-38'],
  },
];

export const appleThreatControlMap = [
  {
    id: 'non-targeting',
    risk: '특정 사용자 targeting',
    control: 'non-targetability는 소규모 targeted attack을 전체 시스템 공격에 가까운 비용으로 밀어 올리는 설계 목표다.',
    remainingQuestion: 'routing metadata, eligible node selection, rough region privacy budget은 독립 검토가 필요하다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/nontargetability.md:26-39',
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:111-130',
    ],
  },
  {
    id: 'observability-egress',
    risk: '운영 관측성이 사용자 데이터를 내보냄',
    control: 'CloudMetrics/devicemetricsd, splunkloggingd, crash/panic, CloudRemoteDiagnostics, systemservicemonitord, securitymonitorlited, denaliSE health metrics를 분리하고 allowlist/redaction/rate-limit/entitlement/metadata boundary로 제한한다.',
    remainingQuestion: 'panic payload, backend retention, operator ACL, incident workflow, exact production sample, Denali/control-plane metric fields는 공개 문서만으로 닫히지 않는다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/management.md:22-26',
      'apple/wiki/sources/apple-private-cloud-compute/management.md:39-61',
      'apple/wiki/sources/apple-private-cloud-compute/management.md:63-85',
      'apple/wiki/sources/apple-private-cloud-compute/management.md:87-138',
      'apple/wiki/sources/apple-private-cloud-compute/softwarelayering.md:145-154',
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:52-62',
      'apple/wiki/sources/apple-private-cloud-compute/noprivilegedaccess.md:22-28',
    ],
  },
  {
    id: 'attack-caveats',
    risk: '공개 검증 표면의 과대해석',
    control: 'Apple 문서는 accidental disclosure, compromise, physical/internal access, runtime tampering 범주를 분리해 공격 caveat를 설명한다.',
    remainingQuestion: 'source/VRE/report를 reproducible build, production equivalence, 운영 감사 증거로 확대 해석하지 않는 독립 체크가 필요하다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:26-30',
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:52-62',
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:147-156',
      'apple/wiki/sources/apple-private-cloud-compute/attacks.md:166-177',
    ],
  },
  {
    id: 'runtime-config-assets',
    risk: 'runtime config/assets가 attested state를 우회',
    control: 'runtime-configurable properties와 cloud-distributed assets는 보안 속성을 바꾸지 못하는 untrusted input으로 취급되어야 한다.',
    remainingQuestion: 'asset update governance와 request execution log sample은 추가 추적 대상이다.',
    refs: [
      'apple/wiki/sources/apple-private-cloud-compute/runtimeconfigassets.md:22-28',
      'apple/wiki/sources/apple-private-cloud-compute/runtimeconfigassets.md:40-48',
    ],
  },
];
