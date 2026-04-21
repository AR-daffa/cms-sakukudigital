#!/usr/bin/env bun
import fs from "fs";
import path from "path";
import ejs from "ejs";
import inquirer from "inquirer";
import * as changeCase from "change-case"; 

function renderTemplate(filePath, context) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const match = raw.match(/---\s*([\s\S]*?)---\s*([\s\S]*)/);

  if (!match) throw new Error(`Template ${filePath} missing frontmatter`);

  const frontmatter = match[1];
  const body = match[2];

  const toMatch = frontmatter.match(/to:\s*(.+)/);
  const toPath = ejs.render(toMatch[1].trim(), context);
  const rendered = ejs.render(body, context);

  return { toPath, rendered };
}

async function main() {
  const { name } = await inquirer.prompt([
    { type: "input", name: "name", message: "Nama module?" },
  ]);
  const Name = name.charAt(0).toUpperCase() + name.slice(1);

  const templatesDir = path.join(process.cwd(), "_templater", "templates");

  if (!fs.existsSync(templatesDir)) {
    console.error("❌ Folder templates tidak ditemukan:", templatesDir);
    process.exit(1);
  }

  const modulePath = path.join(process.cwd(), "src", "app", name);
  if (fs.existsSync(modulePath)) {
    console.log(`⚠️ Module "${name}" sudah ada, generate dibatalkan.`);
    return;
  }

  const files = fs.readdirSync(templatesDir).filter((f) => f.endsWith(".t"));

  for (const file of files) {
    const { toPath, rendered } = renderTemplate(
      path.join(templatesDir, file),
      {
        name,
        Name,
        h: { changeCase },
        changeCase,        
      }
    );

    fs.mkdirSync(path.dirname(toPath), { recursive: true });
    fs.writeFileSync(toPath, rendered);
    console.log(`📝 Created: ${toPath}`);
  }

  console.log(`✅ Module "${name}" berhasil dibuat!`);
}

main();
