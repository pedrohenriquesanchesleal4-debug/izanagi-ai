import assert from "node:assert/strict";
import test from "node:test";

import { parseFrontmatter } from "./migrate.mjs";

test("parseFrontmatter aceita skills salvas com CRLF no Windows", () => {
  const source = [
    "---",
    "name: anti-ai-slop",
    'description: "Audita UI"',
    "triggers:",
    "  - revisar UI",
    "---",
    "# Conteúdo",
  ].join("\r\n");

  const parsed = parseFrontmatter(source);

  assert.equal(parsed.data.name, "anti-ai-slop");
  assert.equal(parsed.data.description, "Audita UI");
  assert.deepEqual(parsed.data.triggers, ["revisar UI"]);
  assert.equal(parsed.body, "# Conteúdo");
});

test("migrateAll leva scripts/ da skill byte a byte e apaga o que saiu da fonte", async () => {
  const { mkdtemp, mkdir, writeFile, readFile, rm, stat } = await import("node:fs/promises");
  const os = await import("node:os");
  const path = await import("node:path");
  const { migrateAll } = await import("./migrate.mjs");

  const root = await mkdtemp(path.join(os.tmpdir(), "izn-skill-scripts-"));
  try {
    const src = path.join(root, "skills");
    const dest = path.join(root, ".skills");
    const skill = path.join(src, "design");
    await mkdir(path.join(skill, "scripts", "lib"), { recursive: true });
    await writeFile(
      path.join(skill, "SKILL.md"),
      [
        "---",
        "name: design",
        'description: "Design de interface com fluxos de movimento."',
        "---",
        "# Design",
        "",
        "## Medir layout shift",
        "",
        "Copie `scripts/shifts.cjs` para a raiz do projeto e rode em Slow 4G.",
        "",
        "## Provar o conserto",
        "",
        "Grave antes e depois com a mesma throttling e compare os vídeos.",
      ].join("\n")
    );
    const script = Buffer.from("// tool\r\nconsole.log('ok');\n");
    await writeFile(path.join(skill, "scripts", "shifts.cjs"), script);
    await writeFile(path.join(skill, "scripts", "lib", "util.cjs"), "module.exports = 1;\n");
    // data/ que o script lê por ../data (padrão do ui-ux-pro-max/scripts/search.mjs)
    await mkdir(path.join(skill, "data"), { recursive: true });
    await writeFile(path.join(skill, "data", "motion.csv"), "nome,duracao\ndropdown,200\n");

    const first = await migrateAll({ srcRoot: src, destRoot: dest });
    assert.equal(first.failures.length, 0, JSON.stringify(first.failures));
    assert.equal(first.scriptsCopied, 2);
    assert.equal(first.dataCopied, 1);
    assert.equal(
      await readFile(path.join(dest, "design", "data", "motion.csv"), "utf8"),
      "nome,duracao\ndropdown,200\n"
    );
    assert.deepEqual(await readFile(path.join(dest, "design", "scripts", "shifts.cjs")), script);
    assert.equal(
      await readFile(path.join(dest, "design", "scripts", "lib", "util.cjs"), "utf8"),
      "module.exports = 1;\n"
    );

    // Remover da fonte remove do destino na próxima migração (sem lixo velho).
    await rm(path.join(skill, "scripts", "lib"), { recursive: true });
    const second = await migrateAll({ srcRoot: src, destRoot: dest });
    assert.equal(second.scriptsCopied, 1);
    await assert.rejects(stat(path.join(dest, "design", "scripts", "lib")));
    assert.equal(first.treeHash === second.treeHash, false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
