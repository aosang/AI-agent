import { CSVLoader } from '@langchain/community/document_loaders/fs/csv'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const loader = new CSVLoader(path.resolve(__dirname, "../rag-document/students.csv"))

export const loadDocument = async (): Promise<Awaited<ReturnType<typeof loader.load>>> => {
  const data = await loader.load()

  return data
}

loadDocument()