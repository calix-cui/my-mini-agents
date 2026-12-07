export interface VectorStoreItem {
  embedding: number[]
  document: string
}

export default class VectorStore {
  private vectorStore: VectorStoreItem[] = []

  constructor() {
    this.vectorStore = []
  }

  async addItem(item: VectorStoreItem) {
    this.vectorStore.push(item)
  }

  async search(embedding: number[], topK: number = 5): Promise<string[]> {
    // Placeholder implementation - replace with actual vector search logic
    return this.vectorStore
      .sort((a, b) => {
        const distA = this.cosineSimilarity(embedding, a.embedding)
        const distB = this.cosineSimilarity(embedding, b.embedding)
        return distB - distA
      })
      .slice(0, topK)
      .map(item => item.document)
  }

  private cosineSimilarity(a: number[], b: number[]): number {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0)
    const magnitudeA = Math.hypot(...a)
    const magnitudeB = Math.hypot(...b)
    return dotProduct / (magnitudeA * magnitudeB)
  }
}
