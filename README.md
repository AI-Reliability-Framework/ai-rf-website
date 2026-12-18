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

Live website: [Predictive AI Reliability Engineering](https://ai-reliability-framework.github.io/ai-rf-website/).

The repository is now maintained by the [AI-Reliability-Framework organization](https://github.com/AI-Reliability-Framework/ai-rf-website). Use the organization website URL above when sharing the site.

The site is static. On GitHub Pages, publish from the repository root of the default branch. It also works with Render Static Sites (publish path `.` and build command `echo ready`).

## Research status

This is a product and research **blueprint**, not an implemented predictive engine. All numerical dashboard metrics are **fictional illustrations**.

Original research scope: two SLMs, healthcare referral scenarios, Markov-chain reliability modeling, blind-spot mass, first-failing-step analysis, labeled evaluation, and corrective action replay.

Expansion proposals: model adapters, PyPI packaging, YAML bundle structure, LLM-powered Copilot and generation, workflow registry, CI/CD, optional MCP server and enterprise adoption.

Source: user-provided `AI Reliability Research.pdf` and subsequent planning discussion.

## Proposed MCP interface

The blueprint now includes a Phase 3 MCP server, eleven proposed tools, local stdio configuration, optional future remote transport, and security boundaries. MCP is a design proposal, not a working server in this static website.
