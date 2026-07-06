# Apple PCC Atlas

Source-backed Korean atlas for Apple Private Cloud Compute.

- Public site: https://bitboom.github.io/apple-pcc/
- Source corpus basis: `bitboom/pcc-ref@4baf997`
- Primary scope: Apple PCC request flow, device trust model, release transparency, logging/telemetry egress, VRE/source-code caveats.

## Local checks

```bash
npm run check:prose
npm run validate:evidence
npm test
npm run build
```

The public site renders source references as canonical Apple URLs, not local corpus paths.
