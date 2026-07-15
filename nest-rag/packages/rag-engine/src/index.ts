import "dotenv/config"
import { ChatOpenAI } from "@langchain/openai"

const llm = new ChatOpenAI({
   
})

async function invoke () {
  const res = await llm.invoke([
    {
    role: "system",
    content: "Miles是程序员，Miles生日是1988年9月"
    }, 
    {
      role: "human",
      content: "Miles今年多少岁"
    }
  ])

  console.log(res.content)
}

invoke()