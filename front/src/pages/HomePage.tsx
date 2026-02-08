import { useEffect, useState } from "react";
import { fetchItems } from "../api/items";
import type { Item } from "../types/item";
import AddNoteForm from "../components/AddNoteForm";
import ItemsList from "../components/ItemsList";
import AddUrlForm from "../components/AddUrlForm";

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadItems() {
    setLoading(true);
    try {
      const data = await fetchItems();
      setItems(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">AI Knowledge Inbox</h1>

      <AddNoteForm onAdded={loadItems} />
      <AddUrlForm onAdded={loadItems} />

      <section>
        <h2 className="font-semibold mb-2">Saved Items</h2>
        {loading ? <p>Loading...</p> : <ItemsList items={items} />}
      </section>
    </div>
  );
}
