import VectorStore from "./VectorStore.js"

export default class EmbeddingRetrievers {
  private embeddingModel: string
  private vectorStore: VectorStore

  // Qwen/Qwen3-VL-Embedding-8B
  constructor(embeddingModel: string) {
    this.embeddingModel = embeddingModel
    this.vectorStore = new VectorStore()
  }

  async embedQuery(query: string): Promise<number[]> {
    return await this.embed(query)
  }

  async embedDocument(document: string): Promise<number[]> {
    const embedding = await this.embed(document)
    await this.vectorStore.addItem({ embedding, document })
    return embedding
  }

  async retrieve(query: string, topK: number = 5): Promise<string[]> {
    const queryEmbedding = await this.embedQuery(query)
    return await this.vectorStore.search(queryEmbedding, topK)
  }

  // 调用接口，传入需要向量化的文档，返回向量
  private async embed(document: string): Promise<number[]> {
    const response = await fetch(`${process.env.EMBEDDING_BASE_URL}/embeddings`, {
      method: 'POST', 
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.EMBEDDING_KEY}`,
      },
      body: JSON.stringify({
        model: this.embeddingModel,
        input: document,
      }),
    })

    const data = await response.json()
    console.log(data.data[0].embedding)
    return data.data[0].embedding
  }
}
