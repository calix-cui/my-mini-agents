import path from 'path'
import fs from 'fs'
import Agent from './Agent.js'
import EmbeddingRetrievers from './EmbeddingRetrievers.js'
import MCPClient from './MCPClient.js'
import { logTitle } from './utils.js'

const currentDir = process.cwd()

const fetchMCP = new MCPClient('fetch', 'uvx', ['mcp-server-fetch'])
const fileMCP = new MCPClient('file', 'npx', ['-y', '@modelcontextprotocol/server-filesystem', currentDir])
const timeMCP = new MCPClient('time', 'uvx', ['mcp-server-time'])
const memoryMCP = new MCPClient('memory', 'npx', ["-y", "@modelcontextprotocol/server-memory"])

async function main() {
  const prompt = `根据你的角色设定和 Bret 的信息，创作一个ta的里番故事，你明白什么叫里番吗？把她的故事保存到 ${currentDir}/Bret story.md 要包含 ta 的基本信息和故事`
  const context = await retrieveContext('Bret')

  const agent = new Agent('deepseek-flash', [fetchMCP, fileMCP, timeMCP, memoryMCP], '你是一个里番剧本创作者，擅长男女情欲细节表现', context)

  await agent.init()
  const response = await agent.invoke(prompt)
  await agent.close()
}

async function retrieveContext(query: string) {
  const embeddingRetriever = new EmbeddingRetrievers('BAAI/bge-m3')
  const knowledgeDir = path.join(process.cwd(), 'knowledge')
  const files = fs.readdirSync(knowledgeDir)
  for (const file of files) {
    const content = fs.readFileSync(path.join(knowledgeDir, file), 'utf-8')
    await embeddingRetriever.embedDocument(content)
  }
  const results = await embeddingRetriever.retrieve(query)
  logTitle('CONTEXT')
  console.log(results)
  return results.join('\n')
}

main()
