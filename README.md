<p align="center">
  <a href="https://scout-ahead.hatemsoliman.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/readme/banner-dark.png">
      <img alt="Scout Ahead: a multi-robot framework for closing the implementation gap" src="docs/readme/banner-light.png" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://scout-ahead.hatemsoliman.dev">Project site</a> ·
  <a href="docs/Scout_Ahead_Closing_the_Implementation_Gap.pdf">Read the PDF</a> ·
  <a href="#build-it-yourself">Build it</a> ·
  <a href="https://github.com/CodeNKoffee/scout-ahead-thesis/wiki">Wiki</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

<p align="center">
  <a href="CHANGELOG.md"><img alt="Version 1.5.0" src="https://img.shields.io/badge/version-1.5.0-141414"></a>
  <img alt="Status: research proposal" src="https://img.shields.io/badge/status-research%20proposal-E8553C">
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-141414"></a>
  <a href="LICENSE-TEXT.md"><img alt="Text: CC BY 4.0" src="https://img.shields.io/badge/text-CC%20BY%204.0-141414"></a>
  <img alt="Built with LaTeX" src="https://img.shields.io/badge/built%20with-LaTeX-6B6B6B">
</p>

# Scout Ahead

**A multi-robot framework for closing the implementation gap, from warehouses to cities.**

A research proposal for a planned MSc thesis in robotics, by [Hatem Soliman](https://hatemsoliman.dev). It is not a submitted or examined thesis. We also aim to publish the work as a research paper.

## The trailer

Every system has rules. The hard part is applying them, every time. A speed limit, a customs procedure and a warehouse put-away rule all depend on someone noticing what happened, recording it, checking it and acting on it. When one step is skipped or has no owner, the rule exists on paper but not in practice. We call that distance the **implementation gap**.

Scout Ahead treats each rule as a loop and lets many kinds of agents run it from one shared record.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/loop-dark.png">
    <img alt="People, AI agents, sensors and robots share one task graph that runs the loop: rule, sense, record, check, respond, hold accountable" src="docs/readme/loop-light.png" width="100%">
  </picture>
</p>

<table>
<tr>
<td width="50%"><a href="docs/Scout_Ahead_Closing_the_Implementation_Gap.pdf"><img alt="Title page of the proposal" src="docs/readme/page-title.png"></a><br><b>The proposal.</b> 32 pages, with clickable citations.</td>
<td width="50%"><a href="docs/Scout_Ahead_Closing_the_Implementation_Gap.pdf"><img alt="The compliance loop figure in chapter 1" src="docs/readme/page-loop.png"></a><br><b>The compliance loop.</b> Every step has an owner and a time.</td>
</tr>
<tr>
<td width="50%"><a href="docs/Scout_Ahead_Closing_the_Implementation_Gap.pdf"><img alt="Section on shared records as graphs" src="docs/readme/page-graphs.png"></a><br><b>One shared record.</b> Tasks, people, places and assets as a graph.</td>
<td width="50%"><a href="docs/Scout_Ahead_Closing_the_Implementation_Gap.pdf"><img alt="Appendix B, further reading" src="docs/readme/page-reading.png"></a><br><b>Further reading.</b> How the UAE closed its gap, and robot ethics.</td>
</tr>
</table>

### The project site

The site opens on the word *Dubai*, written by hand. Burj Khalifa is the letter i, and the line flows on into the sail of Burj Al Arab. Below it, a tilted plane carries the shared task graph. It works on any phone, in light and dark mode, and every interaction is animated smoothly.

<table>
<tr>
<td width="50%"><a href="https://scout-ahead.hatemsoliman.dev"><img alt="The project site on a phone: the hand-written Dubai hero" src="docs/readme/site-phone.png"></a><br><b>The hero.</b> Rules that run themselves, from warehouse to city.</td>
<td width="50%"><a href="https://scout-ahead.hatemsoliman.dev/#dubai"><img alt="The Dubai-ing the System section on a phone" src="docs/readme/site-dubai.png"></a><br><b>Dubai-ing the System.</b> Where the idea started, with the trip video.</td>
</tr>
</table>

<details>
<summary>Contents</summary>

- [The idea](#the-idea)
- [The project site](#the-project-site)
- [Research questions](#research-questions)
- [Where it comes from](#where-it-comes-from)
- [Status](#status)
- [Further reading](#further-reading)
- [Build it yourself](#build-it-yourself)
- [Project structure](#project-structure)
- [Regenerating the media](#regenerating-the-media)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Licence and credits](#licence-and-credits)

</details>

## The idea

| Step | What happens |
|---|---|
| Rule | A written rule defines what should happen. |
| Sense | An agent observes what actually happened. |
| Record | The observation is logged with a time and an owner. |
| Check | The record is compared with the rule. |
| Respond | A difference triggers an action. |
| Hold accountable | An unanswered failure escalates to a named owner. |

The agents are different in each testbed:

- **Warehouse.** Dubai in miniature. People, AI agents and devices share one task graph, in software and hardware, and run the loop every day. Scannable labels and sensors write the same kind of record a robot will, so robots can join the same graph later.
- **Road.** Drones and ground robots join the same graph. A drone scouts ahead to survey a junction or a crash site, and a ground robot acts where it is needed.
- **City.** The loop scales to many agents, in simulation and digital twins first, then with real data.

## Research questions

1. How should a city-scale system divide tasks between many agents, from people and software to sensors and robots?
2. How can a team of aerial and ground robots build and keep one shared, consistent map, and tie every recorded event to a place on it, when GPS is degraded or absent and the environment keeps changing?
3. How can the system measure compliance and response automatically, so a rule's effect can be checked? And how can it learn from its own record to become proactive, raising likely failures before they happen, while a person stays in control?

## Where it comes from

It started with a trip. At the end of October 2026, the author flew to Dubai for the Founding MENA x Replit hackathon and built [Kalila](https://trykalila.com) there. The city stood out: rules applied themselves, every time. The author also trained at eyewa in Dubai and visited the facility, and saw how everything runs there, step by step. The trip video is on the [project site](https://scout-ahead.hatemsoliman.dev/#dubai).

Scout Ahead grows out of **Dubai-ing the System**, the author's self-started study of how Egypt could adopt the Dubai model, in which rules apply themselves and failures reach a named owner. The proposal takes the same loop from roads to warehouses to cities, and asks what robots add to it.

The UAE shows that the gap can close. Dubai's road deaths fell from 21.7 to 1.8 per 100,000 people between 2007 and 2024, and its government went fully paperless in 2021. The proposal cites each figure to its source.

## Status

| Chapter | Status |
|---|---|
| 1. Introduction | Written |
| 2. Background and Literature Review | Written |
| 3. Research Plan: The UAE, 2027 | Written |
| 4. Method | Planned |
| 5. Warehouse Testbed | Planned |
| 6. Road Testbed | Planned |
| 7. Conclusion and Future Work | Planned |

## Further reading

Appendix B of the PDF and the [wiki reading list](https://github.com/CodeNKoffee/scout-ahead-thesis/wiki/Reading-List) cover two topics. One is how the UAE closed its own implementation gap, through articles and reports. The other is the ethics of robotics, through textbooks and a free survey.

## Build it yourself

```bash
latexmk -pdf main.tex
```

You need a TeX distribution with `memoir` and `natbib`. On Overleaf, upload the folder and set `main.tex` as the main document. After a build, save `main.pdf` as `Scout_Ahead_Closing_the_Implementation_Gap.pdf` in the root and in `docs/`, so the site serves the latest version.

## Project structure

```text
scout-ahead-thesis/
├── main.tex                      # entry point
├── thesis-preamble.tex           # packages, link colours
├── Chapters/                     # abstract, chapters, appendices
├── private/                      # title, declaration and contents pages
├── bibliography/references.bib   # every cited source, with DOIs
├── docs/                         # the project site (Vercel) and PDF copy
│   ├── fonts/                    # Inter and Great Vibes, self-hosted
│   ├── readme/                   # README images
│   └── wiki/                     # wiki source, published by a script
├── scripts/                      # media and wiki scripts
└── .github/                      # issue and pull request templates
```

## Regenerating the media

```bash
node scripts/readme-media.mjs
```

This serves `docs/` locally and takes the banner and the social preview from the live page, in light and dark. It also rebuilds the phone shots, the loop diagrams and the PDF page stills. It needs Node, Python 3, Playwright, [Mermaid CLI](https://github.com/mermaid-js/mermaid-cli) and Poppler. The diagram source is in `scripts/readme/loop.mmd`.

## Roadmap

- [x] Chapters 1 and 2, with sources
- [x] Chapter 3: research plan for the UAE from 2027
- [ ] Research papers, one per research question
- [ ] Chapter 4: method and architecture of the task graph
- [ ] Chapter 5: warehouse testbed
- [ ] Chapter 6: road testbed in simulation and digital twins
- [ ] Chapter 7: conclusions and future work

## Contributing

Corrections, sources and readings are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), the [changelog](CHANGELOG.md) and the [security policy](SECURITY.md).

## Licence and credits

Code and site: [MIT](LICENSE). Written proposal: [CC BY 4.0](LICENSE-TEXT.md). Builds on the author's bachelor thesis, [HTN Planning](https://github.com/CodeNKoffee/HTN-Planning) (German University in Cairo, 2026). Fonts on the site and banner: [Inter](https://github.com/rsms/inter) and [Great Vibes](https://github.com/googlefonts/great-vibes), both under the SIL Open Font Licence (copies in `docs/fonts/`). The hero art is original line work.
