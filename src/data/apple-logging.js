export const appleLoggingBoundaryNotes = [
  {
    id: 'five-egress-types',
    title: '다섯 가지 diagnostic data type',
    summary: 'Apple VRE 문서는 PCC node 밖으로 나갈 수 있는 diagnostic data를 logs, crash reports, panic reports, security events, metrics 다섯 유형으로 나눈다.',
    caveat: '이 구분은 “로그가 없다”가 아니라 production export point와 VRE replay 표면을 분리해서 보라는 신호다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/vreinteraction.md:140-145', 'apple/wiki/sources/apple-private-cloud-compute/noprivilegedaccess.md:22-28'],
  },
  {
    id: 'policy-inspection-boundary',
    title: 'policy는 공개 image 안에서 inspect 가능하지만 sample은 별도',
    summary: 'Apple은 filtering rule을 published software images에 포함해 독립 검토가 가능하다고 설명하고, VRE diagnostic logging으로 running system 분석을 지원한다고 설명한다.',
    caveat: '공개 문서가 policy shape를 보여 주더라도 backend retention, operator ACL, incident workflow, exact production telemetry sample을 자동으로 공개하는 것은 아니다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:22-26', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:52-62'],
  },
];


export const appleLoggingExcluded = [
  {
    id: 'interactive-shell-debugging',
    title: 'Interactive shell / remote debugging',
    summary: 'PCC는 SRE interactive shell, remote shell, Developer Mode, 일반 debugging workflow를 배제하고 purpose-built operational interfaces로 대체한다.',
    caveat: '이는 관측성이 없다는 뜻이 아니라 open-ended privileged interface를 제한된 export/management point로 바꾼다는 뜻이다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:28-35', 'apple/wiki/sources/apple-private-cloud-compute/noprivilegedaccess.md:22-28'],
  },
  {
    id: 'sysdiagnose',
    title: 'Sysdiagnose archive',
    summary: 'PCC node가 Restricted Execution Mode에 들어가면 sysdiagnose는 비활성화되고, PCC는 specific and necessary data collection을 사용한다고 설명된다.',
    caveat: 'targeted collection이 무엇을 포함하는지는 각 export point별로 다시 확인해야 한다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:28-35'],
  },
  {
    id: 'os-analytics',
    title: 'OS Analytics opt-in reporting',
    summary: 'PCC는 OS의 opt-in analytics, diagnostics, usage reporting 대신 PCC-specific privacy policy를 적용할 수 있는 mechanism을 사용한다고 설명된다.',
    caveat: '이는 CloudMetrics/security events 같은 PCC-specific observability가 존재한다는 사실과 함께 읽어야 한다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:28-35'],
  },
  {
    id: 'execution-traces',
    title: 'High-resolution execution traces',
    summary: 'Instruments Time Profiler 같은 detailed execution-trace recording은 side-channel risk 때문에 의도적으로 제외된 도구로 설명된다.',
    caveat: 'performance debugging 필요는 CloudRemoteDiagnostics나 metrics 같은 제한 표면으로 이동한다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:28-35'],
  },
];

export const appleLoggingChannels = [
  {
    id: 'metrics',
    category: 'Metrics',
    inside: 'CloudMetrics / cloudmetricsd, CloudBoard, TIE, devicemetricsd',
    boundaryControl: 'restrictive metric allowlist, allowed dimensions, valid ranges, export frequency, local temporal aggregation',
    outside: 'Apple metrics service via OpenTelemetry Protocol; VRE에서는 local OTLP collector',
    auditSurface: 'MetricsFilter.swift와 PrivateCloudSupport cryptex configuration이 metric 이름, dimension, range, publish interval을 검토 표면으로 만든다.',
    caveat: 'aggregate cardinality, exact production metric payload, backend retention과 access policy는 공개 문서만으로 닫히지 않는다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:39-47', 'apple/wiki/sources/apple-private-cloud-compute/softwarelayering.md:145-154', 'apple/wiki/sources/apple-private-cloud-compute/vreinteraction.md:200-249'],
    sourceLinks: [
      { label: 'CloudMetrics', url: 'https://github.com/apple/security-pcc/tree/main/CloudMetrics/' },
      { label: 'MetricsFilter.swift', url: 'https://github.com/apple/security-pcc/tree/main/CloudMetrics/Sources/CloudMetricsCore/MetricsFilter.swift' },
    ],
  },
  {
    id: 'logs',
    category: 'Log filtering',
    inside: 'os_log call sites / splunkloggingd',
    boundaryControl: 'per-log-line allowlist keyed by Mach-O image, subsystem/category, format string, audited argument types, optional composed-message drop',
    outside: 'approved log collection path; VRE에서는 Splunk HEC-compatible local collector',
    auditSurface: 'AuditTable.swift의 sender/format-string table shape와 PrivateCloudSupport allowlist가 핵심 검토 지점이다.',
    caveat: 'format string은 정적으로 안전해 보여도 runtime interpolation이 user data를 만들 수 있으므로 emitted sample과 policy diff 검토가 남는다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:49-61', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:52-62', 'apple/wiki/sources/apple-private-cloud-compute/sourcecode.md:26-29', 'apple/wiki/sources/apple-private-cloud-compute/vreinteraction.md:146-188'],
    sourceLinks: [
      { label: 'splunkloggingd', url: 'https://github.com/apple/security-pcc/tree/main/darwinOSBits/splunkloggingd/' },
      { label: 'AuditTable.swift', url: 'https://github.com/apple/security-pcc/tree/main/darwinOSBits/splunkloggingd/AuditTable.swift' },
    ],
  },
  {
    id: 'crash-reports',
    category: 'Crash reporting',
    inside: 'crash reporter / splunkloggingd CrashMonitor',
    boundaryControl: 'intrinsically-safe vs process-state-dependent fields, partial/full redaction, maximum three partially redacted logs per node per hour, 20 percent random emission up to limit',
    outside: 'crash report backend / Splunk-compatible collector path',
    auditSurface: 'CrashMonitor.swift와 redaction behavior가 crash path의 source-level review target이다.',
    caveat: 'stack/register/backtrace 같은 process-state-dependent data는 축소되지만 zero-risk가 아니며 production sample 확인은 별도다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:63-80', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:58-62'],
    sourceLinks: [
      { label: 'CrashMonitor.swift', url: 'https://github.com/apple/security-pcc/tree/main/darwinOSBits/splunkloggingd/Monitoring/CrashMonitor.swift' },
    ],
  },
  {
    id: 'panic-reports',
    category: 'Panic reporting',
    inside: 'panic report on reboot / splunkloggingd',
    boundaryControl: 'fatal nature limits frequency; no additional PCC rate limit is described',
    outside: 'Splunk panic report backend',
    auditSurface: 'Management 문서가 panic report 경계를 crash report와 분리해 명시한다.',
    caveat: 'Apple은 panic report가 iOS/macOS와 같은 contents이고 PCC에서 추가 redaction이 없다고 설명하므로, 이 row는 별도 high-caution egress로 읽는다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:81-85'],
    sourceLinks: [
      { label: 'PanicMonitor.swift', url: 'https://github.com/apple/security-pcc/tree/main/darwinOSBits/splunkloggingd/Monitoring/PanicMonitor.swift' },
    ],
  },
  {
    id: 'remote-diagnostics',
    category: 'Remote diagnostics',
    inside: 'CloudRemoteDiagnostics / cloudremotediagd',
    boundaryControl: 'specific interfaces, no helper processes, paired BMC only, external-interface PCAP only, one stackshot per hour, stackshot side-channel rate limit',
    outside: 'paired BMC / in-chassis diagnostics path',
    auditSurface: 'cloudremotediagctl exposes top, ping, tcpdump, spindump, ensemble/Denali/CloudBoard/CloudMetrics health commands in public source.',
    caveat: 'operator approval flow, command audit trail, effective side-channel bandwidth는 production evidence가 더 필요하다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:87-102', 'apple/wiki/sources/apple-private-cloud-compute/softwarelayering.md:149-154'],
    sourceLinks: [
      { label: 'CloudRemoteDiagnostics', url: 'https://github.com/apple/security-pcc/tree/main/CloudRemoteDiagnostics/' },
      { label: 'SpindumpHandler.swift', url: 'https://github.com/apple/security-pcc/tree/main/CloudRemoteDiagnostics/CloudRemoteDiagnosticsCore/SpindumpHandler.swift' },
    ],
  },
  {
    id: 'service-health',
    category: 'Service health monitoring',
    inside: 'systemservicemonitord / monitored service XPC state',
    boundaryControl: 'presented/ready/failed service state, RemoteXPC endpoint to BMC, entitlement-gated management client and monitored-service identifiers',
    outside: 'BMC service-health query path inside chassis',
    auditSurface: 'Management 문서는 service health가 introspection이 아니라 service state reporting임을 분리한다.',
    caveat: 'health state schema와 operator-facing dashboard/alert retention은 공개 문서만으로 확인되지 않는다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:104-108'],
  },
  {
    id: 'security-events',
    category: 'Security events',
    inside: 'securitymonitorlited / EndpointSecurity metadata and system metadata sources',
    boundaryControl: 'selected event types, metadata focus, PCCFrontend-enforced exportable event set, PrivateCloudSupport cryptex transparency',
    outside: 'remote event-collection service for aggregate Apple security analysis',
    auditSurface: 'SecurityMonitorLite/EventHorizon public source gives event-generator surface; docs identify exportable event classes.',
    caveat: 'event-loss telemetry, exact event schema, detection rule contents, backend aggregation and retention remain independent review backlog.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:110-126'],
    sourceLinks: [
      { label: 'securitymonitorlited/EventHorizon', url: 'https://github.com/apple/security-pcc/tree/main/EventHorizon/securitymonitorlited/' },
      { label: 'PCCFrontend.swift', url: 'https://github.com/apple/security-pcc/tree/main/EventHorizon/EventHorizon/Sources/EventHorizon/Frontends/PCCFrontend.swift' },
    ],
  },
  {
    id: 'firewall-metrics',
    category: 'Firewall and network-policy health',
    inside: 'denaliSE firewall agent / SEP-managed client certificate',
    boundaryControl: 'minimal data-center service policy, mTLS Denali control plane, layer 2/3/4 stateful enforcement, health/enforcement metrics',
    outside: 'Denali control plane and data-center operator metrics surface',
    auditSurface: 'Software Layering와 Management 문서가 DenaliSE를 node egress/ingress policy와 health metric 표면으로 연결한다.',
    caveat: 'firewall health metrics의 exact fields, Denali control-plane policy diff, operator access path는 공개 자료만으로 닫히지 않는다.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:132-138', 'apple/wiki/sources/apple-private-cloud-compute/softwarelayering.md:149-154'],
  },
  {
    id: 'research-vre',
    category: 'VRE diagnostic replay',
    inside: 'VRE-configured PCC node',
    boundaryControl: 'darwin-init secure-config/preferences for local log, crash, panic, security-event, and metric forwarding',
    outside: 'local Splunk HEC / OTLP collector in research setup',
    auditSurface: 'VRE interaction guide provides concrete collector configuration for logs, crash reports, panic reports, security events, and metrics.',
    caveat: 'VRE output is a research replay surface, not a production telemetry sample; security-event destination override is not respected under customer secure policy.',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/vreinteraction.md:140-249', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:166-177'],
    sourceLinks: [
      { label: 'srd_tools / VRE tooling', url: 'https://github.com/apple/security-pcc/tree/main/srd_tools' },
    ],
  },
];

export const appleLoggingThreats = [
  {
    risk: 'Observability data accidentally includes user data',
    control: 'centralized exit points, allowlists, redaction, source-inspectable policy data, VRE diagnostic logging analysis',
    remainingQuestion: 'policy diff, forwarded sample payload, exact production schemas, backend access control and retention',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/attacks.md:52-62', 'apple/wiki/sources/apple-private-cloud-compute/management.md:22-26'],
  },
  {
    risk: 'Format-string allowlist misses runtime interpolation leakage',
    control: 'Mach-O sender + format-string allowlist, argument-type review, per-log-line filtering in splunkloggingd',
    remainingQuestion: 'runtime sample audits and object-description side effects across new os_log calls',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:51-57', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:54-62'],
  },
  {
    risk: 'Panic reports carry broader OS report contents',
    control: 'panic frequency is naturally limited by fatal reboot path, but Apple describes no additional PCC redaction or rate limit',
    remainingQuestion: 'panic payload sample, collection backend retention, incident workflow, and privacy review of fields',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:79-85'],
  },
  {
    risk: 'Diagnostics become side channel',
    control: 'specific diagnostic functions, BMC-paired interface, external-interface PCAP limit, one stackshot per hour',
    remainingQuestion: 'effective side-channel bandwidth, operator authorization, audit trail, and command history retention',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/management.md:87-99'],
  },
  {
    risk: 'Source/VRE overclaim',
    control: 'label VRE/source as analysis aids and keep production equivalence separate from diagnostic replay',
    remainingQuestion: 'production equivalence, reproducible-build gap, and customer-policy differences for security-event forwarding',
    refs: ['apple/wiki/sources/apple-private-cloud-compute/vreinteraction.md:180-198', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:166-177'],
  },
];
