// 模型初始化

import path from "node:path"
import { fileURLToPath } from "node:url"
import { ChatOllama } from "@langchain/ollama"
import {
  createDeepAgent,
  createHarnessProfile,
  registerHarnessProfile,
  FilesystemBackend,
} from "deepagents"

registerHarnessProfile(
  "qwen3:4b",
  createHarnessProfile({
    excludedTools: ["task", "grep", "edit_file", "write_file", "glob", "execute", "ls"],
    generalPurposeSubagent: { enabled: false },
  }),
)

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)

const llm = new ChatOllama({
  // 已本地安装；instruct 版拉取成功后可改为 qwen3:4b-instruct
  model: "qwen3:4b",
  temperature: 0,
  think: false,
  numCtx: 8192,
  numPredict: 512,
  keepAlive: "30m",
})

// 初始化智能体
const agent = createDeepAgent({
  name: 'miles-codex',
  model: llm,
  // virtualMode 将文件访问限制在 projectRoot 内，避免 agent 扫描 /var 等系统目录
  backend: new FilesystemBackend({
    rootDir: projectRoot,
    virtualMode: true,
  }),
  permissions: [
    { operations: ["read", "write"], paths: ["/**"] },
  ],
  // 技能目录（虚拟绝对路径，相对 projectRoot）
  skills: ['/.zhinengti/skills/tang-song-poetry-translate/'],
  // 系统级提示词
  systemPrompt: `使用 tang-song-poetry-translate 下的 SKILL.md, 直接输出文字效果`
})

async function invoke() {
  const result = await agent.invoke({
    messages: [{
      role: 'human',
      content: "请把下面这句诗转成白话和笑话：飞流直下三千尺，疑是银河落九天"
    }]
  })

  const last = result.messages.at(-1)
  console.log(last?.content ?? result)
  
}

invoke()
  