import type { SourceChunk } from "../types/query";

interface Props {
  answer: string;
  sources: SourceChunk[];
}

export default function AnswerBox({ answer, sources }: Props) {
  return (
    <div className="space-y-4">
      <div className="border rounded p-3 bg-gray-50">
        <h2 className="font-semibold mb-2">Answer</h2>
        <p className="whitespace-pre-wrap">{answer}</p>
      </div>

      {sources.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold">Sources</h3>

          {sources.map((s, idx) => (
            <div
              key={idx}
              className="text-sm border rounded p-2 bg-white"
            >
              <div className="text-gray-600 mb-1">
                Score: {s.score.toFixed(3)}
              </div>
              <div className="line-clamp-4">{s.text}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
