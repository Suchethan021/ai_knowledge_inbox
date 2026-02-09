import type { Item } from "../types/item";
import { FiFileText, FiExternalLink } from "react-icons/fi";

interface Props {
  items: Item[];
}

export default function ItemsList({ items }: Props) {
  if (!items.length) {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <FiFileText className="w-6 h-6 text-slate-400" />
        </div>
        <p className="text-slate-500 text-sm">No items yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="border border-slate-200 rounded-lg p-3 hover:border-slate-300 transition-all bg-white"
        >
          <div className="flex items-start gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              item.type === 'note' 
                ? 'bg-blue-100' 
                : 'bg-green-100'
            }`}>
              {item.type === 'note' ? (
                <FiFileText className="w-4 h-4 text-blue-600" />
              ) : (
                <FiExternalLink className="w-4 h-4 text-green-600" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  item.type === 'note'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {item.type.toUpperCase()}
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(item.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              <div className="text-sm text-slate-700 wrap-break-word">
                {item.type === "note" ? (
                  <p className="line-clamp-2">{item.content}</p>
                ) : (
                  <div className="flex items-center gap-1">
                    <span className="line-clamp-2 text-blue-600">{item.source_url}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
