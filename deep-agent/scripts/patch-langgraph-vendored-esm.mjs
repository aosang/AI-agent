import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const pnpmDir = path.join(projectRoot, "node_modules", ".pnpm")

if (!fs.existsSync(pnpmDir)) {
  process.exit(0)
}

const marker = `${path.sep}@langchain${path.sep}langgraph-sdk${path.sep}dist${path.sep}node_modules${path.sep}.pnpm${path.sep}`

for (const entry of fs.readdirSync(pnpmDir)) {
  const sdkRoot = path.join(
    pnpmDir,
    entry,
    "node_modules",
    "@langchain",
    "langgraph-sdk",
    "dist",
    "node_modules",
    ".pnpm"
  )

  if (!fs.existsSync(sdkRoot)) continue

  for (const vendored of fs.readdirSync(sdkRoot)) {
    const packageDir = path.join(sdkRoot, vendored, "node_modules")
    if (!fs.existsSync(packageDir)) continue

    for (const name of fs.readdirSync(packageDir)) {
      const dir = path.join(packageDir, name)
      if (!fs.statSync(dir).isDirectory()) continue

      const pkgPath = path.join(dir, "package.json")
      if (fs.existsSync(pkgPath)) continue

      const hasEsmEntry =
        fs.existsSync(path.join(dir, "index.js")) ||
        fs.existsSync(path.join(dir, "dist", "index.js"))

      if (!hasEsmEntry) continue

      fs.writeFileSync(pkgPath, JSON.stringify({ type: "module", name }, null, 2))
      console.log(`patched ${path.relative(projectRoot, pkgPath)}`)
    }
  }
}
