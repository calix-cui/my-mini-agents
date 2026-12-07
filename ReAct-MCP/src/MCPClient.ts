import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import 'dotenv/config'
import { Tool } from '@modelcontextprotocol/sdk/types'

const MODEL = 'claude-haiku-5-5'
// The model thinks adaptively unless told otherwise, and max_tokens caps
// thinking plus the reply, so leave room for both.
const MAX_TOKENS = 10000
const MAX_TOOL_TURNS = 10

export default class MCPClient {
  private mcp: Client
  private transport: StdioClientTransport | null = null
  private tools: Tool[] = []
  private command: string
  private args: string[]

  constructor(name: string, command: string, args: string[], version?: string) {
    // 'auto' probes server/discover, falling back to the 2025-11-25 handshake.
    // The SDK's default is 'legacy'.
    this.mcp = new Client({ name, version: version || '1.0.0' }, { versionNegotiation: { mode: 'auto' } })
    this.command = command
    this.args = args
  }

  // methods will go here
  public async close() {
    await this.mcp.close()
  }

  public async init() {
    await this.connectToServer()
  }

  public getTools(): Tool[] {
    return this.tools
  }

  public async callTool(name: string, params: Record<string, any>) {
    return await this.mcp.callTool({ name, arguments: params })
  }

  private async connectToServer() {
    try {
      this.transport = new StdioClientTransport({
        command: this.command,
        args: this.args,
      })
      await this.mcp.connect(this.transport)

      const toolsResult = await this.mcp.listTools()
      this.tools = toolsResult.tools.map((tool) => {
        return {
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema as any,
        }
      })
      
      console.log(
        'Connected to server with tools:',
        this.tools.map(({ name }) => name),
      )
    } catch (e) {
      console.log('Failed to connect to MCP server: ', e)
      throw e
    }
  }
}
