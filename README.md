# claude-crew

A complete Claude Code setup in one plugin marketplace: my own skills and workflows, plus the third-party plugins I use every day.

## Quick start: hand it to Claude

Paste this into Claude Code and it sets everything up for you:

> Install the claude-crew plugin marketplace from https://github.com/memet3347/claude-crew. Run `claude plugin marketplace add memet3347/claude-crew`, then run `claude plugin install <name>@claude-crew` for every plugin listed in its README. Tell me which ones need extra setup (Docker for sharp-search, the agy CLI for antigravity-cli), then remind me to restart Claude Code.

**Türkçe:** Şu metni Claude Code'a yapıştırman yeterli:

> https://github.com/memet3347/claude-crew adresindeki claude-crew plugin marketplace'ini kur. Önce `claude plugin marketplace add memet3347/claude-crew` çalıştır, sonra README'deki her plugin için `claude plugin install <ad>@claude-crew` çalıştır. Hangilerinin ek kurulum istediğini söyle (sharp-search için Docker, antigravity-cli için agy CLI) ve sonunda Claude Code'u yeniden başlatmamı hatırlat.

## Install

```
/plugin marketplace add memet3347/claude-crew
```

Then install what you want, for example `/plugin install team-lead@claude-crew`. To update later: `/plugin marketplace update claude-crew`.

### Own plugins (in this repo)

| Plugin | What it gives you |
|---|---|
| **team-lead** | Turns Claude into a team lead: it gathers context with explorer agents, plans, splits the work by file ownership, runs implementers in parallel, and checks the result with *fresh* reviewer agents. Each piece goes to the cheapest model that can do it well (haiku / sonnet / opus). |
| **antigravity-cli** | A skill for the Antigravity CLI (`agy`): ask Gemini or GPT-OSS models for a second opinion, or generate images, without leaving Claude Code. |
| **tr-business-research** | A multi-agent workflow that finds business ideas in Turkey, researches the finalists, tries to disprove them, scores them, and writes a ranked Markdown report (in Turkish). |
| **sharp-search** | Adds the sharp-search MCP server (web `search` + `fetch` for pages that block plain fetchers). Runs in a read-only, capability-dropped Docker container pinned by digest. Needs Docker running. |

### Third-party plugins (installed from their authors' repos)

These entries point at the original GitHub repos, so you always get the author's latest version and license.

| Plugin | Author | License | What it does |
|---|---|---|---|
| **seo** | [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | MIT | Full SEO toolkit: audits, schema, Core Web Vitals, GEO, local, e-commerce, 30 sub-skills |
| **impeccable** | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | Frontend design: build, critique and polish UI |
| **watch-skill** | [oxbshw/watch-skill](https://github.com/oxbshw/watch-skill) | MIT | Lets Claude watch, index and answer questions about videos |

Install everything at once:

```
/plugin install team-lead@claude-crew
/plugin install antigravity-cli@claude-crew
/plugin install tr-business-research@claude-crew
/plugin install sharp-search@claude-crew
/plugin install seo@claude-crew
/plugin install impeccable@claude-crew
/plugin install watch-skill@claude-crew
```

## Usage

### team-lead
Say *"team mode"*, *"use an agent team for this"*, or in Turkish *"ekip modu"*, then give the task. It is meant for big, multi-file work: refactors, features that span many files, audits, research plus implementation. For a one-file fix it tells you so and works directly.

The loop: **Gather → Plan → Split → Dispatch → Collect → Verify**, repeated until the reviewers come back clean.

Works best together with `antigravity-cli`: for a hard technical decision, the lead asks two different vendors' models the same question and compares the answers.

### antigravity-cli
Needs the [Antigravity](https://antigravity.google) CLI installed so that `agy --version` works. Then ask something like *"ask Gemini via agy whether this schema design holds up"* or *"generate a logo with agy"*.

### tr-business-research
Ask Claude to run the `is-firsati-arastirma` workflow. All arguments are optional:

```json
{
  "konu": "Türkiye'de yapay zekâ ile başlatılabilecek B2B işler",
  "kisitlar": "2 kişilik yazılım ekibi, 50.000 TL sermaye",
  "haric": ["dropshipping", "kurs satışı"],
  "kategoriler": [{ "key": "saas", "ad": "B2B SaaS" }],
  "topN": 6,
  "cikti": "raporlar/firsatlar.md",
  "tarih": "2026-12-14"
}
```

Stages: discovery (one hunter per category) → deep research per finalist → an independent skeptic tries to disprove each claim → weighted scoring → report. It runs many web-searching agents, so expect a high token cost.

### sharp-search
Start Docker first. Good for pages that refuse simple HTTP fetchers; it cannot handle pages drawn entirely by JavaScript, logins, CAPTCHAs or PDFs. Searches go to public search engines, so do not put secrets in queries. Do not use it for bulk scraping. To update, review the new image and change the digest in `plugins/sharp-search/.mcp.json`.

## Recommended settings

What I run with, in `~/.claude/settings.json`:

```json
{
  "model": "opus",
  "effortLevel": "medium",
  "env": {
    "CLAUDE_CODE_SUBAGENT_MODEL": "sonnet"
  }
}
```

`CLAUDE_CODE_SUBAGENT_MODEL=sonnet` keeps subagents cheap by default; the team-lead skill picks `haiku` or `opus` per task when it is worth it.

## Other tools in my setup

These are not Claude Code plugins, so they are not in the marketplace:

- [Pixel Agents](https://marketplace.visualstudio.com/items?itemName=pablodelucca.pixel-agents) (VS Code): shows running Claude agents as pixel-art characters.
- [find-skills](https://github.com/vercel-labs/skills): finds and installs skills from the open skills ecosystem (`npx skills`).
- Anthropic's built-in skills (docx, xlsx, pptx, pdf, skill-creator…) come with Claude and need no install.

## Contributing

Issues and pull requests are welcome. Each own plugin lives in `plugins/<name>/` with a `.claude-plugin/plugin.json` manifest; skills go in `skills/<skill>/SKILL.md`, workflows in `workflows/`, MCP servers in `.mcp.json`.

---

## Türkçe

Kullandığım bütün Claude Code düzeni tek bir marketplace'te. Kurulum yukarıdaki komutlarla yapılır.

- **team-lead (ekip modu):** Claude'u bir ekip liderine çevirir. İşi parçalara böler, paralel ajanlara dağıtır ve sonucu yeni ajanlara kontrol ettirir. "ekip modu" demen yeterli.
- **antigravity-cli:** `agy` üzerinden Gemini ve GPT-OSS modellerine soru sorar, görsel üretir.
- **tr-business-research:** Türkiye odaklı iş fırsatı araştırması yapar ve sonunda puanlı bir rapor yazar.
- **sharp-search:** Bot korumalı sayfaları okuyan arama MCP'si (Docker gerekir).
- **seo, impeccable, watch-skill:** Başka geliştiricilerin plugin'leri. Kendi repolarından kurulurlar.

## License

MIT for the plugins in this repo. Third-party plugins keep their own licenses.
