# Flipbook Cypher Studio — Exported Project Bundle

Exported from **Flipbook Cypher Studio** in Google Flow.

## Included Files
- `flipbook_sprite_atlas_4x4.png` — Clean 1024×1024 RGBA 4×4 sprite atlas (`A1..D4`, 256×256 cell pitch)
- `flipbook_cypher_sheet.png` — Labeled 4×4 reference sheet with row headers and coordinate badges
- `sprite_manifest.json` — Machine-readable 4×4 grid crop coordinates and cell metadata
- `cypher_sequence.json` — Compiled frame timeline and TTS lip-sync script
- `zero_vision_blueprint.json` — Zero-vision geometry, CIELAB material zones, and Laplacian QA metrics
- `flipbook_project_bundle.json` — Complete portable project configuration JSON

## Active Cypher Sequence
```text
A1:500 A2:60 A3:90 A2:60 A1:260 B1:160 B2:240 B3:360 B2:180 C1:260 C2:260 C3:300 D2:140 D3:150 D4:140 D1:120 A1:380
```
- **Steps**: 17
- **Loop Duration**: 3.66s
- **Hot-Swapped / Edited Cells**: None (all 16 pure-code/base cells)

## TTS Voice Script
> Hello! Welcome to Flipbook Cypher Studio. Watch my mouth follow every word in sequence.

## 7-Stage Pure-Code Filter Config
```json
{
  "bgDeltaE": 14,
  "eyeBulgeStrength": 0.23,
  "jawTaperStrength": 0.045,
  "skinSmoothBlend": 0.86,
  "volumeRestoreStrength": 0.42,
  "specularStrength": 0.085,
  "sssWarmth": 0.18,
  "hatAoStrength": 0.26,
  "hairSharpenAmount": 0.7,
  "skinSatBoost": 1.15,
  "sCurveContrast": 0.16,
  "paddingRatio": 0.085
}
```

## Push Exported Bundle to GitHub Locally
Place the downloaded files into a folder (e.g. `flipbook-cypher-bundle/`) and run:
```bash
cd flipbook-cypher-bundle
git init
git branch -M main
git add .
git commit -m "Add Flipbook Cypher Studio exported sprite atlas and sequence bundle"
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
