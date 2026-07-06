---
version: alpha
name: Private AI Compute Atlas
description: Technical editorial atlas for source-backed private AI compute analysis.
colors:
  ink: "#17202A"
  muted: "#667085"
  canvas: "#F7F3EC"
  surface: "#FFFAF3"
  line: "#DED6C9"
  meta: "#0F766E"
  apple: "#2563EB"
  google: "#4F46E5"
  warning: "#EA580C"
typography:
  h1:
    fontFamily: system-ui
    fontSize: 3.5rem
    fontWeight: 750
    lineHeight: 0.96
    letterSpacing: "-0.055em"
  body:
    fontFamily: system-ui
    fontSize: 1rem
    lineHeight: 1.65
  mono:
    fontFamily: ui-monospace
    fontSize: 0.85rem
rounded:
  card: 18px
  panel: 24px
spacing:
  section: 48px
  card: 18px
components:
  evidence-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: 18px
---

## Overview

Private AI Compute Atlas should read like a technical field guide, not a launch page. The design language is editorial, evidence-first, and calm: source paths, trust boundaries, request flows, and caveats are part of the visual system.

## Colors

Use a warm document canvas with one vendor accent at a time. Meta pages use muted teal for trust-boundary and evidence accents. Keep caution/caveat language in orange, not red, unless a security failure is being reported.

## Typography

Use system sans for reading speed. Use monospace only for source paths, commit hashes, artifact IDs, and protocol labels. Avoid all-mono technical pages.

## Layout

Every major page should follow the same reader ladder: claim summary, diagram or flow, evidence-backed explanation, caveats, and source cards. Raw source links are evidence, not the primary UX.

## Components

Evidence cards must show role, tier, kind, date, canonical URL, repo path, and short source SHA. Diagrams need source-backed nodes and edges. Tables must avoid implying absence: use “Not documented in ingested sources” when the corpus does not support a claim.

## Do's and Don'ts

- Do keep claims close to source references.
- Do distinguish direct implementation evidence from context or precedent.
- Do make stale metadata visible as a caveat.
- Don’t write marketing copy.
- Don’t infer vendor behavior from missing documentation.
- Don’t publish local paths, private logs, or raw working directories.
