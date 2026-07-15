import "dotenv/config"
import { OpenAIEmbeddings } from '@langchain/openai'
import { splitText } from './textsplitter.js'

const embeddings = new OpenAIEmbeddings({
  apiKey: process.env.OPENAI_API_KEY,
  model: "text-embedding-3-large",
  configuration: {
    baseURL: "https://api.gptsapi.net/v1",
  }
})

// 离线工作流，向量嵌入
const invoke = async () => {
  const texts = await splitText()
  const res = await embeddings.embedDocuments(texts)

  return res
}

invoke()
