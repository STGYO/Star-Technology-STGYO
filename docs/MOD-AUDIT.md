# STGYO Superflat Lightweight - Mod Audit

Branch: `superflat-lightweight`
Minecraft: 1.20.1
Forge: 47.4.20

## Project goal

Create a lightweight Star Technology-derived GregTech pack built for a Superflat world with structures disabled, using Ex Deorum for the early resource-generation progression while retaining Create, GregTech, Stargates, dimensional travel, the StarT questbook, and the user's selected QoL systems.

## User-locked decisions

### Keep

- GregTech Modern - StarT Fork
- Create
- Star Technology - Core
- FTB Quests
- Applied Energistics 2
- Stargate Journey
- Dimensional travel and required dimension content
- Jet Boots
- AE2 addons
- Colossal Chests
- Tom's Simple Storage
- Effortless Building
- Existing QoL mods unless later shown to be unused and not wanted
- Existing useful performance mods after compatibility review

### Replace

- Simply Backpacks -> Sophisticated Backpacks
- Add Sophisticated Core
- Add Sophisticated Storage

### Remove from progression

- Ex Nihilo: Sequentia, after its quest/script references are migrated to Ex Deorum

## Initial explicit removal candidates

These are candidates only until quest, KubeJS, recipe, dependency, and configuration checks are complete:

- Simply Backpacks
- Ex Nihilo: Sequentia
- Fantasy's Furniture
- Daily Dad
- Komaru Cat, unless the user decides to retain the cosmetic companion
- Maxwell the placeable cat, unless retained as cosmetic content
- unrelated decorative/content mods with no retained progression role

No candidate should be deleted solely because it is absent from a quest.

## Core performance baseline

Use a conservative non-overlapping baseline first:

- Embeddium
- ModernFix
- FerriteCore
- Entity Culling
- Existing Fastload
- Existing FastSuite
- Existing FastWorkbench
- Existing FastFurnace
- Existing Packet Fixer

Potential server/gameplay optimizers are deliberately deferred until the baseline launches successfully:

- Radium Re-Reforged
- ServerCore
- AI Improvements
- Alternate Current

Only one deferred optimizer should be introduced per test build.

## Quest migration requirement

The original early-game quests reference Ex Nihilo: Sequentia items. These references must be migrated to Ex Deorum equivalents before Ex Nihilo: Sequentia is removed.

The migration must cover:

- FTB Quests tasks
- FTB Quests rewards
- KubeJS recipes
- KubeJS item/block references
- tags
- loot tables
- custom datapack content
- scripts that test Ex Nihilo item IDs

## Classification rules

### KEEP

A mod stays if it is part of the intended progression, required by a retained mod, explicitly requested by the user, required for Stargates/dimensional travel, or provides essential QoL/performance functionality.

### REMOVE

A mod is safe to remove only after confirming all of the following:

1. No retained quest requires it.
2. No retained KubeJS script references it.
3. No retained recipe, tag, loot table, or datapack requires it.
4. No retained mod depends on it.
5. It is not an explicitly requested QoL feature.
6. It is not required by Stargates/dimensional travel.

### OPTIONAL

Content that is not required for progression but is intentionally retained as QoL, cosmetic, building, storage, or convenience content.

## Build order

1. Audit current mod manifest.
2. Audit questbook references.
3. Audit KubeJS references.
4. Resolve dependencies.
5. Build clean mod whitelist.
6. Add Sophisticated Backpacks/Core/Storage.
7. Add Ex Deorum.
8. Migrate early-game Ex Nihilo quests and scripts.
9. Configure Superflat with structures disabled.
10. Preserve Stargates and dimensional progression.
11. Launch the minimal build.
12. Add performance baseline.
13. Test GregTech, Create, AE2, Stargates, quests, and dimensions.
14. Test deferred performance optimizers individually.

## Important rule

Do not delete large groups of mods until the dependency and script audit is complete. The repository's KubeJS and quest data are part of StarT's custom progression and must be treated as code dependencies, not optional configuration.
