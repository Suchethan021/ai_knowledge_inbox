export type ItemType = "note" | "url";

export interface Item {
  id: number;
  type: ItemType;
  content: string;
  source_url: string | null;
  created_at: string;
}
