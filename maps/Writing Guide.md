---
tags: [map]
---

# Writing Guide

Open the [Writing dashboard](Writing.base) for the journal and report lists. To see entries that mention whichever concept or map you're reading, drag the dashboard tab into a sidebar and select **Linked to current note**.

## Keep a Journal

Run **Open today's daily note** in the command palette. Daily notes creates one entry per day under `journal/YYYY/MM/`. Older notes anywhere under `journal/` also appear on the dashboard.

Under **Connections**, link to the concepts, maps, and reports that came up today. For example, after timing a search algorithm, link to [Algorithm](../concepts/Algorithm.md) and your report note. Obsidian will show the entry in the concept's backlinks and in the report's **Journal Entries** table.

## Write a Report

The **Reports** view also lists standalone `.tex` and `.pdf` files directly in `reports/`. Keep using your editor to build those. For a new report with a linked note and an Obsidian build command, follow these steps.

1. Open a relevant note and run **Writing → New LaTeX report**. Choose **Project report** or **Progress update**. Leave the link option on to record the starting note under **Working Notes**.
2. Work out the question and collect links in the new Markdown note. Change its `status` from `draft` to `review` or `final` as you go.
3. Edit `main.tex` in your LaTeX editor. Place figures in `assets/`. For citations, add entries to `references.bib`, use `\cite{key}`, and uncomment the two bibliography commands in `main.tex`.
4. Save, return to the report note, and run **Writing → Build report PDF**. Open the **PDF** link after the first successful build. The PDF contains the LaTeX document. Your Markdown working notes stay separate.

The desktop plugin uses `latexmk` and LuaLaTeX. It builds on demand in `.build/` and copies the result to `report.pdf` after success. Check `.build/main.log` if compilation fails. Only build LaTeX sources you trust.

## Customize the Templates

- Edit [Journal](../templates/Journal.md) or [Report](../templates/Report.md) for new notes. Keep the **Working Notes** heading for automatic links.
- Edit `templates/latex/main.tex` for shared formatting. Add a section-only `.tex` file in `templates/latex/outlines/` to offer another choice. Its filename supplies the label.
- Each report has its own copy of the source. Template changes apply to future reports.

## Keep Private Material Local

Git ignores `journal/` and `reports/`. Link from private notes to shared notes. A link in the other direction can expose a private filename in Git. Keep personal details out of the shared templates.

With Writing enabled on desktop, files pasted or dropped into a private Markdown editor go into an adjacent `assets/` folder. For other import methods or devices, put files there yourself. The vault's default `attachments/` folder is tracked.

Git does not back up these folders or protect them from other sync tools. Back them up separately.
