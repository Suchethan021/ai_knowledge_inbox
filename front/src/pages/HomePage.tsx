import { useEffect, useState } from "react";
import { fetchItems } from "../api/items";
import type { Item } from "../types/item";
import type { SourceChunk } from "../types/query";
import AddContentForm from "../components/AddContentForm";
import ItemsList from "../components/ItemsList";
import AnswerBox from "../components/AnswerBox";
import QueryForm from "../components/QueryForm";
import { queryKnowledge } from "../api/query";
import { FiBook, FiLink, FiMessageSquare, FiDatabase, FiSearch } from "react-icons/fi";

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
      
      // Scroll to answer section after getting response
      setTimeout(() => {
        const answerElement = document.getElementById('answer-section');
        if (answerElement) {
          answerElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } catch {
      alert("Failed to run query");
    } finally {
      setQueryLoading(false);
    }
  }


  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <header className="bg-[#ffffff] border-b border-[#e2e8f0] shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#2563eb] rounded-lg flex items-center justify-center">
                <FiDatabase className="w-5 h-5 text-[#ffffff]" />
              </div>
              <h1 className="text-xl font-bold text-[#1e293b]">AI Knowledge Inbox</h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#add-content" className="text-[#64748b] hover:text-[#1e293b] transition-colors text-sm font-medium">
                Add Content
              </a>
              <a href="#ask-question" className="text-[#64748b] hover:text-[#1e293b] transition-colors text-sm font-medium">
                Ask Question
              </a>
              <a href="#saved-items" className="text-[#64748b] hover:text-[#1e293b] transition-colors text-sm font-medium">
                Saved Items
              </a>
              <div className="flex items-center gap-2 text-sm text-[#64748b]">
                <FiBook className="w-4 h-4" />
                <span>{items.length} items</span>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Input Forms */}
          <div className="space-y-6">
            <div id="add-content" className="bg-[#ffffff] rounded-xl border border-[#e2e8f0] shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FiLink className="w-5 h-5 text-[#64748b]" />
                <h2 className="text-lg font-semibold text-[#1e293b]">Add Content</h2>
              </div>
              <AddContentForm onAdded={loadItems} />
            </div>

            <div id="ask-question" className="bg-[#ffffff] rounded-xl border border-[#e2e8f0] shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FiSearch className="w-5 h-5 text-[#64748b]" />
                <h2 className="text-lg font-semibold text-[#1e293b]">Ask Question</h2>
              </div>
              <QueryForm onSubmit={handleQuery} loading={queryLoading} />
            </div>
          </div>

          {/* Right Column - Saved Items */}
          <div>
            <div id="saved-items" className="bg-[#ffffff] rounded-xl border border-[#e2e8f0] shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FiMessageSquare className="w-5 h-5 text-[#64748b]" />
                  <h2 className="text-lg font-semibold text-[#1e293b]">Saved Items</h2>
                </div>
                <span className="text-xs text-[#64748b] bg-[#f1f5f9] px-2 py-1 rounded-full">
                  {items.length}
                </span>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {loading ? (
                  <div className="text-center py-8 text-[#64748b]">Loading...</div>
                ) : (
                  <ItemsList items={items} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Answer Section - Full Width */}
        {answer && (
          <div id="answer-section" className="mt-8 bg-[#ffffff] rounded-xl border border-[#e2e8f0] shadow-sm p-6">
            <AnswerBox answer={answer} sources={sources} />
          </div>
        )}
      </main>
    </div>
  );
}
