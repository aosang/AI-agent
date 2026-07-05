// 选择模型
import {ChatOllama } from '@langchain/ollama'
import { Annotation, InMemoryStore, StateGraph } from '@langchain/langgraph'
import { tool } from 'langchain'
import * as z from 'zod'

const StateAnnotation = Annotation.Root({
  url: Annotation<string>,
  times: Annotation<number>
})

// 定义全局状态
const store = new InMemoryStore()

const llm = new ChatOllama({
  model: 'qwen3:0.6b'
})

// 爬虫工具
const fetchTool = tool(
  async ({ url }) => {
  const res = await fetch(url)
  return await res.text()
}, {
  name: "fetch",
  description: '通过 url 获取内容',
  schema: z.object({
    url: z.string().describe('要获取内容的 url')
  })
})

// 模型节点
async function modelNode (state: typeof StateAnnotation.State) {
  const res = await llm.invoke(state.url)
  console.log("llm msg:", res.content)

  return {
    times: state.times
  }
}

// 要把这个工具形成一个节点，为了图能够调用
const fetchToolNode = async (state: typeof StateAnnotation.State) => {
  console.log('🚀 ~ fetchToolNode ~ state:', state)
  const websiteText = await fetchTool.invoke({ url: state.url })
  console.log('🚀 ~ fetchToolNode ~ websiteText:', websiteText)

  return {
    times: state.times - 1
  }
}

// 定义判断节点
const shouldContinue = (state: typeof StateAnnotation.State) => {
  console.log('🚀 ~ shouldContinue ~ state.times:', state.times)
  if (state.times > 0) {
    return "fetchTool"
  }
  return '__end__'
}


export const agent = new StateGraph(StateAnnotation)
.addNode("modelNode", modelNode)
.addNode('fetchTool', fetchToolNode)
// 节点定义完了，接下来连接节点执行组层逻辑
.addEdge('__start__', "modelNode")
.addConditionalEdges("modelNode", shouldContinue, ["fetchTool", "__end__"])
.addEdge("fetchTool", "__end__")
.compile({
  store
})