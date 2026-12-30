# Agents

This is a public wiki. See [README.md](README.md) for the folders and site build.

## Before adding a note

- Search `concepts/` by title, `aliases` and tags. Extend an existing note rather than add a near duplicate.
- Check the claim in a textbook, original paper or official documentation. Do not add anything you could not check. Textbook PDFs are in the local `references/` folder when it exists. Never commit or publish them.
- Keep out personal information, employer material, links to private files, and assignment or exam answers.

## Note format

Start from [Concept](templates/Concept.md), or [Theorem](templates/Theorem.md) for a result that holds under conditions.

- One concept per file in `concepts/`, named in singular Title Case. The first heading matches the file name.
- `aliases`: plurals, abbreviations and other names.
- `tags`: reuse existing ones, such as `linear-algebra`, `mathematics/sets`, `statistics-probability`, `machine-learning`, `database` or `language`. Add a new tag only when none fits.
- `status`: `draft`. Only the owner changes it to `refined`.
- Leave out `date created` and `date modified`. Obsidian fills them in.
- Open with a one or two sentence definition, then the formula, properties and a short example where they help.
- Use LaTeX for mathematics, `$...$` inline and `$$` blocks, and Obsidian callouts such as `> [!NOTE]`.
- Link the first mention of other concepts with relative Markdown links, such as `[Square Matrix](Square%20Matrix.md)`. No wiki links.
- Write in your own words. Cite with footnotes at the end of the note, as `[^1]: Book Title, 4th ed., Ch. X.Y, p. N`. Take the title and edition from `references/references.bib` when it exists, and leave out the edition when it has none. Add the first author's surname when several books share a title, as in `Data Structures (Quiwa)`. Leave out a References heading, because the site and GitHub label footnotes themselves. Use a link for papers and documentation.
- Put images in `attachments/`, only when they are original or licensed for reuse, with the source named.

## Finish

1. Add the note to the right page in `maps/`, in learning order: `- [Name](../concepts/Name.md): short phrase`.
2. Link to it from related notes where it helps.
3. Run `scripts/vault check`. For larger changes, also run `scripts/vault site`.
4. Open a pull request with `scripts/vault pr "title" "details"`. Keep it to one topic and one to three notes. Use commits such as `docs: add gradient clipping`, and list the sources in the description.

Do not push to `master`, run `scripts/vault save` or merge. Do not use a `maint/` branch, because those merge by themselves.
