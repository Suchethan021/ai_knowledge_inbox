import { useEffect, useState } from "react";
import { fetchItems } from "../api/items";
import type { Item } from "../types/item";
import type { SourceChunk } from "../types/query";
import AddNoteForm from "../components/AddNoteForm";
import ItemsList from "../components/ItemsList";
import AddUrlForm from "../components/AddUrlForm";
import AnswerBox from "../components/AnswerBox";
import QueryForm from "../components/QueryForm";
import { queryKnowledge } from "../api/query";

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<SourceChunk[]>([]);
  const [queryLoading, setQueryLoading] = useState(false);


  async function loadItems() {
    setLoading(true);
    try {
      const data = await fetchItems();
      setItems(data);
    } finally {
      setLoading(false);
    }
  }

  async function handleQuery(question: string) {
  try {
    setQueryLoading(true);
    const res = await queryKnowledge(question);
    setAnswer(res.answer);
    setSources(res.sources);
  } catch (err) {
    alert("Failed to run query");
  } finally {
    setQueryLoading(false);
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
      <QueryForm onSubmit={handleQuery} loading={queryLoading} />

      {answer && (
        <AnswerBox
          answer={answer}
          sources={sources}
        />
      )}

      <section>
        <h2 className="font-semibold mb-2">Saved Items</h2>
        {loading ? <p>Loading...</p> : <ItemsList items={items} />}
      </section>
    </div>
  );
}
