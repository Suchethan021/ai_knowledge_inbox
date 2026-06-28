import { useState } from "react";
import { addNote } from "../api/ingest";
import { addUrl } from "../api/ingest";
import { FiFileText, FiGlobe } from "react-icons/fi";

export default function AddContentForm({ onAdded }: { onAdded: () => void }) {
  const [type, setType] = useState<"note" | "url">("note");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      if (type === "url") {
        await addUrl(content);
      } else {
        await addNote(content);
      }
      setContent("");
      onAdded();
    } catch {
      alert("Failed to add content");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-4 p-1 bg-[#f1f5f9] rounded-lg">
        <button
          type="button"
          onClick={() => setType("note")}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all ${
            type === "note"
              ? "bg-[#ffffff] text-[#3b82f6] shadow-sm"
              : "text-[#64748b] hover:text-[#1e293b]"
          }`}
        >
          <FiFileText className="w-4 h-4" />
          <span className="font-medium">Note</span>
        </button>
        <button
          type="button"
          onClick={() => setType("url")}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-all ${
            type === "url"
              ? "bg-[#ffffff] text-[#3b82f6] shadow-sm"
              : "text-[#64748b] hover:text-[#1e293b]"
          }`}
        >
          <FiGlobe className="w-4 h-4" />
          <span className="font-medium">URL</span>
        </button>
      </div>
      
      <textarea
        className="w-full border border-[#d1d5db] rounded-lg p-3 resize-none focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] bg-[#ffffff] text-[#1e293b] placeholder-[#9ca3af] transition-all"
        rows={4}
        placeholder={type === "url" ? "https://example.com" : "Write a note..."}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={loading}
      />
      
      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-3 bg-[#2563eb] text-[#ffffff] rounded-lg hover:bg-[#1d4ed8] disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-md hover:shadow-lg border-2 border-[#2563eb]"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            Adding...
          </span>
        ) : (
          `Add ${type === "url" ? "URL" : "Notes"}`
        )}
      </button>
    </form>
  );
}
