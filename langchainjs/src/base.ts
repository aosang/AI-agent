// AI 引擎开发开始
import { ChatOllama } from "@langchain/ollama"

// 定义模型
const llm = new ChatOllama({
  model: "qwen3:0.6b"
  // 参数配置
})

// 调用模型，异步调用
　async function invoke() {
  const res = await llm.invoke('直接输出结果，不要任何其他内容，1+1=？')
  console.log(res.content)
}

invoke()