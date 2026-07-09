# MarineAtlas: Boat Repair Planner

Local HIN validation, outboard tool staging, and seaworthiness-oriented closeout.

![MarineAtlas workspace](screenshots/store-screenshot-1.png)

## Distinct Use Case

Separates hull identity from engine identity and follows a Yamaha F150 water-pump job through cooling and shifting checks.

## Version 1.5.0

- Local 12-character U.S. HIN structure validation with no registry request
- Yamaha F150 water-pump and impeller demonstration
- Gearcase support, shift linkage, fluid containment, cooling, leak, and shifting checks
- Coast Guard HIN and federal vessel-software repair sources

- Free, ad-free, account-free, analytics-free, and open source.
- Local repair checks, notes, saved equipment, and imported open-data packs.
- Original orientation diagrams; no copied manufacturer schematics.
- Evidence quality, limitations, safety gates, and primary-source links remain visible.

## Accuracy And Authority

This extension is a planning and orientation reference, not an official service manual, inspection, certification, or authorization. Exact engine service data, Coast Guard/state rules, environmental requirements, and seaworthiness responsibility control. Stop when the installed equipment differs and verify current official information before safety-critical work.

## Privacy

- Hosted policy: https://builtbydasilva.github.io/marine-atlas/privacy-policy.html
- Source policy: [docs/privacy-policy.md](docs/privacy-policy.md)
- Store listing and reviewer steps: [docs/store-listing.md](docs/store-listing.md)

GarageAtlas and DieselAtlas send a user-entered VIN only to NHTSA vPIC after Decode is pressed. MarineAtlas, AeroAtlas, and RailAtlas validate identifiers locally and request no host permission. This repository contains only the permissions and dataset for **MarineAtlas**.

## Install Locally

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select this repository folder.
4. Open the extension popup or full workspace.

## Chrome Web Store Package

The tagged GitHub release includes:

- `marine-atlas-chrome-extension-v1.5.0.zip`
- `marine-atlas-marketing-assets-v1.5.0.zip`
- `SHA256SUMS-v1.5.0.txt`

## Open Source

MIT licensed by JerseyPublishers. Website: [JerseyPublishers.com](https://JerseyPublishers.com). This standalone repository is generated from the public [Atlas suite source](https://github.com/BuiltByDasilva/wrenchatlas) so safety fixes can remain consistent across equipment domains.

Manifest description: Boat HIN validation, outboard tool staging, marine job cards, original diagrams, and Coast Guard-linked evidence.
