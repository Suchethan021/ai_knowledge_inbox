import { api } from "./client";
import type { Item } from "../types/item";

export async function fetchItems(): Promise<Item[]> {
  const res = await api.get<Item[]>("/items/");
  return res.data;
}
