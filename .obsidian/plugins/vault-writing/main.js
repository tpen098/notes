const { Modal, Notice, Plugin, Setting, moment } = require("obsidian");
const { execFile } = require("child_process");
const { promisify } = require("util");
const run = promisify(execFile);

function tex(text) {
  const symbols = { "\\": "\\textbackslash{}", "~": "\\textasciitilde{}", "^": "\\textasciicircum{}" };
  return text.replace(/[\\{}$%&#_~^]/g, char => symbols[char] || "\\" + char);
}

async function ensureFolder(vault, path) {
  if (!vault.getFolderByPath(path)) await vault.createFolder(path);
}

async function createReport(app, title, outline, source) {
  const { vault, fileManager, workspace } = app;
  const name = title.replace(/[^\p{L}\p{M}\p{N} _-]+/gu, " ").replace(/\s+/g, " ").trim();
  if (!/[\p{L}\p{N}]/u.test(name) || name.length > 100) throw new Error("Use a short title containing letters or numbers.");
  const dir = `reports/${name}`;
  const path = `${dir}/${name}.md`;
  if (await vault.adapter.exists(dir)) throw new Error(`${dir} already exists. Choose another title.`);

  const [note, layout, sections, references] = await Promise.all([
    "templates/Report.md", "templates/latex/main.tex", outline.path, "templates/latex/references.bib",
  ].map(path => vault.adapter.read(path)));
  const date = moment().format("YYYY-MM-DD");
  const fields = { TITLE: tex(title), KIND: tex(outline.basename), DATE: date, OUTLINE: sections.trim() };
  const latex = layout.replace(/%%(TITLE|KIND|DATE|OUTLINE)%%/g, (_, key) => fields[key]);
  let markdown = note.replace(/{{(title|date)}}/g, (_, key) => key === "title" ? title : date);
  if (source) {
    const link = fileManager.generateMarkdownLink(source, path);
    markdown = markdown.replace("## Working Notes", () => `## Working Notes\n\n- ${link}`);
  }

  await ensureFolder(vault, "reports");
  await vault.createFolder(dir);
  await vault.createFolder(`${dir}/assets`);
  await vault.create(`${dir}/main.tex`, latex);
  await vault.create(`${dir}/references.bib`, references);
  const report = await vault.create(path, markdown);
  await workspace.getLeaf("tab").openFile(report);
}

class ReportModal extends Modal {
  onOpen() {
    const { contentEl, app } = this;
    this.setTitle("New LaTeX report");
    const outlines = app.vault.getFolderByPath("templates/latex/outlines")?.children
      .filter(file => file.extension === "tex")
      .sort((a, b) => a.basename.localeCompare(b.basename));
    if (!outlines?.length) {
      contentEl.createEl("p", { text: "Add a .tex outline in templates/latex/outlines first." });
      return;
    }
    const source = app.workspace.getActiveFile();
    let include = source?.extension === "md";
    let selected = outlines[0];
    let input;
    const form = contentEl.createEl("form");
    new Setting(form).setName("Title").addText(text => {
      input = text.inputEl;
      input.required = true;
      input.maxLength = 100;
    });
    new Setting(form).setName("Outline").addDropdown(dropdown => {
      for (const file of outlines) dropdown.addOption(file.path, file.basename);
      dropdown.onChange(path => selected = outlines.find(file => file.path === path));
    });
    if (include) {
      new Setting(form).setName("Link to the current note").setDesc(source.path)
        .addToggle(toggle => toggle.setValue(true).onChange(value => include = value));
    }
    const submit = form.createEl("button", { text: "Create report", cls: "mod-cta", type: "submit" });
    form.onsubmit = async event => {
      event.preventDefault();
      if (submit.disabled) return;
      submit.disabled = true;
      try {
        await createReport(app, input.value.trim(), selected, include ? source : null);
        this.close();
      } catch (error) {
        new Notice(error.message);
        submit.disabled = false;
      }
    };
    input.focus();
  }
}

async function buildReport(vault, dir) {
  const adapter = vault.adapter;
  if (!await adapter.exists(`${dir}/main.tex`)) throw new Error("Missing main.tex in this report.");
  const progress = new Notice("Building report…", 0);
  try {
    await run("latexmk", [
      "-norc", "-lualatex", "-no-shell-escape", "-halt-on-error",
      "-interaction=nonstopmode", "-file-line-error", "-outdir=.build", "main.tex",
    ], {
      cwd: adapter.getFullPath(dir),
      env: process.platform === "darwin"
        ? { ...process.env, PATH: `/Library/TeX/texbin:${process.env.PATH}` }
        : process.env,
      timeout: 120000,
      maxBuffer: 4 * 1024 * 1024,
    });
    // Publish only after a successful build so errors leave the last PDF intact.
    const pdf = await adapter.readBinary(`${dir}/.build/main.pdf`);
    await adapter.writeBinary(`${dir}/report.pdf`, pdf);
    new Notice(`Built ${dir}/report.pdf`);
  } catch (error) {
    if (error.code === "ENOENT") throw new Error("Install latexmk and LuaLaTeX to build reports.");
    const detail = error.stdout?.split("\n").find(line => /main\.tex:\d+:|^!/.test(line));
    throw new Error(`Build failed. ${detail || "See " + dir + "/.build/main.log"}`);
  } finally {
    progress.hide();
  }
}

async function insertAttachments(app, files, editor, info) {
  const note = info.file;
  const dir = `${note.parent.path}/assets`;
  await ensureFolder(app.vault, dir);
  const links = [];
  for (const file of files) {
    const name = file.name.replace(/[\\/:*?"<>|#^[\]]/g, "-").replace(/^\.+/, "");
    if (!name) throw new Error("Missing attachment name.");
    let path = `${dir}/${name}`;
    for (let i = 2; await app.vault.adapter.exists(path); i++) path = `${dir}/${i}-${name}`;
    const attachment = await app.vault.createBinary(path, await file.arrayBuffer());
    const link = app.fileManager.generateMarkdownLink(attachment, note.path);
    links.push(file.type.startsWith("image/") && !link.startsWith("!") ? "!" + link : link);
  }
  if (info.file === note) editor.replaceSelection(links.join("\n"));
  else new Notice(`Attachments saved in ${dir}`);
}

module.exports = class Writing extends Plugin {
  onload() {
    this.app.workspace.onLayoutReady(() => {
      for (const dir of ["journal", "reports"]) {
        ensureFolder(this.app.vault, dir).catch(error => new Notice(error.message));
      }
    });
    this.addCommand({
      id: "new-report", name: "New LaTeX report",
      callback: () => new ReportModal(this.app).open(),
    });
    this.addCommand({
      id: "build-report", name: "Build report PDF",
      checkCallback: checking => {
        const dir = this.app.workspace.getActiveFile()?.parent?.path;
        if (!dir || !/^reports\/[^/]+$/.test(dir)) return false;
        if (!checking) {
          if (this.building) return new Notice("A report is already building.");
          this.building = true;
          buildReport(this.app.vault, dir)
            .catch(error => new Notice(error.message, 10000))
            .finally(() => this.building = false);
        }
        return true;
      },
    });

    // The vault normally puts pasted files in the tracked attachments folder.
    for (const event of ["editor-paste", "editor-drop"]) {
      this.registerEvent(this.app.workspace.on(event, (evt, editor, info) => {
        if (evt.defaultPrevented || !/^(journal|reports)\//.test(info.file?.path)) return;
        const files = Array.from((evt.clipboardData || evt.dataTransfer)?.files || []);
        if (!files.length) return;
        evt.preventDefault();
        insertAttachments(this.app, files, editor, info).catch(error => new Notice(error.message));
      }));
    }
  }
};
