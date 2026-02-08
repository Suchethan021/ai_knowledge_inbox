import { useState } from "react";
import { addNote } from "../api/ingest";

interface Props {
  onAdded: () => void;
}

export default function AddNoteForm({ onAdded }: Props) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      await addNote(content);
      setContent("");
      onAdded();
    } catch (err) {
      alert("Failed to add note");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        className="w-full border rounded p-2"
        rows={3}
        placeholder="Write a note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-black text-white rounded"
      >
        {loading ? "Saving..." : "Add Note"}
      </button>
    </form>
  );
}
