import OpenAI from 'openai'
import { Tool } from '@modelcontextprotocol/sdk/types'
import 'dotenv/config'
import { logTitle } from './utils.js'

// 定义模型返回的工具调用类型（注意甄别模型返回是否含有臆造的假参数）
interface ToolCall {
  // index: number
  id: string
  type: 'function'
  function: {
    name: string
    // json 格式的参数
    arguments: string
  }
}

export default class ChatOpenAI {
  private llm: OpenAI
  private model: string
  private messages: OpenAI.Chat.ChatCompletionMessageParam[] = []
  private tools: Tool[]

  constructor(model: string, systemPrompt: string = '', tools: Tool[] = [], context: string = '') {
    this.llm = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL,
    })
    this.model = model
    this.tools = tools
    if (systemPrompt) this.messages.push({ role: 'system', content: systemPrompt })
    if (context) this.messages.push({ role: 'user', content: context })
  }

  async chat(prompt?: string) {
    logTitle('CHAT')
    if (prompt) this.messages.push({ role: 'user', content: prompt })

    const tools = this.getToolsDefinition()

    const stream = await this.llm.chat.completions.create({
      model: this.model,
      messages: this.messages,
      stream: true,
      tools: tools,
    })

    // 流式传输
    let content = ''
    const toolCalls = new Map<number, ToolCall>()

    logTitle('STREAMING RESPONSE')
    // 读每次传出来的 chunk
    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta

      if (!delta) continue

      // 处理 content
      if (delta.content) {
        content += delta.content
        process.stdout.write(delta.content)
      }

      // 处理 tool_calls
      if (delta.tool_calls) {
        for (const toolCallChunk of delta.tool_calls) {
          const index = toolCallChunk.index

          // 第一次要创建一个toolCall
          if (!toolCalls.has(index)) {
            toolCalls.set(index, {
              id: '',
              type: 'function',
              function: {
                name: '',
                arguments: '',
              },
            })
          }

          const currentCall = toolCalls.get(index)!
          if (toolCallChunk.id) currentCall.id = toolCallChunk.id
          if (toolCallChunk.function?.name) currentCall.function.name += toolCallChunk.function.name
          if (toolCallChunk.function?.arguments) currentCall.function.arguments += toolCallChunk.function.arguments
        }
      }
    }

    // 将 Map 转为数组，并按照 index 排序
    const completedCalls = [...toolCalls.entries()].sort(([a], [b]) => a - b).map(([, call]) => call)

    this.messages.push({
      role: 'assistant',
      content: content,
      tool_calls: completedCalls,
    })

    return {
      content: content,
      toolCalls: toolCalls,
    }
  }

  public appendToolResult(toolCallId: string, toolOutput: string) {
    this.messages.push({
      role: 'tool',
      content: toolOutput,
      tool_call_id: toolCallId,
    })
  }

  // 将 MCP 的工具定义转换为 OpenAI 的工具定义
  private getToolsDefinition() {
    return this.tools.map((tool) => ({
      type: 'function' as const,
      function: {
        name: tool.name,
        description: tool.description,
        parameters: tool.inputSchema,
      },
    }))
  }
}
