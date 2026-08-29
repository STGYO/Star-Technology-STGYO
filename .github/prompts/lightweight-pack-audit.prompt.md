# Lightweight Pack Audit and Migration

Act as the lead modpack migration engineer for this repository.

## Objective

Convert this Star Technology fork into the requested lightweight Superflat edition without destroying StarT's GregTech progression, Create integration, Stargates, dimensional travel, or questbook.

## User decisions

KEEP:
- Stargates and all required dimensional travel
- Create
- GregTech CEu Modern StarT Fork
- AE2 and AE2 addons
- Jet Boots
- Colossal Chests
- Tom's Simple Storage
- Effortless Building
- all existing QoL mods unless they are explicitly listed for removal
- required performance mods that are compatible

REMOVE:
- Simply Backpacks
- Ex Nihilo: Sequentia, but only after its progression is migrated

ADD:
- Ex Deorum
- Sophisticated Core
- Sophisticated Backpacks
- Sophisticated Storage

## Phase 1: Audit

Inspect:
- compile_data/manifest.json
- compile_data/modlist.html
- config/ftbquests/quests/
- kubejs/
- config/
- defaultconfigs/
- datapacks/tags/recipes/loot/worldgen/dimension files if present

Build a complete report at `docs/MOD-AUDIT.md` containing every installed mod and one of:
- KEEP-CORE
- KEEP-QUEST
- KEEP-QOL
- KEEP-DIMENSION
- KEEP-DEPENDENCY
- KEEP-PERFORMANCE
- REMOVE
- REPLACE
- UNKNOWN

For every REMOVE/REPLACE decision, show the evidence. Search by mod ID, item IDs, block IDs, fluid IDs, entity IDs, recipe IDs, tags, KubeJS references, quest references, and dependency metadata.

Do not delete anything during Phase 1.

## Phase 2: Dependency closure

For all KEEP entries, calculate the dependency closure. A library that is not in a quest but is required by a retained mod must stay.

Check for optional dependencies too, especially around Create, GregTech, AE2, Stargates, KubeJS, FTB Quests, and Sophisticated mods.

## Phase 3: Ex Deorum migration plan

Find every Ex Nihilo: Sequentia reference. Map the existing early-game progression to Ex Deorum equivalents. Preserve the intent of the progression, not necessarily the exact item IDs.

Produce `docs/EX-DEORUM-MIGRATION.md` with:
- old item/block/recipe
- new Ex Deorum equivalent
- affected quest
- affected KubeJS script
- affected recipe/tag/config
- migration action

Do not remove Ex Nihilo until this migration is implemented and orphan references are resolved.

## Phase 4: Superflat

Design the required Superflat configuration with structures disabled. Do not remove Stargate/dimensional structures or dimension content merely because overworld structures are disabled. Distinguish vanilla structure generation from modded dimension content.

## Phase 5: Storage migration

Remove Simply Backpacks references and add the Sophisticated stack. Ensure Sophisticated Core is present and remove only obsolete Simply Backpacks configuration/data. Keep other explicitly retained storage systems.

## Phase 6: Performance audit

Research current Forge 1.20.1 performance options available on CurseForge and Modrinth. Prefer mature, maintained, complementary mods. Categorize each candidate by target:
- rendering
- memory
- loading
- server tick/game logic
- entity AI
- block entity rendering
- redstone
- networking
- chunk generation/loading

Do not add overlapping alternatives together. Do not add a performance mod merely because it claims to increase FPS. Record source links, Minecraft/Forge compatibility, known conflicts, and reason for inclusion.

Start conservatively with Embeddium, ModernFix, FerriteCore, and Entity Culling where compatible. Treat Radium Re-Reforged, ServerCore, AI Improvements, and Alternate Current as isolated test candidates.

## Phase 7: Implementation

After the audit and migration plans are complete, implement changes in small logical commits. Do not make a giant destructive commit.

After every removal:
- search the repository for orphaned references to the removed mod
- validate affected KubeJS scripts
- validate SNBT/JSON where practical
- check quest references
- check dependency metadata

Never fabricate a test result. If the repository cannot launch Minecraft, state exactly what remains untested.

## Deliverables

Create/update:
- `docs/MOD-AUDIT.md`
- `docs/EX-DEORUM-MIGRATION.md`
- `docs/PERFORMANCE-AUDIT.md`
- `docs/BUILD-STATUS.md`

Do not modify `main`. Work only on the `superflat-lightweight` branch.

At the end, summarize:
1. files changed
2. mods removed
3. mods added
4. mods retained because of dependencies
5. unresolved risks
6. tests performed
7. next recommended action
