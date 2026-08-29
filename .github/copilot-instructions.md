# STGYO Lightweight Star Technology

This repository is a fork of Star Technology being converted into a lightweight Minecraft 1.20.1 Forge 47.4.20 modpack.

## Project goal

Create a Superflat, structures-disabled GregTech progression pack inspired by Star Technology while retaining its important progression, Create integration, Stargates, dimensional travel, questbook, and useful QoL systems.

## Non-negotiable requirements

- Minecraft: 1.20.1
- Forge: 47.4.20 unless a compatibility issue requires a documented change
- Superflat world
- Structures disabled
- Ex Deorum is the early resource-generation system
- Create remains integrated
- GregTech CEu Modern StarT Fork remains the main technological progression
- Stargate Journey and dimensional-travel progression remain
- Keep the existing QoL mods unless explicitly listed for removal
- Keep Jet Boots
- Keep AE2 and AE2 addons
- Keep Colossal Chests
- Keep Tom's Simple Storage
- Keep Effortless Building
- Remove Simply Backpacks
- Add Sophisticated Core, Sophisticated Backpacks, and Sophisticated Storage
- Do not remove a mod merely because it is absent from the questbook. Check dependencies, KubeJS, recipes, tags, datapacks, dimensions, and retained progression first.
- Do not remove Stargate, dimension, GregTech, Create, AE2, or quest infrastructure because it appears unused by a simple text search.

## Mod removal rules

A mod is safe to remove only when all of these are satisfied:
1. It is not required by retained quests.
2. It is not referenced by KubeJS scripts or custom datapacks, or all references are migrated safely.
3. It is not required by a retained mod.
4. It is not required for Stargate/dimensional travel.
5. It is not an explicitly retained QoL/performance mod.
6. Removing it does not break recipes, tags, loot tables, worldgen, structures, dimensions, or scripts.

When uncertain, classify it as UNKNOWN rather than deleting it.

## Ex Deorum migration

The existing Star Technology questbook starts with Ex Nihilo: Sequentia. Port this progression to Ex Deorum instead of simply deleting the quests. Preserve the intended progression and rebalance recipes/tasks where necessary. Search all quest files, KubeJS scripts, tags, recipes, and configs for Ex Nihilo references before removing Ex Nihilo.

## Performance philosophy

Use complementary optimizations, not overlapping FPS/server mods. Prefer stable Forge 1.20.1 releases. Candidate performance mods must be checked for compatibility with Embeddium, ModernFix, FerriteCore, Create, GregTech, AE2, Stargates, KubeJS, and each other. Add invasive server/redstone optimizers only after the base pack works and test them individually. Never claim a mod is safe without testing or strong compatibility evidence.

Initial performance candidates:
- Embeddium
- ModernFix
- FerriteCore
- Entity Culling
- Radium Re-Reforged, test only
- ServerCore, test only
- AI Improvements, test only
- Alternate Current, test only

Do not add OptiFine, Canary alongside Radium, or random duplicate optimization mods.

## Workflow

1. Audit before deleting.
2. Produce KEEP / KEEP-DEPENDENCY / KEEP-QOL / KEEP-DIMENSION / REMOVE-CANDIDATE / UNKNOWN classifications.
3. Make small commits.
4. Preserve the original main branch.
5. Prefer scripts or generated reports for large audits instead of manually editing hundreds of files.
6. After changes, search for orphaned references to removed mod IDs.
7. Validate JSON/SNBT/KubeJS syntax where practical.
8. Document every uncertain decision.

## Important files

- `compile_data/manifest.json`
- `compile_data/modlist.html`
- `config/ftbquests/quests/`
- `kubejs/`
- `config/`
- `defaultconfigs/`

Do not rewrite or discard Star Technology custom progression without evidence.
