import { useState } from "react";
import { addUrl } from "../api/ingest";

type Props = {
  onAdded: () => void;
};

export default function AddUrlForm({ onAdded }: Props) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!url.trim()) return;

    try {
      setLoading(true);
      await addUrl(url);
      setUrl("");
      onAdded();
    } catch (err) {
      alert("Failed to add URL");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full border p-2 rounded"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add URL"}
      </button>
    </form>
  );
}
