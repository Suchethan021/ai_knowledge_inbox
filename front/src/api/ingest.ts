import { api } from "./client";
import type { Item } from "../types/item";

export async function addNote(content: string): Promise<Item> {
  const res = await api.post<Item>("/ingest/", {
    type: "note",
    content,
  });
  return res.data;
}
