# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [semantic versioning](https://semver.org/).

## [Unreleased]

### Added

- Site section "The same loop, seen from other fields": policy, law, public safety, disaster response, cities, economics, privacy and society.

## [1.5.0] - 2026-12-13

### Changed

- The warehouse is framed as Dubai in miniature: the city-scale loop scaled down to one company, then scaled back out to the road and the city.
- The paper, README, wiki and site describe the warehouse work in general terms, without system details.
- The warehouse loop is described as running in both software and hardware, with scannable labels and sensors as the layer robots will join.

## 1.4.0 - 2026-12-13

### Added

- Chapter 3, Research Plan: The UAE, 2027. Why the UAE, a timeline to 2029, three planned papers, and rules for data and permissions.
- A "From Fiction to Reality" section: distributed storage in *Silicon Valley*, fog computing in practice, and Dubai's targets as a bridge from vision to routine.
- The beehive picture of the warehouse, grounded in stigmergy and swarm intelligence.
- Dubai-ing the System and "not a utopia" in the aim.
- New background sections: Edge and Fog Computing, and Learning from the Record (process mining and proactive agents such as Claude Duet).
- A fifth expected contribution: a proactive layer that predicts likely failures, with a human owner approving each response.
- Further reading on swarms, process mining and proactive agents.

### Changed

- Figure 1.1 is redrawn as a circular loop around one shared record, in the site's colours.
- RQ2 is sharper: one shared, consistent map for aerial and ground robots, tied to every recorded event, when GPS is degraded and places change.
- RQ3 keeps its question and adds how the system learns from its record to become proactive.
- The abstract, keywords and outline match. The PDF is now 32 pages.
- The site's trip video plays only on tap, with sound, on a loop.
- The PDF is renamed `Scout_Ahead_Closing_the_Implementation_Gap.pdf`. The old link redirects to it on the site.

## 1.3.0 - 2026-12-13

### Added

- Training at eyewa in Dubai, and a visit to its facility, in the story of how Dubai-ing the System started.
- The aim to publish the work as a research paper, on the site, in the README and in the wiki.

### Changed

- The trip video now loads as the section comes near, and plays muted on a loop. It still waits for a tap when a visitor asks to reduce motion.
- The FAQ explains that eyewa appears only in the origin story, with no internal data.

## 1.2.0 - 2026-12-13

### Added

- The Dubai trip in the Dubai-ing the System section: a short timeline and the trip video. The TikTok player loads only when a visitor taps play.
- Favicon in SVG, 32 px PNG and Apple touch icon.
- A menu for phones that opens and closes smoothly.
- Smooth motion on every interaction: sections fade in on scroll, accordions open and close with an eased height, the sticky header settles as you scroll, and buttons, cards and links respond on hover and press.
- The menu link for the section in view is underlined.

### Changed

- The header stays at the top while you scroll.
- All motion stops for visitors who ask their system to reduce motion.

## 1.1.0 - 2026-12-13

### Added

- New hero: the word *Dubai* written by hand, with Burj Khalifa as the letter i and the line flowing into Burj Al Arab, above a tilted plane carrying the task graph.
- Site sections for the implementation gap, Dubai-ing the System, the six-step loop, the two testbeds, research questions and further reading.
- UAE figures on the site, each linked to its source.
- Dark mode, and a layout that works from 320 px phones up.
- Self-hosted Inter and Great Vibes fonts in `docs/fonts/`, with their licences.
- Phone screenshots of the site in the README.

### Changed

- The site is hosted on Vercel from the `docs/` folder. The wiki explains the setup.
- The README banner and the social preview are now taken from the live page by `scripts/readme-media.mjs`.

### Removed

- `scripts/readme/banner.html`, replaced by the live page.

## 1.0.0 - 2026-12-13

### Added

- Research proposal for the Scout Ahead thesis: chapters 1 (Introduction) and 2 (Background and Literature Review), abstract, declaration and abbreviations.
- Clickable numbered citations, DOIs and links in the PDF.
- Section on shared records as graphs, and section on ethics and accountability.
- Appendix A (generative AI declaration) and Appendix B (further reading on how the UAE closed its implementation gap, and on the ethics of robotics).
- Project site in `docs/`, with social preview image and structured data.
- Wiki source in `docs/wiki/` and `scripts/publish-wiki.sh`.
- README images built from `scripts/readme-media.mjs`.
- Licences: MIT for code, CC BY 4.0 for the text.

### Changed

- The warehouse testbed now runs on people, AI agents and sensors. Drones and ground robots appear on the road and in the city.

[Unreleased]: https://github.com/CodeNKoffee/scout-ahead-thesis/compare/v1.5.0...HEAD
[1.5.0]: https://github.com/CodeNKoffee/scout-ahead-thesis/releases/tag/v1.5.0
