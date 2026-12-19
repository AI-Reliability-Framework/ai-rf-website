# Predictive AI Reliability Engineering — Visual Blueprint

A responsive static website introducing the AI Reliability Framework research proposal. The page explains the approach, offers an interactive illustrative report, summarizes the research and roadmap, and keeps architecture, integrations, configuration examples, CLI and MCP details in expandable sections.

Files: `index.html` (content), `styles.css` (responsive design), and `script.js` (demo reports and navigation). No build step or external dependencies.

## View locally

Open `index.html` in your browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Host

Live website: [Predictive AI Reliability Engineering](https://scientificsuperintelligencelabs.github.io/ai-rf-website/).

The repository is now maintained by the [ScientificSuperIntelligenceLabs organization](https://github.com/ScientificSuperIntelligenceLabs/ai-rf-website). Use the organization website URL above when sharing the site.

The site is static. On GitHub Pages, publish from the repository root of the default branch. It also works with Render Static Sites (publish path `.` and build command `echo ready`).

## Research status

This is a product and research **blueprint**, not an implemented predictive engine. All numerical dashboard metrics are **fictional illustrations**.

Original research scope: two SLMs, healthcare referral scenarios, Markov-chain reliability modeling, blind-spot mass, first-failing-step analysis, labeled evaluation, and corrective action replay.

Expansion proposals: model adapters, PyPI packaging, YAML bundle structure, LLM-powered Copilot and generation, workflow registry, CI/CD, future hosted MCP and enterprise adoption.

Source: user-provided `AI Reliability Research.pdf` and subsequent planning discussion.

## Proposed MCP interface

The V2 blueprint uses two independent proposed PyPI packages: `ai-reliability` and `ai-reliability-mcp`. Both are developed from day one and initially released together after validation and IP clearance. MCP calls the core SDK or REST API without duplicating its engine. Each proposed repository has its own version and release pipeline; neither distributes a Docker image.

The site retains thirteen proposed MCP tools, local stdio configuration, and research boundaries. Future hosted MCP exposes the server directly over HTTPS using Streamable HTTP and OAuth, with compatible Claude/ChatGPT connectors subject to platform approval. It calls the core Python package directly; a separate gateway is unnecessary and a core REST service is optional when deploying the engine separately. Hugging Face Models, Datasets, Spaces, and leaderboard integration remain in scope. All packages, commands, and hosted capabilities are design proposals rather than released software.

## Architecture and ecosystem additions

The website also reflects the master plan additions from the concept/architecture and ecosystem documents: the Central Orchestrator, deterministic validation, initial Mode A and future managed-service Modes B/C, deterministic and AI-assisted generation, local assistant/BYOLLM options, three registries, playground, developer/research tooling priorities, proposed repository expansion, and both supplied architecture diagrams. The existing six-phase roadmap remains the delivery sequence.
