import "dotenv/config"
import { OpenAIEmbeddings } from "@langchain/openai"
import { PGVectorStore, type DistanceStrategy } from "@langchain/community/vectorstores/pgvector"
import type { PoolConfig } from "pg"
import { loadDocument } from "./loader.js"

const embeddings = new OpenAIEmbeddings({
  apiKey: process.env.OPENAI_API_KEY,
  model: "text-embedding-3-large",
  configuration: {
    baseURL: "https://api.gptsapi.net/v1",
  },
})

const config = {
  postgresConnectionOptions: {
    host: "192.168.0.109",
    port: 5432,
    user: "postgres",
    password: "postgres",
    database: "miles-rag",
  } as PoolConfig,
  tableName: "milelangchainjs",
  columns: {
    vectorColumnName: "vector",
    contentColumnName: "content",
    metadataColumnName: "metadata",
  },
  distanceStrategy: "cosine" as DistanceStrategy,
  dimensions: 3072,
}

// 仅首次入库时调用
const ingest = async () => {
  const documents = await loadDocument()
  const vectorStore = await PGVectorStore.fromDocuments(documents, embeddings, config)
  await vectorStore.end()
  console.log(`ingest done: ${documents.length} documents`)
}

// 日常查询
const query = async () => {
  const vectorStore = await PGVectorStore.initialize(embeddings, config)
  const vector = await embeddings.embedQuery("孙敏")
  const res = await vectorStore.similaritySearchVectorWithScore(vector, 1)
  console.log("🚀 ～ query ～ res:", res)
  await vectorStore.end()
}

const mode = process.argv[2] ?? "query"

if (mode === "ingest") {
  await ingest()
} else if (mode === "query") {
  await query()
} else {
  console.error(`Unknown mode: ${mode}`)
  console.error("Usage: node dist/pgvector-store.js [ingest|query]")
  process.exit(1)
}