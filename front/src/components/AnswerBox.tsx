import type { SourceChunk } from "../types/query";
import { FiMessageCircle, FiFileText } from "react-icons/fi";

interface Props {
  answer: string;
  sources: SourceChunk[];
}

export default function AnswerBox({ answer, sources }: Props) {
  return (
    <div className="space-y-6">
      {/* Answer Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <FiMessageCircle className="w-4 h-4 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">AI Answer</h3>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{answer}</p>
        </div>
      </div>

      {/* Sources Section */}
      {sources.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <FiFileText className="w-4 h-4 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Sources</h3>
            <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
              {sources.length}
            </span>
          </div>

          <div className="space-y-3">
            {sources.map((source, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700">Source {idx + 1}</span>
                  <span className="text-xs text-slate-500">
                    {(source.score * 100).toFixed(1)}% match
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {source.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
