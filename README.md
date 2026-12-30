# Notes

Concept notes on computer science, mathematics and machine learning, written in Obsidian and published at [notes.tpen.dev](https://notes.tpen.dev).

## Folders

| Folder | Contents |
| --- | --- |
| `concepts/` | One note per concept |
| `maps/` | Notes grouped by subject, and the Concepts dashboard |
| `attachments/` | Images used in the notes |
| `templates/` | Templates for new notes |
| `scripts/` | Code behind the commands below |
| `.obsidian/` | Obsidian settings and plugins |
| `.publish/` | Site build and its settings |
| `.github/workflows/` | Link check and upkeep |

Start with a map, such as [Mathematics](maps/Mathematics.md) or [Machine Learning](maps/Machine%20Learning.md).

## Commands

Run these from any folder. `notes setup` installs the command, and `scripts/vault` runs the same commands without installing it.

| Command | What it does |
| --- | --- |
| `notes status` | Shows changes |
| `notes save ["message"]` | Commits everything, then pulls and pushes. This updates the live site |
| `notes sync` | Pulls and pushes without committing |
| `notes pr "title" ["details"]` | Puts the changes on a branch and opens a pull request |
| `notes prs` | Lists open pull requests |
| `notes check` | Checks the remote, privacy, links and source names |
| `notes links` | Lists broken links between notes |
| `notes site` | Builds the site locally |
| `notes backup /Volumes/Drive` | Copies the vault to a drive and verifies it |
| `notes setup` | Installs the command and links the shared references |

## Build the site

Needs Git and Node 22.22 or later.

```shell
bash .publish/build.sh
```

The site lands in `.publish/public`. See [Publishing](.publish/README.md) for settings and hosting.

## Automation

- A push to `master` updates the live site.
- Links are checked every Monday and on pull requests that change notes.
- Formatting-only pull requests from `maint/` branches merge once the link check passes.

## Changes

- Follow the note format in [AGENTS.md](AGENTS.md).
- Use a branch and a pull request.
- Link notes with relative Markdown paths, so links work on GitHub and on the site.
- Keep private information and links to private notes out of this repository.
