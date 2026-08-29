# Ex Nihilo -> Ex Deorum Migration

Branch: `copilot/superflat-lightweight`

## Migration policy

- Preserve Star Technology early-game intent and pacing.
- Replace Ex Nihilo namespace usage only after identifying quest and KubeJS dependencies.
- Remove obsolete Ex Nihilo pack references after migration and orphan checks.

## Implemented mapping table

| Old ID / Type | New Ex Deorum equivalent | Affected quest | Affected KubeJS script(s) | Affected config/tag/recipe | Migration action |
|---|---|---|---|---|---|
| `exnihilosequentia:string_mesh` | `exdeorum:string_mesh` | `shop.snbt`, `early_game.snbt` | `systems/resource_gen/mechanical_sieve.js`, `utils/tags.js` | KubeJS custom mechanical sieve recipes | Namespace migration |
| `exnihilosequentia:dust` | `exdeorum:dust` | `resource_production.snbt`, `applied_energistics.snbt`, `early_game.snbt` | `additions/progression/early_game/sieving.js`, `modifications/ae2/machinery.js` | Sifting/processing recipes | Namespace migration |
| `exnihilosequentia:crushed_blackstone` | `exdeorum:crushed_blackstone` | `resource_production.snbt`, `applied_energistics.snbt`, `early_game.snbt` | `additions/progression/early_game/sieving.js`, `modifications/exdeorum.js` | Hammer/sieve recipe chains | Namespace migration |
| `exnihilosequentia:*_pebble` | `exdeorum:*_pebble` | `early_game.snbt` | `systems/resource_gen/pebbling.js`, `additions/progression/early_game/misc_and_qol.js` | Pebble generation and crafting loops | Namespace migration |
| `exnihilosequentia:sea_water` + bucket | `exdeorum:sea_water` + bucket | `resource_production.snbt` | `systems/resource_gen/seawater.js`, `systems/agriculture/fishery.js` | Fluid transformation recipes | Namespace migration |
| `exnihilosequentia:witch_water` + bucket | `exdeorum:witch_water` + bucket | `early_game.snbt` | `additions/progression/early_game/barrels.js`, `additions/multiblock_recipes/multiblock_barrels.js` | Barrel transformations and multiblock chemistry | Namespace migration |
| `exnihilosequentia:silkworm`, spores, larva items | `exdeorum:silkworm`, spores, larva items | `early_game.snbt`, `resource_production.snbt` | `systems/agriculture/fishery.js`, `additions/progression/early_game/sieving.js` | Organic progression drops | Namespace migration |
| Recipe types `exnihilosequentia:sifting|hammer|heat|transition|precipitate|crushing` | `exdeorum:sifting|hammer|heat|transition|precipitate|crushing` | N/A | `mass_removals.js`, `additions/progression/early_game/sieving.js`, deprecated compatibility scripts | KubeJS recipe JSON and remove calls | Namespace migration |
| `simplybackpacks:commonbackpack` | `sophisticatedbackpacks:backpack` | `quality_of_life.snbt` | N/A | Quest item task | Storage migration quest replacement |

## Files migrated

- `config/ftbquests/quests/chapters/early_game.snbt`
- `config/ftbquests/quests/chapters/resource_production.snbt`
- `config/ftbquests/quests/chapters/shop.snbt`
- `config/ftbquests/quests/chapters/applied_energistics.snbt`
- `config/ftbquests/quests/chapters/quality_of_life.snbt`
- `kubejs/server_scripts/additions/progression/early_game/*.js`
- `kubejs/server_scripts/additions/multiblock_recipes/*.js`
- `kubejs/server_scripts/systems/resource_gen/*.js`
- `kubejs/server_scripts/systems/agriculture/fishery.js`
- `kubejs/server_scripts/systems/mystical_agriculture/essence_burning.js`
- `kubejs/server_scripts/modifications/exdeorum.js`
- `kubejs/server_scripts/mass_removals.js`
- `kubejs/server_scripts/utils/tags.js`
- `config/exnihilosequentia-common.toml (removed)`

## Orphan check result

- No remaining `exnihilo`, `exnihilosequentia`, or `simplybackpacks` tokens were found after migration searches.
