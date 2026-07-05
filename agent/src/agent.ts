// 使用本地代码
import { ChatOllama } from '@langchain/ollama'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

async function invoke () {
  // 定义模型
  const llm = new ChatOllama({
    model: 'qwen3-vl:2b',
    temperature: 0
  })

  // 调用模型
   const img = readFileSync(join(import.meta.dirname, "./image.png"))
   const res = await llm.invoke([
    // 输入 图片
    {
      role: "human",
      content: [{
        type: 'image_url',
        image_url: {
          url: `data:image/png;base64,${img.toString('base64')}`
        }
      }, {
        type: "text",
        text: "给出图中结果。直接输出结果，数字结果"
      }]
    }
   ])

   console.log(res.content)
}

invoke()
