import { useState } from "react";

interface Props {
  onSubmit: (question: string) => Promise<void>;
  loading: boolean;
}

export default function QueryForm({ onSubmit, loading }: Props) {
  const [question, setQuestion] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!question.trim()) return;

    await onSubmit(question);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <textarea
        className="w-full border border-[#d1d5db] rounded-lg p-3 resize-none focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] bg-[#ffffff] text-[#1e293b] placeholder-[#9ca3af] transition-all"
        placeholder="Ask a question about your saved content..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        rows={4}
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
            Thinking...
          </span>
        ) : (
          "Ask Question"
        )}
      </button>
    </form>
  );
}
