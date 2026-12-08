import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const TODO_PATTERN = /TODO\(user\)\s*:?\s*(.+)$/i;

function collectTsFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectTsFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".ts")) {
      files.push(fullPath);
    }
  }

  return files.sort((a, b) => a.localeCompare(b));
}

function scanTodos() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error("content/ directory not found.");
    process.exit(1);
  }

  const files = collectTsFiles(CONTENT_DIR);
  const findings = [];

  for (const filePath of files) {
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    const relativePath = path
      .relative(process.cwd(), filePath)
      .replace(/\\/g, "/");

    lines.forEach((line, index) => {
      const match = line.match(TODO_PATTERN);
      if (match && match[1]) {
        findings.push({
          file: relativePath,
          line: index + 1,
          text: match[1].trim(),
        });
      }
    });
  }

  if (findings.length === 0) {
    console.log("No open TODO(user) items found in content/.");
    return;
  }

  console.log(`Open TODO(user) items in content/ (${findings.length}):\n`);

  let currentFile = "";
  for (const item of findings) {
    if (item.file !== currentFile) {
      if (currentFile) console.log("");
      currentFile = item.file;
      console.log(`${currentFile}`);
    }
    console.log(`  L${item.line}: ${item.text}`);
  }
}

scanTodos();
