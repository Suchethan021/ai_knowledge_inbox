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
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        className="w-full border rounded p-2"
        placeholder="Ask a question about your saved content..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        rows={3}
      />

      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-black text-white rounded disabled:opacity-50"
      >
        {loading ? "Thinking..." : "Ask"}
      </button>
    </form>
  );
}
