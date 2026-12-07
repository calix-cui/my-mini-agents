import ChatOpenAI from "./ChatOpenAI.js"
import MCPClient from "./MCPClient.js"
import { logTitle } from "./utils.js"


export default class Agent {
  private mcpClients: MCPClient[]
  private llm: ChatOpenAI | null = null
  private model: string
  private systemPrompt: string
  private context: string

  constructor(model: string, mcpClients: MCPClient[], systemPrompt: string = '', context: string = '') {
    this.mcpClients = mcpClients
    this.model = model
    this.systemPrompt = systemPrompt
    this.context = context
  }

  public async init() {
    logTitle('AGENT - INIT LLM AND TOOLS')

    // 先发现所有 tools
    for (const mcpClient of this.mcpClients) {
      await mcpClient.init()
    }
    // const tools = (await Promise.all(this.mcpClients.map(client => client.getTools()))).flat()
    const tools = this.mcpClients.flatMap(client => client.getTools())

    // 然后初始化 LLM
    this.llm = new ChatOpenAI(this.model, this.systemPrompt, tools, this.context)
  }

  public async close() {
    logTitle('AGENT - CLOSE LLM AND TOOLS')

    // 关闭所有 MCPClient
    for (const mcpClient of this.mcpClients) {
      await mcpClient.close()
    }
  }

  public async invoke(prompt?: string) {
    if (!this.llm) {
      throw new Error('LLM is not initialized. Call init() first.')
    } 

    let response = await this.llm.chat(prompt)

    while (true) {
      // 处理工具调用
      if (response.toolCalls.size > 0) {
        for (const [index, toolCall] of response.toolCalls.entries()) {
          const mcp = this.mcpClients.find(mcpClient => mcpClient.getTools().some(tool => tool.name === toolCall.function.name))
          if (mcp) {
            logTitle(`TOOL USE ${toolCall.function.name}`)
            console.log(`Calling tool ${toolCall.function.name}, arguments: `, toolCall.function.arguments)

            const result = await mcp.callTool(toolCall.function.name, JSON.parse(toolCall.function.arguments))

            console.log(`Calling tool ${toolCall.function.name} result:`, result)
            this.llm.appendToolResult(toolCall.id, JSON.stringify(result))
          } else {
            this.llm.appendToolResult(toolCall.id, `Tool ${toolCall.function.name} not found.`)
          }
        }
        response = await this.llm.chat()
        continue
      }
      // 没有工具调用了
      await this.close()
      return response.content
    }
    
  }
}
