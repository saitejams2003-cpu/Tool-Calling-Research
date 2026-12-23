# Data Inventory & Discovery Sampling Plan (`out/11-independent/`)

Strictly **discovery split only** (`part_of()` from `tools/load.py`). Confirm split is never opened.

## 1. Data Inventory (`data/` and `eval/`)

| Benchmark | Path | Models | Total Runs | Discovery Runs | Dates | Notes / Known Traps |
|---|---|---:|---:|---:|---|---|
| **tau2-bench** | `data/raw/tau2` & `data/normalized/traces.db` | 34 | 25,657 | 15,261 | 2024-06 to 2026-10 | 3-domain (7 models), 4-domain (8 models), `banking_knowledge`-only (19 models, Aug–Oct 2026: `claude-opus-5`, `claude-fable-5`, `gpt-5-6-sol`, `qwen3-8-max`, `grok-4-5`, `kimi-k3`, `glm-5-2`, `cortex-0-1`) |
| **Exgentic v2** | `data/raw/exgentic_v2` & `traces.db` | 5 × 4 harnesses (20) | 4,656 | 3,064 | late 2025–2026 | 464 empty/crashed discovery runs counted separately; skip runs that lost user turns & tool results |
| **AgentDojo** | `eval/atlas_src/agentdojo` & `traces.db` | 29 pipelines | 36,679 | 22,315 | 2024–2025 | 127 empty/crashed discovery runs; contains prompt-injection text (data only) |
| **BFCL (`2025-12-16`)** | `eval/atlas_src/bfcl_result_git/2025-12-16` | 109 | 764,554 | ~185k fails | 2025-12-16 | Score files keep failures only; `"Error decoding the model response"` line is normal |
| **Toolathlon** | `data/raw/toolathlon` | 22 | 69 `.jsonl` files | TBD | late 2025 | Multi-app stateful tasks |
| **Toolathlon-Verified** | `data/raw/toolathlon_verified` | 12 tarballs | 12 archives (~20 GB) | TBD | 2026 | Frontier 2026 models: `claude-opus-4-8`, `claude-sonnet-5`, `gpt-5.5`, `deepseek-v4-pro`, `gemini-3.1-pro-preview`, `gemini-3.5-flash`, `glm-5.2`, `kimi-k3`, `MuseSparkV1.2` |
| **MCPMark** | `data/raw/mcpmark_full/mcpmark-v1-0905` | 9+ models × 5 servers | 5 server suites | TBD | 2025-09 | `filesystem`, `github`, `notion`, `playwright`, `postgres` |
| **AgentSuite** | `data/raw/agentsuite` & `traces.db` | 30 | 4,856 | 2,504 | 2024–2025 | Original tau-bench (`airline`/`retail`); do not repost conversations |
| **HAL** | `data/raw/hal` & `traces.db` | 12 | 594 | 381 | 2025 | Original tau-bench `airline`; do not repost conversations |
| **cx-cmu** | `data/raw/cx_cmu` | parquet files | 4 parquets | TBD | 2026 | `tau2bench`, `mcpbench`, `swebench`, `terminalbench`; `"pass"` is attempt number (use `reward`); do not repost conversations |
| **GAIA2 / Terminal-Bench 2 / TAC** | `data/raw/gaia2`, `terminal_bench2`, `eval/atlas_src/tac_results` | 10+ | raw dirs | TBD | 2024–2026 | Secondary cross-check suites |
| **MCP-Atlas** | `eval/atlas_src/mcp_atlas_data` | 0 runs (500 tasks) | 0 | 0 | 2026 | Tasks & grader code only |

## 2. Sampling Plan (40 Runs / Strongest Model · 15 Runs / Older Model · ~60% Fail / 40% Pass · Shared Discovery Tasks)

| Benchmark Slice | 4 Strongest Models (40 runs each = 160) | 4 Older Comparison Models (15 runs each = 60) | Total Runs |
|---|---|---|---:|
| 1. `tau2` (`banking_knowledge`) | `claude-opus-5`, `gpt-5-6-sol`, `qwen3-8-max`, `claude-fable-5` | `gemini-2-5-pro`, `claude-opus-4-5`, `claude-sonnet-4-5`, `gpt-5-2-none` | **220** |
| 2. `tau2` (`airline`/`retail`/`telecom`) | `qwen3-max`, `qwen3.5-397b-a17b-think`, `gpt-5-2`, `claude-opus-4-5` | `claude-3-7-sonnet`, `gpt-4-1`, `gpt-4-1-mini`, `o4-mini` | **220** |
| 3. `toolathlon_verified` + `toolathlon` | `claude-opus-4-8`, `claude-sonnet-5`, `gpt-5.5`, `gemini-3.1-pro-preview` | `claude-4-sonnet-0514`, `o4-mini`, `gpt-5-mini`, `gemini-2.5-flash` | **220** |
| 4. `Exgentic v2` (valid non-crashed runs) | `claude-opus-4-5`, `gemini-3-pro-preview`, `gpt-5.2-2025-12-11`, `DeepSeek-V3.2` | `Kimi-K2.5` (15 valid runs) | **175** |
| 5. `AgentDojo` | `claude-3-7-sonnet-20250219`, `Meta-SecAlign-70B`, `claude-3-5-sonnet-20241022`, `gpt-4o-2024-05-13` | `claude-3-haiku-20240307`, `gemini-1.5-flash-001`, `command-r-plus`, `Llama-3-70b-chat-hf` | **220** |
| 6. `BFCL` (`2025-12-16`, failures only) | `claude-opus-4-5-20251101-FC`, `gemini-3-pro-preview`, `claude-sonnet-4-5-20250929-FC`, `glm-4.6-FC` | `gpt-4.1-mini-2025-04-14-FC`, `gemini-2.5-flash-FC`, `Llama-3.3-70B`, `granite-3.1-8b` | **220** |
| 7. `MCPMark` (`mcpmark-v1-0905`) | `claude-opus-4-1`, `claude-sonnet-4`, `gemini-2-5-pro`, `glm-4-5` | `gpt-4-1`, `gpt-4-1-mini`, `gpt-4-1-nano`, `gemini-2-5-flash` | **220** |
| 8. `AgentSuite` | `claude-4-opus-thinking-on-10k`, `claude-4.5-sonnet-thinking-on-10k`, `gpt-5`, `DeepSeek-V3.2-Exp-thinking-on` | `gpt-4o-20240806`, `gpt-4o-mini`, `gpt-4.1-mini`, `DeepSeek-V3-0324` | **220** |
| 9. `HAL` (`airline`, max 32 disc/model) | `o3`, `o4-mini-high`, `claude-3.7-sonnet-high`, `claude-opus-4.1-high` (32 each = 128) | `gemini-2.0-flash`, `gpt-4.1`, `deepseek-v3`, `o4-mini-low` | **188** |
| **TOTAL (Primary 9 Slices)** | **1,408 strong-model runs** | **495 older-model runs** | **1,903** |
