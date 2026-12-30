# Publishing

The vault builds into a static site with [Quartz](https://quartz.jzhao.xyz) 5. Notes stay as they are: Quartz reads the relative Markdown links, footnotes, LaTeX and Bases directly.

## What gets published

Everything in the repo except `.obsidian/`, `templates/`, `scripts/`, dot folders, files in `.gitignore` (`journal/`, `reports/`), `lychee.toml`, `README.md` and `AGENTS.md`. Change `ignorePatterns` in `quartz.config.yaml` to adjust.

The home page lists the maps. `build.sh` writes it to `index.md` during the build and removes it afterwards.

## Build locally

```shell
bash .publish/build.sh
```

Needs Node 22.22 or later and git. The site lands in `.publish/public`. Set `QUARTZ_VERSION` to build with another Quartz release.

## Cloudflare Pages

Create a Pages project from this repo with these build settings:

| Setting | Value |
| --- | --- |
| Production branch | `master` |
| Framework preset | None |
| Build command | `bash .publish/build.sh` |
| Build output directory | `.publish/public` |
| Environment variable | `NODE_VERSION` = `24` |

Under **Settings > Builds & deployments**, set preview deployments to **None** so pull requests don't use up the 500 builds a month on the free plan.

After the first deploy, add the custom domain under **Custom domains** and update `baseUrl` in `quartz.config.yaml` to match.
