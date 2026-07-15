import "dotenv/config"
import { OpenAIEmbeddings } from "@langchain/openai"
import { MemoryVectorStore } from '@langchain/classic/vectorstores/memory'
import { loadDocument } from "./loader.js"

const embeddings = new OpenAIEmbeddings({
  apiKey: process.env.OPENAI_API_KEY,
  model: "text-embedding-3-large",
  configuration: {
    baseURL: "https://api.gptsapi.net/v1",
  }
})

const embeddingDocument = async () => {
  // CSV 每一行已经是一条完整 Document，直接全部入库
  const documents = await loadDocument()

  const vectorStore = await MemoryVectorStore.fromDocuments(
    documents,
    embeddings
  )

  return vectorStore
}

const invoke = async () => {
  const vectorStore = await embeddingDocument()
  const vector = await embeddings.embedQuery("孙敏")

  const res = await vectorStore.similaritySearchVectorWithScore(vector, 1)

  console.log("🚀 ～ invoke ～ res:", res)
}

invoke()
