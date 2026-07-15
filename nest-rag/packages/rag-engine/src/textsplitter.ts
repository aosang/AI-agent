// 文档切分
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'

import { loadDocument } from './loader.js'

const splitter = new RecursiveCharacterTextSplitter({
  // 固定三个字符
  chunkSize: 3,
  // 重叠个数
  chunkOverlap: 1
})

export const splitText = async () => {
  const doc = await loadDocument()

  const chunks = await splitter.splitText(doc[0]!.pageContent)

  return chunks
  
}

splitText()