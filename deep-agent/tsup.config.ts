import {defineConfig} from 'tsup'


export default defineConfig({
  entry: ['src/**/*.ts'],
  format: ["esm"],
  target: "node20",
  platform: "node",
  outDir: "dist",
  clean: true,
  bundle: true,
  splitting: false,
  sourcemap: true,
  dts: true,
  // 不打包 node 依赖，避免 micromatch 等 CJS 包在 ESM bundle 里 dynamic require 报错
  external: [
    "deepagents",
    "langchain",
    "@langchain/ollama",
    "@langchain/langgraph",
    "@langchain/core",
  ],
})