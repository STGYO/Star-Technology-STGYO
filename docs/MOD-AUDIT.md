# STGYO Superflat Lightweight - Mod Audit

Branch: `copilot/superflat-lightweight`

## Audit scope

- `compile_data/manifest.json`
- `compile_data/modlist.html`
- `config/ftbquests/quests/`
- `kubejs/`
- `config/` and `defaultconfigs/`

## Decision summary

- KEEP-CORE: 14
- KEEP-DEPENDENCY: 37
- KEEP-DIMENSION: 6
- KEEP-PERFORMANCE: 9
- KEEP-QOL: 25
- KEEP-QUEST: 4
- UNKNOWN: 96

## REPLACE decisions and evidence

| Decision | Evidence |
|---|---|
| REPLACE `exnihilosequentia` -> `ex-deorum` | Ex Nihilo IDs were embedded in early-game quests and KubeJS progression scripts (e.g. `config/ftbquests/quests/chapters/early_game.snbt`, `kubejs/server_scripts/additions/progression/early_game/sieving.js`), so migration was implemented before removal by replacing progression references with `exdeorum` IDs and recipe types. |
| REPLACE `simply-backpacks` -> Sophisticated stack | Backpack quest previously required `simplybackpacks:commonbackpack` in `config/ftbquests/quests/chapters/quality_of_life.snbt`; migrated to `sophisticatedbackpacks:backpack` and pack manifest now includes Sophisticated Core/Backpacks/Storage. |

## Full mod classification

| Mod | Slug | Classification | Rationale |
|---|---|---|---|
| Fastload (by StockiesLad) | `fastload` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| Clumps (by Jaredlll08) | `clumps` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Colorwheel (by djefrey) | `colorwheel` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Rechiseled: Create (by SuperMartijn642) | `rechiseled-create` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| KubeJS (by LatvianModder) | `kubejs` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| GraveStone Mod (by henkelmax) | `gravestone-mod` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Extreme sound muffler - (Neo)Forge (by LeoBeliik) | `extreme-sound-muffler` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Colossal Chests (by kroeser) | `colossal-chests` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Maxwell the placeable cat (by Flowyan) | `maxwell-the-placeable-cat` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Simply Light (by Flanks255) | `simply-light` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Embeddium (by FiniteReality) | `embeddium` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| Project Red - Transmission (by MrTJP) | `project-red-transmission` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| spark (by Iucko) | `spark` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FTB Essentials (Forge & Fabric) (by FTB) | `ftb-essentials` | KEEP-QUEST | Quest/team/chunk infrastructure retained. |
| AEInfinityBooster (by hexeptiondev) | `aeinfinitybooster` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Better P2P (by lacuda55) | `betterp2p` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Fantasy's Furniture (by ApexModder) | `fantasys-furniture` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Daily Dad (by Mrbysco) | `daily-dad` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| KubeJS Create (by LatvianModder) | `kubejs-create` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Thermal Cultivation (by TeamCoFH) | `thermal-cultivation` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Farmer's Delight (by vectorwing) | `farmers-delight` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Rechiseled (by SuperMartijn642) | `rechiseled` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Recipes Library (by GeheimagentNr1) | `recipes-library` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Almost Unified (by AlmostReliable) | `almostunified` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Applied Energistics 2 (by thetechnici4n) | `applied-energistics-2` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Load My F***ing Tags (by Blodhgarm) | `lmft` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FancyMenu (by Keksuccino) | `fancymenu` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FastSuite (by Shadows_of_Fire) | `fastsuite` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| XyCraft (by Soaryn) | `xycraft` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Create Style Tom's Simple Storage (by wedge1453) | `toms-simple-storage-revamped` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Carry On (by Tschipp) | `carry-on` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Squat Grow (Shift / Twerk to grow plants) (by Gaz_) | `squat-grow` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Xtones Reworked (by lays24mc) | `xtones-reworked` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Chloride (Previously Embeddium++/Sodium++) (by SrRapero720) | `chloride` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Fusion (Connected Textures) (by SuperMartijn642) | `fusion-connected-textures` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Create (by simibubi) | `create` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Create: Copycats+ (by Lysine) | `copycats` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Oculus (by Asek3) | `oculus` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Cucumber Library (by BlakeBr0) | `cucumber` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Cloth Config API (Fabric/Forge/NeoForge) (by shedaniel) | `cloth-config` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Create: Vintage (by Blue_PHS) | `create-vintage-unofficial-port` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Kotlin for Forge (by thedarkcolour) | `kotlin-for-forge` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Thermal Systeams (by ChiefArug) | `systeams` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Better Fps - Render Distance[Forge] (by someaddon) | `better-fps-render-distance` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Placebo (by Shadows_of_Fire) | `placebo` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Just Enough Items (JEI) (by mezz) | `jei` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Functional Storage (by Buuz135) | `functional-storage` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Sky GUIs (by MelanX) | `sky-guis` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| AE2 Network Analyser (by GlodBlock) | `ae2-network-analyser` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Packet Fixer (by TonimatasDEV) | `packet-fixer` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| CraftPresence (by CDAGaming_) | `craftpresence` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Create Low-Heated (by zeh_maria) | `create-low-heated` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Star Technology - Core (by trulyno) | `star-technology-core` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Item Collectors (by SuperMartijn642) | `item-collectors` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Re-Dimension Stages (by CPearl) | `re-dimension-stages` | KEEP-DIMENSION | Dimension/Stargate or world progression support retained. |
| Titanium (by Buuz135) | `titanium` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Project Red - Integration (by MrTJP) | `project-red-integration` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FastWorkbench (by Shadows_of_Fire) | `fastworkbench` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| Black_dogs's Modding Library (BML) (by black_dog20) | `bml` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| AE2: Crafting Tree (by nimeng1299) | `ae2-crafting-tree` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Searchables (by Jaredlll08) | `searchables` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Quests Freeze Fix (by Txni) | `ftb-quests-freeze-fix` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| FTB Ultimine (NeoForge) (by FTB) | `ftb-ultimine-forge` | KEEP-QUEST | Quest/team/chunk infrastructure retained. |
| FTB Library (NeoForge) (by FTB) | `ftb-library-forge` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| EMI (by EmilyPloszaj) | `emi` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Yeetus Experimentus (by Sunekaer) | `yeetusexperimentus` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Botarium (by CodexAdrian) | `botarium` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| BSL Shaders (by capttatsu) | `bsl-shaders` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Create: Hypertubes (by Rokzin) | `hypertubes` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Komaru Cat (port) (by trulyno) | `komaru-cat-port` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Stellar View (by Povstalec) | `stellarview` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FTB Chunks (NeoForge) (by FTB) | `ftb-chunks-forge` | KEEP-QUEST | Quest/team/chunk infrastructure retained. |
| GeckoLib (by Gecko) | `geckolib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| FTB Quests (NeoForge) (by FTB) | `ftb-quests-forge` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Clear Void (by yezhiyi9670) | `clear-void` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| EnderTanks (by ShetiPhian) | `endertanks` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Rhino (by LatvianModder) | `rhino` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| CodeChicken Lib 1.8.+ (by covers1624) | `codechicken-lib-1-8` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| CB Multipart (by covers1624) | `cb-multipart` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Effortless Building (by Requioss) | `effortless-building` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Complementary Shaders - Reimagined (by EminGT) | `complementary-reimagined` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FastFurnace (by Shadows_of_Fire) | `fastfurnace` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| CoFH Core (by TeamCoFH) | `cofh-core` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Jade 🔍 (by Snownee) | `jade` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| GregTech Modern - StarT Fork (by trulyno) | `gregtech-modern-start-fork` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Stargate Journey (by Povstalec) | `sgjourney` | KEEP-DIMENSION | Dimension/Stargate or world progression support retained. |
| Project Red - Core (by MrTJP) | `project-red-core` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Athena (by terrariumearth) | `athena` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Trash Cans (by SuperMartijn642) | `trash-cans` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Inventory Essentials (by BlayTheNinth) | `inventory-essentials` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Expanded AE (by Kolja) | `expanded-ae` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Pipez (by henkelmax) | `pipez` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Gregtech CEu Modern Programmer Art (by llMorphRedll) | `gtceu-programmer-art` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| PolyLib (by Official_CreeperHost) | `polylib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Puzzles Lib (by Fuzs) | `puzzles-lib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Jet Boots (by black_dog20) | `jet-boots` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Tom's Simple Storage Mod (by tom54541) | `toms-storage` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Bad Mobs (by DarkhaxDev) | `bad-mobs` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Mystical Adaptations (by focamacho) | `mystical-adaptations` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| LootJS: KubeJS Addon (by Lytho) | `lootjs` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Zume (by Nolij) | `zume` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| EnderChests (by ShetiPhian) | `enderchests` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Bingus (by raqical) | `bingus` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| GregTech Revival 32x (by ILAORE) | `gregtech-revival-32x` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Sildur's Vibrant shaders (by Sildur) | `sildurs-vibrant-shaders` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Mystical Agriculture (by BlakeBr0) | `mystical-agriculture` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| SuperMartijn642's Core Lib (by SuperMartijn642) | `supermartijn642s-core-lib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Architectury API (by shedaniel) | `architectury-api` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| BucketLib (by thecech12) | `bucketlib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| LDLib (by KilaBash) | `ldlib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Immersive Optimization (by Conczin) | `immersive-optimization` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Emi Extra Workstations (by stellaastar) | `emi-extra-workstations` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| MEGA Cells (by ninety) | `mega-cells` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Fast Leaf Decay (by olafskiii) | `fast-leaf-decay` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| ME Requester (by Relentless) | `merequester` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Applied Energistics 2 Wireless Terminals (by Mari_023) | `applied-energistics-2-wireless-terminals` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Crash Assistant (by KostromDan) | `crash-assistant` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Flux Networks (by sonar_sonic) | `flux-networks` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Pretty Pipez (by pyrox645) | `pretty-pipez` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| BisectHosting Server Integration Menu [FORGE] (by BisectHosting) | `bisecthosting-server-integration-menu-forge` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| ExpandedGT (by Kolja) | `expandedgt` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| SuperMartijn642's Config Lib (by SuperMartijn642) | `supermartijn642s-config-lib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| KubeJS Thermal (by LatvianModder) | `kubejs-thermal` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| LibX (by noeppi_noeppi) | `libx` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| LaserIO Unofficial Extended Life (by rischiopoco) | `laserio-uel` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Inventory Sorter (by cpw) | `inventory-sorter` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Thermal Foundation (by TeamCoFH) | `thermal-foundation` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| No Telemetry (by kb1000) | `no-telemetry` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| CraftTweaker (by Jaredlll08) | `crafttweaker` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Melody (by Keksuccino) | `melody` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Modular Routers (by desht_08) | `modular-routers` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Chipped (by terrariumearth) | `chipped` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FramedBlocks (by XFactHD) | `framedblocks` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Balm (by BlayTheNinth) | `balm` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Item Filters (by LatvianModder) | `item-filters` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Konkrete (by Keksuccino) | `konkrete` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Configuration (by Toma) | `configuration` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Architect's Palette (by Jsburg) | `architects-palette` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Tom's Create Storage (by End_Rage) | `create-simple-storage` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| ShetiPhianCore (by ShetiPhian) | `shetiphiancore` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Thermal Expansion (by TeamCoFH) | `thermal-expansion` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Mystical Customization (by BlakeBr0) | `mystical-customization` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Project Red - Illumination (by MrTJP) | `project-red-illumination` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Thermal Extra (by Mrthomas20121) | `thermal-extra` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Create: New Age (by nullBlade) | `create-new-age` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FPS Reducer (by bre2el) | `fps-reducer` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| XyCraft: World (by Soaryn) | `xycraft-world` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Bliss Shaders (by Xonk___) | `bliss-shader` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Complementary Shaders - Unbound (by EminGT) | `complementary-unbound` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Skyblock Builder (by MelanX) | `skyblock-builder` | KEEP-DIMENSION | Dimension/Stargate or world progression support retained. |
| No Nether Portal (by CweLTH) | `nonetherportal` | KEEP-DIMENSION | Dimension/Stargate or world progression support retained. |
| Configured (by MrCrayfish) | `configured` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Glodium (by GlodBlock) | `glodium` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| GuideME (by shartte) | `guideme` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Resourceful Lib (by ThatGravyBoat) | `resourceful-lib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| UniLib (by CDAGaming_) | `unilib` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Cyclops Core (by kroeser) | `cyclops-core` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Bookshelf (by DarkhaxDev) | `bookshelf` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Chipped Express (by DevDyna) | `chipped-express` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Crafting Tweaks (by BlayTheNinth) | `crafting-tweaks` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Create: Diesel Generators (by George_VI) | `create-diesel-generators` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Controlling (by Jaredlll08) | `controlling` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| ModernFix (by embeddedt) | `modernfix` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| Cupboard (by someaddon) | `cupboard` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FTB XMod Compat (by FTB) | `ftb-xmod-compat` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Classic Bars (by tfarecnim) | `classic-bars` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FTB Teams (NeoForge) (by FTB) | `ftb-teams-forge` | KEEP-CORE | Required by retained GregTech/Create/AE2/StarT progression. |
| Patchouli (by Vazkii) | `patchouli` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Easy Anvils (by Fuzs) | `easy-anvils` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FerriteCore ((Neo)Forge) (by malte0811) | `ferritecore` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| Game Stages (by DarkhaxDev) | `game-stages` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Wooden Bucket (by thecech12) | `wooden-bucket` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Programmed Circuit Card (by yuuki1293) | `programmed-circuit-card` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| FTB Backups 2 (by FTB) | `ftb-backups-2` | KEEP-QUEST | Quest/team/chunk infrastructure retained. |
| Forgiving Void (by BlayTheNinth) | `forgiving-void` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| 'Dustrial Decor (by BlueDuck) | `dustrial-decor` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Create: Steam 'n' Rails (by IThundxr) | `create-steam-n-rails` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Mystical Agradditions (by BlakeBr0) | `mystical-agradditions` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| ExtendedAE (by GlodBlock) | `ex-pattern-provider` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Curios API (Forge/NeoForge) (by TheIllusiveC4) | `curios` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Travel Anchors (by CastCrafter) | `travel-anchors` | KEEP-DIMENSION | Dimension/Stargate or world progression support retained. |
| NovaCore (by NovaMachina) | `novacore` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Entity Culling Fabric/Forge (by tr7zw) | `entityculling` | KEEP-PERFORMANCE | Baseline non-overlapping performance mod retained. |
| Building Gadgets (by Direwolf20) | `building-gadgets` | KEEP-QOL | Explicitly retained QoL/build/storage convenience. |
| Observable (by tasgon) | `observable` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Default World Type [Forge] (by MelanX) | `defaultworldtype` | KEEP-DIMENSION | Dimension/Stargate or world progression support retained. |
| Chisel Chipped Integration (by zSemper) | `chisel-chipped-integration` | UNKNOWN | No direct removal evidence yet; deferred pending runtime dependency validation. |
| Ex Deorum (by kvnvelasco) | `ex-deorum` | KEEP-CORE | Required replacement/addition for requested migration. |
| Sophisticated Core (by P3pp3rF1y) | `sophisticated-core` | KEEP-DEPENDENCY | Library/dependency component required by retained mods. |
| Sophisticated Backpacks (by P3pp3rF1y) | `sophisticated-backpacks` | KEEP-CORE | Required replacement/addition for requested migration. |
| Sophisticated Storage (by P3pp3rF1y) | `sophisticated-storage` | KEEP-CORE | Required replacement/addition for requested migration. |
