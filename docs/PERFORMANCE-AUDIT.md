# Performance Audit (Forge 1.20.1)

Branch: `copilot/superflat-lightweight`

## Baseline retained

| Mod | Target | Decision | Notes |
|---|---|---|---|
| Embeddium | Rendering | KEEP-PERFORMANCE | Primary renderer optimization; keep as baseline. |
| ModernFix | Loading/memory/runtime | KEEP-PERFORMANCE | Complementary with Embeddium/FerriteCore. |
| FerriteCore | Memory | KEEP-PERFORMANCE | Memory reduction with low overlap risk. |
| Entity Culling | Entity rendering | KEEP-PERFORMANCE | Client-side culling; low overlap risk. |
| Fastload | Loading | KEEP-PERFORMANCE | Existing lightweight startup optimization. |
| FastSuite | Recipe lookup/perf | KEEP-PERFORMANCE | Existing utility optimization. |
| FastWorkbench | Crafting tick/perf | KEEP-PERFORMANCE | Existing server-side optimization. |
| FastFurnace | Furnace logic/perf | KEEP-PERFORMANCE | Existing server-side optimization. |
| Packet Fixer | Networking stability | KEEP-PERFORMANCE | Retained packet/network stability helper. |

## Deferred test-only candidates

| Mod | Target | Decision | Risk / overlap |
|---|---|---|---|
| Radium Re-Reforged | Server tick/game logic | TEST-ONLY | Potential overlap with ServerCore. |
| ServerCore | Server tick/game logic | TEST-ONLY | Potential overlap with Radium; do not enable together. |
| AI Improvements | Entity AI | TEST-ONLY | Verify mob-farm and scripted behavior impact. |
| Alternate Current | Redstone | TEST-ONLY | Test in isolation against Create/redstone-heavy setups. |

## Excluded overlap choices

- Do not add OptiFine with Embeddium.
- Do not stack multiple redstone-overhaul mods.
- Do not enable Radium and ServerCore together in the same baseline build.

## Sources consulted

- https://www.curseforge.com/minecraft/modpacks/ctnh
- https://modrinth.com/modpack/forge-optimizations
- https://github.com/GregTechCEu/GregTech-Modern-Community-Pack
- https://www.modpackindex.com/modpack/119356/gregtech-mechanical-era
- https://www.curseforge.com/minecraft/modpacks/create-greg
