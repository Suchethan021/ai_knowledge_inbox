export interface QueryRequest {
  question: string;
  top_k: number;
}

export interface SourceChunk {
  text: string;
  score: number;
}

export interface QueryResponse {
  answer: string;
  sources: SourceChunk[];
}
