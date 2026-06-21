import React, { useState } from "react";
import { Search, Loader2, BookOpen, Quote, HelpCircle, FileText, Clipboard, Check } from "lucide-react";
import { ResearchItem } from "../types";
import { summarizeResearch } from "../utils/aiClient";

export default function ResearchPanel() {
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<ResearchItem | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<{ type: string; id: number } | null>(null);

  // Suggested quick topics to trigger creative inspiration
  const sampleTopics = [
    { label: "Pemeriksaan Forensik Racun Arsenik", topic: "Prosedur laboratorium forensik mendeteksi kandungan arsenik", query: "Berapa lama gejala muncul dan tes kimia apa yang dipakai oleh ahli?" },
    { label: "Fisika Kuantum: Quantum Entanglement", topic: "Bekerja secara operasional konsep keterikatan kuantum", query: "Bagaimana cara ilmuwan menjelaskan istilah ini kepada orang awam dalam percakapan fiksi ilmiah?" },
    { label: "Anatomi Luka Tusuk Senjata Tajam", topic: "Kedalaman dan sudut penetrasi pisau menurut ahli autopsi", query: "Bagaimana kosa kata medis mendeskripsikannya?" },
    { label: "Aturan Pewarisan Gelar Bangsawan Inggris", topic: "Silsilah dan kepangkatan Duke, Earl, Baron", query: "Sejarah dan gaya sapaan formal." }
  ];

  const handleSearch = async (selectedTopic?: string, selectedQuery?: string) => {
    const activeTopic = selectedTopic || topic;
    const activeQuery = selectedQuery || query;

    if (!activeTopic.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const data = await summarizeResearch({ topic: activeTopic, query: activeQuery });

      setCurrentResult({
        id: Math.random().toString(),
        topic: activeTopic,
        query: activeQuery,
        summary: data.summary,
        sources: data.sources || [],
        dialogueSuggestions: data.dialogueSuggestions || [],
        descriptionSuggestions: data.descriptionSuggestions || [],
        createdAt: new Date().toLocaleTimeString()
      });
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan koneksi bejana riset.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, type: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex({ type, id });
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="w-5 h-5 text-indigo-600 shrink-0" />
        <div>
          <h3 className="font-sans font-bold text-slate-800 text-sm">Pusat Riset Fiksi & Eksakta</h3>
          <p className="text-xs text-slate-500 font-medium font-sans">Dapatkan data ilmiah, kosa kata profesional, dialog, dan kalimat deskriptif instan.</p>
        </div>
      </div>

      {/* Input Form */}
      <div className="space-y-3 mb-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Topik Utama atau Kejadian</label>
          <input
            type="text"
            placeholder="Contoh: Operasi Bypass Jantung, Detektor Kebohongan..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Detail Kueri Khusus (Opsional)</label>
          <input
            type="text"
            placeholder="Contoh: Prosedur mendadak, dialog menyentuh, kepanikan perawat..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
          />
        </div>

        <button
          onClick={() => handleSearch()}
          disabled={loading || !topic.trim()}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl text-xs transition duration-200 cursor-pointer shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Memproses Data Menyeluruh...</span>
            </>
          ) : (
            <>
              <Search className="w-3.5 h-3.5" />
              <span>Jalankan Riset dengan AI</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Presets */}
      <div className="mb-4">
        <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Inspirasi Topik Cepat :</span>
        <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-1">
          {sampleTopics.map((item, idx) => {
            let colorSchema = "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-350";
            if (idx === 0) colorSchema = "bg-red-50/75 hover:bg-red-100 border-red-200 text-red-700 hover:border-red-350 font-semibold";
            if (idx === 1) colorSchema = "bg-purple-50/75 hover:bg-purple-100 border-purple-200 text-purple-700 hover:border-purple-350 font-semibold";
            if (idx === 2) colorSchema = "bg-orange-50/75 hover:bg-orange-100 border-orange-200 text-orange-700 hover:border-orange-350 font-semibold";
            if (idx === 3) colorSchema = "bg-amber-50/75 hover:bg-amber-100 border-amber-200 text-amber-800 hover:border-amber-350 font-semibold";

            return (
              <button
                key={idx}
                onClick={() => {
                  setTopic(item.topic);
                  setQuery(item.query);
                  handleSearch(item.topic, item.query);
                }}
                className={`text-[10px] text-left border p-2.5 rounded-xl transition duration-150 block w-full truncate cursor-pointer ${colorSchema}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs mb-4">
          {error}
        </div>
      )}

      {/* Output Panel from Search result */}
      {currentResult && (
        <div className="bg-slate-50/50 border border-slate-200 rounded-xl p-4 space-y-4 max-h-[450px] overflow-y-auto">
          {/* Main Summary */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5 mb-2 uppercase tracking-wide">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Fakta & Prosedur Realistis</span>
            </div>
            <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line bg-white p-3 rounded-xl border border-slate-200/60 font-sans font-medium">
              {currentResult.summary}
            </div>
          </div>

          {/* Dialog Suggestions */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5 mb-2 uppercase tracking-wide">
              <Quote className="w-4 h-4 text-emerald-600" />
              <span>Rekomendasi Dialog Karakter</span>
            </div>
            <div className="space-y-2">
              {currentResult.dialogueSuggestions.map((dialog, index) => (
                <div key={index} className="bg-white p-3 rounded-xl border border-slate-200/60 flex justify-between items-start gap-2 shadow-xs">
                  <p className="text-xs text-slate-700 italic font-medium leading-relaxed">
                    {dialog}
                  </p>
                  <button
                    onClick={() => copyToClipboard(dialog, "dialog", index)}
                    className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-650 shrink-0 transition"
                    title="Salin Dialog"
                  >
                    {copiedIndex?.type === "dialog" && copiedIndex?.id === index ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Clipboard className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Description Suggestions (Show don't tell) */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5 mb-2 uppercase tracking-wide">
              <FileText className="w-4 h-4 text-amber-600" />
              <span>Deskripsi Show-Don't-Tell</span>
            </div>
            <div className="space-y-2">
              {currentResult.descriptionSuggestions.map((desc, index) => (
                <div key={index} className="bg-white p-3 rounded-xl border border-slate-200/60 flex justify-between items-start gap-2 shadow-xs">
                  <p className="text-xs text-slate-700 leading-relaxed font-sans font-medium">
                    {desc}
                  </p>
                  <button
                    onClick={() => copyToClipboard(desc, "desc", index)}
                    className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-650 shrink-0 transition"
                    title="Salin Deskripsi"
                  >
                    {copiedIndex?.type === "desc" && copiedIndex?.id === index ? (
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    ) : (
                      <Clipboard className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Sources */}
          {currentResult.sources && currentResult.sources.length > 0 && (
            <div className="pt-2 border-t border-slate-200">
              <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Rekomendasi Literatur & Dasar Teori :</span>
              <ul className="list-disc pl-4 space-y-1">
                {currentResult.sources.map((src, index) => (
                  <li key={index} className="text-[10px] text-slate-500 font-semibold font-sans">
                    {src}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
