export const appleRequestFlowSteps = [
  { id: 'orchestration', title: 'Apple device decides to route', text: 'Apple Intelligence orchestration decides that a request needs PCC.', refs: ['apple/wiki/sources/apple-private-cloud-compute/requestflow.md:26-33'] },
  { id: 'tokens', title: 'Anonymous authorization', text: 'The device obtains unlinkable tokens for authorization.', refs: ['apple/wiki/sources/apple-private-cloud-compute/requestflow.md:63-76'] },
  { id: 'relay', title: 'Third-party relay', text: 'Requests reach PCC through a relay/OHTTP path that hides source IP from PCC infrastructure.', refs: ['apple/wiki/sources/apple-private-cloud-compute/requestflow.md:101-116'] },
  { id: 'attestation', title: 'Attestation validation', text: 'The device validates PCC node attestations and release transparency proofs.', refs: ['apple/wiki/sources/apple-private-cloud-compute/requesthandling.md:67-91'] },
  { id: 'encrypted-request', title: 'DEK wrapped to attested node', text: 'The request payload key is wrapped only to eligible attested nodes.', refs: ['apple/wiki/sources/apple-private-cloud-compute/requesthandling.md:32-42'] },
];

export const appleSecurityProperties = [
  { title: 'Stateless computation', body: 'User data is used for the request and should not remain available after response completion.', refs: ['apple/wiki/sources/apple-private-cloud-compute/corerequirements.md:24-30'] },
  { title: 'No privileged runtime access', body: 'General remote shell/debugging and broad observability tools are excluded or replaced.', refs: ['apple/wiki/sources/apple-private-cloud-compute/noprivilegedaccess.md:22-28'] },
  { title: 'Non-targetability', body: 'Target diffusion, anonymous tokens, relay use, and log key configuration raise the scale needed for targeted attacks.', refs: ['apple/wiki/sources/apple-private-cloud-compute/nontargetability.md:35-37', 'apple/wiki/sources/apple-private-cloud-compute/attacks.md:113-119'] },
  { title: 'Verifiable transparency', body: 'Public release measurements, binaries, VRE tooling, and transparency log proofs make releases inspectable.', refs: ['apple/wiki/sources/apple-private-cloud-compute/verifiabletransparency.md:28-34', 'apple/wiki/sources/apple-private-cloud-compute/releasetransparency.md:22-34'] },
];
