import type { Item } from "../types/item";

interface Props {
  items: Item[];
}

export default function ItemsList({ items }: Props) {
  if (!items.length) {
    return <p className="text-gray-500">No items yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="border p-2 rounded">
          <div className="text-sm text-gray-500">
            {item.type.toUpperCase()} ·{" "}
            {new Date(item.created_at).toLocaleString()}
          </div>
          <div className="mt-1 text-sm">
            {item.type === "note"
              ? item.content
              : item.source_url}
          </div>
        </li>
      ))}
    </ul>
  );
}
