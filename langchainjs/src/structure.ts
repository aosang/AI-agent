// //  我现在有一个低代码，DSL （domain specific language 领域特定语言，类似于ast）

// import { ChatOllama } from "@langchain/ollama"

// const dsl = [
//   {
//     type: 'heading',
//     text: "你好"
//   },
//   {
//     type: "paragraph",
//     text: "合一"
//   }
// ]

// // 定义模型
// const llm = new ChatOllama({
//   model: "qwen3:0.6b"
//   // 参数配置
// })

// // 调用模型，异步调用
// 　async function invoke() {
//   const prompt = `我现在有一个低代码平台，数据结构是：${JSON.stringify(dsl)}, 接下来请根据我的主题写内容，并且输出完整对比我 dsl 的数据结构 json 输出，不要任何其他的内容。
//   主题：写一首关于编程的诗句，字数不少于200字。
//   `
//   const res = await llm.invoke(prompt)
//   console.log(res.content)
// }

// invoke()

import * as z from "zod"
import { ChatOllama } from "@langchain/ollama"

const llm = new ChatOllama({
  model: "qwen3:0.6b"
  // 参数配置
})

// 结构
const User = z.object({
  name: z.string().describe("用户的姓名"),
  age: z.string().describe("用户的年龄"),
  gender: z.string().describe("用户的性别")
})

 const model = llm.withStructuredOutput(User, {
  includeRaw: true,
})

// // 调用模型，异步调用
　async function invoke() {
  const res = await model.invoke(`我是王嗨皮，年龄是20岁，性别是男`)
  // console.log(JSON.stringify(res))

  const rawContent = res.raw.content as string
  const jsonMatch = rawContent.match(/\{[\s\S]*\}/)

  if(jsonMatch) {
    try {
      const jsonStr = jsonMatch[0]
      const parsed = JSON.parse(jsonStr)
      console.log("手动解析尝试：", parsed.arguments || parsed);
      
    }catch(e) {
      console.error('手动解析失败', e)
    }
  }
}


invoke()
