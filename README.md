# claude-crew

A small, practical plugin marketplace for [Claude Code](https://claude.com/claude-code).

| Plugin | What it gives you |
|---|---|
| **team-lead** | A skill that turns Claude into a team lead: it gathers context with explorer agents, plans, splits the work by file ownership, runs implementers in parallel, and checks the result with *fresh* reviewer agents. Each piece goes to the cheapest model that can do it well (haiku / sonnet / opus). |
| **antigravity-cli** | A skill for the Antigravity CLI (`agy`): ask Gemini or GPT-OSS models for a second opinion, or generate images, without leaving Claude Code. |
| **tr-business-research** | A multi-agent workflow that finds business ideas in Turkey, researches the finalists, tries to disprove them, scores them, and writes a ranked Markdown report. Output is in Turkish. |

## Install

```
/plugin marketplace add memet3347/claude-crew
/plugin install team-lead@claude-crew
/plugin install antigravity-cli@claude-crew
/plugin install tr-business-research@claude-crew
```

Install only the ones you need. To update later: `/plugin marketplace update claude-crew`.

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

## Recommended third-party skills

These are not part of this repo. Install them from their authors:

- [claude-seo](https://github.com/AgriciDaniel/claude-seo): full SEO audit toolkit (MIT)
- [impeccable](https://github.com/pbakaus/impeccable): frontend design and UI polish skill (Apache 2.0)
- [watch-skill](https://github.com/oxbshw/watch-skill): lets Claude watch and index videos

## Contributing

Issues and pull requests are welcome. Each plugin lives in `plugins/<name>/` with a `.claude-plugin/plugin.json` manifest; skills go in `skills/<skill>/SKILL.md`, workflows in `workflows/`.

---

## Türkçe

Claude Code için pratik bir eklenti kütüphanesi. Kurulum yukarıdaki komutlarla yapılır.

- **team-lead (ekip modu):** Claude'u bir ekip liderine çevirir. İşi parçalara böler, paralel ajanlara dağıtır ve sonucu yeni ajanlara kontrol ettirir. "ekip modu" demen yeterli.
- **antigravity-cli:** `agy` üzerinden Gemini ve GPT-OSS modellerine soru sorar, görsel üretir.
- **tr-business-research:** Türkiye odaklı iş fırsatı araştırması yapar ve sonunda puanlı bir rapor yazar.

## License

MIT
