import { api } from "./client";
import type { QueryResponse } from "../types/query";

export async function queryKnowledge(
  question: string,
  topK = 3
): Promise<QueryResponse> {
  const res = await api.post<QueryResponse>("/query/", {
    question,
    top_k: topK,
  });

  return res.data;
}
