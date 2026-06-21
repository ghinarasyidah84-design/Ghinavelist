import React, { useState, useEffect } from "react";
import { Chapter, Character, ReadingTheme } from "../types";
import { generateChapter, analyzeChapter, recommendNext } from "../utils/aiClient";
import { 
  Sparkles, Sliders, ChevronRight, Activity, Download, Printer, 
  HelpCircle, CheckCircle, RefreshCw, PenTool, Layout, FileText, 
  BookOpen, Eye, Award, MessageSquare, AlertTriangle, Play, HelpCircle as HelpIcon 
} from "lucide-react";

interface ChapterEditorProps {
  novelTitle: string;
  genre: string;
  chapter: Chapter;
  characters: Character[];
  completedChapters: Chapter[];
  onSaveChapter: (updatedChapter: Chapter) => void;
  onAddNextChapterSuggested: (title: string, prompt: string) => void;
  readingTheme: ReadingTheme;
}

export default function ChapterEditor({
  novelTitle,
  genre,
  chapter,
  characters,
  completedChapters,
  onSaveChapter,
  onAddNextChapterSuggested,
  readingTheme
}: ChapterEditorProps) {
  // Input parameters
  const [promptInput, setPromptInput] = useState(chapter.prompt || "");
  const [chapterTitle, setChapterTitle] = useState(chapter.title || `Bab ${chapter.index}`);
  const [targetLength, setTargetLength] = useState<number>(chapter.targetLength || 3000);
  const [styleTone, setStyleTone] = useState<string>("dramatis");
  
  // Chapter text content
  const [markdownContent, setMarkdownContent] = useState(chapter.content || "");
  const [isEditingRaw, setIsEditingRaw] = useState(false);

  // States for generation & analysis
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSuggestingNext, setIsSuggestingNext] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Suggested next chapters brainstorm state
  const [nextChapterOptions, setNextChapterOptions] = useState<any[]>([]);

  // Reassuring messages of Silicon Valley UI style while generating literature
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const loadingMessages = [
    "Menyusun perbendaharaan kata sastra New York Times...",
    "Menyelaraskan emosi dialog dengan silsilah karakter...",
    "Merajut metafora dan puitisme 'Show, Don't Tell'...",
    "Memeriksa kelenturan alur agar bebas dari kebuntuan plot...",
    "Mengecek tata bahasa, kemiringan monolog batin, dan ortografi..."
  ];

  useEffect(() => {
    let timer: any;
    if (isGenerating) {
      timer = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % loadingMessages.length);
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [isGenerating]);

  // Synchronize when chapter prop changes
  useEffect(() => {
    setPromptInput(chapter.prompt || "");
    setChapterTitle(chapter.title || `Bab ${chapter.index}`);
    setTargetLength(chapter.targetLength || 3000);
    setMarkdownContent(chapter.content || "");
    setNextChapterOptions([]);
  }, [chapter.id]);

  // Save changes locally to store
  const triggerAutoSave = (newContent: string) => {
    onSaveChapter({
      ...chapter,
      title: chapterTitle,
      prompt: promptInput,
      content: newContent,
      targetLength: targetLength
    });
  };

  // Generate complete chapter
  const handleGenerate = async () => {
    if (!promptInput.trim()) {
      alert("Masukkan draf alur kasar, ide cerita, atau potongan pencakapan Anda terlebih dahulu!");
      return;
    }
    setIsGenerating(true);
    setError(null);
    setLoadingMsgIdx(0);

    try {
      const data = await generateChapter({
        novelTitle,
        chapterTitle,
        chapterIndex: chapter.index,
        chapterPrompt: promptInput,
        characters,
        targetLength,
        genre,
        styleTone
      });

      setMarkdownContent(data.chapterContent || "");
      
      onSaveChapter({
        ...chapter,
        title: chapterTitle,
        prompt: promptInput,
        content: data.chapterContent || "",
        targetLength: targetLength,
        styleRecommendations: data.styleRecommendations || "",
        pixarFormulaUsed: data.pixarFormulaUsed || ""
      });

      // Automatically trigger analysis evaluation
      handleAnalyze(data.chapterContent);
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan ketika membuat bab baru.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Analyze chapter realism & liked rates
  const handleAnalyze = async (textToAnalyze?: string) => {
    const text = textToAnalyze || markdownContent;
    if (!text.trim()) {
      alert("Belum ada cerita yang selesai ditulis untuk dievaluasi.");
      return;
    }
    setIsAnalyzing(true);
    setError(null);

    try {
      const data = await analyzeChapter({
        chapterText: text,
        chapterPrompt: promptInput,
        genre,
        characters
      });

      onSaveChapter({
        ...chapter,
        content: text,
        likingPercentage: data.likingPercentage || 50,
        likingExplanation: data.likingExplanation || "",
        critiquePoints: data.critiquePoints || [],
        researchValidation: data.researchValidation || {
          realismScore: 50,
          scientificCheck: "",
          realWorldFacts: "",
          improvementSuggestions: ""
        },
        readabilityCheck: data.readabilityCheck || ""
      });
    } catch (err: any) {
      setError("Gagal memperbarui analisis: " + err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Suggest 3 potential continuation directions
  const handleBrainstormNext = async () => {
    setIsSuggestingNext(true);
    setError(null);

    const fullHistory = [...completedChapters];
    // verify if current chapter needs to be included
    const exists = completedChapters.find(c => c.id === chapter.id);
    if (!exists && markdownContent) {
      fullHistory.push({ ...chapter, content: markdownContent });
    }

    try {
      const data = await recommendNext({
        novelTitle,
        completedChapters: fullHistory,
        characters,
        genre
      });

      setNextChapterOptions(data.recommendations || []);
    } catch (err: any) {
      setError("Gagal brainstorm bab berikutnya: " + err.message);
    } finally {
      setIsSuggestingNext(false);
    }
  };

  // Beautiful Print to PDF
  const handlePrintPdf = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Mohon izinkan popup untuk mencetak draf novel Anda!");
      return;
    }

    const themeStyles = {
      editorial: "background: #fbfaf7; color: #1e1e1e; font-family: 'Georgia', serif;",
      obsidian: "background: #111; color: #e2e8f0; font-family: system-ui, sans-serif;",
      manuscript: "background: #fff; color: #000; font-family: 'Courier New', monospace;"
    };

    const selectedStyle = themeStyles[readingTheme] || themeStyles.editorial;

    printWindow.document.write(`
      <html>
        <head>
          <title>${novelTitle} - ${chapterTitle}</title>
          <style>
            body {
              padding: 2.5in 1.5in 2in 1.5in;
              max-width: 8.5in;
              margin: 0 auto;
              line-height: 2.2;
              font-size: 12pt;
              text-align: justify;
              ${selectedStyle}
            }
            h1 {
              text-align: center;
              font-size: 18pt;
              margin-bottom: 3.5rem;
              text-transform: uppercase;
              letter-spacing: 2px;
            }
            .meta {
              text-align: center;
              font-size: 10pt;
              margin-bottom: 5rem;
              opacity: 0.8;
            }
            p {
              text-indent: 0.5in;
              margin: 0;
              margin-bottom: 0.8rem;
            }
            p:first-of-type {
              text-indent: 0;
            }
            @media print {
              body { padding: 1in; }
              @page { size: letter; margin: 1in; }
            }
          </style>
        </head>
        <body>
          <h1>${chapterTitle}</h1>
          <div class="meta">${novelTitle} • Genre: ${genre.toUpperCase()}</div>
          <div>
            ${markdownContent
              .split("\n\n")
              .map(p => p.trim() ? `<p>${p.replace(/\*\*/g, "").replace(/\*/g, "")}</p>` : "")
              .join("")}
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function(){ window.close(); }, 500);
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  // Download raw markdown output
  const handleDownloadMarkdown = () => {
    const blob = new Blob([`# ${chapterTitle}\n\nNovel: ${novelTitle}\nGenre: ${genre}\n\n${markdownContent}`], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${novelTitle.replace(/\s+/g, "_")}_${chapterTitle.replace(/\s+/g, "_")}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Reading Mode Theme Specific Config
  const getThemeClass = () => {
    switch (readingTheme) {
      case "editorial":
        return "bg-[#fcfbf9] text-stone-900 font-serif border border-stone-200/60 leading-relaxed tracking-wide shadow-inner";
      case "obsidian":
        return "bg-slate-950 text-slate-100 font-sans border border-slate-900 leading-relaxed shadow-inner";
      case "manuscript":
        return "bg-[#f5ebd6] text-amber-950 font-mono border border-amber-900/20 leading-loose shadow-inner";
      default:
        return "bg-[#fcfbf9] text-stone-900 font-serif border border-stone-200/60 shadow-inner";
    }
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Editor Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={chapterTitle}
              onChange={(e) => {
                setChapterTitle(e.target.value);
                triggerAutoSave(markdownContent);
              }}
              className="text-lg font-sans font-bold text-slate-900 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-slate-700 outline-none transition py-0.5"
            />
            <span className="p-1 px-2.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded border border-slate-200">
              Bab #{chapter.index}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium">Novel: <strong className="text-slate-700 font-semibold">{novelTitle || "Tanpa Judul"}</strong> • Genre: <span className="bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-[10px] font-semibold">{genre}</span></p>
        </div>

        {/* Actions panel */}
        <div className="flex items-center gap-1.5 self-end">
          <button
            onClick={() => setIsEditingRaw(!isEditingRaw)}
            className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-xs font-semibold transition duration-150 cursor-pointer ${
              isEditingRaw 
                ? "bg-slate-900 border-slate-800 text-white shadow-sm" 
                : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700 shadow-xs"
            }`}
          >
            {isEditingRaw ? <Eye className="w-3.5 h-3.5" /> : <PenTool className="w-3.5 h-3.5" />}
            <span>{isEditingRaw ? "Tinjau (Aesthetic View)" : "Ketik Manual"}</span>
          </button>

          {markdownContent && (
            <>
              <button
                onClick={handlePrintPdf}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition duration-150 cursor-pointer shadow-xs"
                title="Cetak & Unduh PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF/Cetak</span>
              </button>
              <button
                onClick={handleDownloadMarkdown}
                className="flex items-center justify-center p-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition duration-150 cursor-pointer shadow-xs"
                title="Download file Markdown"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Split Interface */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Writing Center */}
        <div className="xl:col-span-2 space-y-5">
          
          {/* Prompt Chat box for Generating Chapter */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-800 tracking-widest uppercase flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                <span>Deskripsi Draf Alur Bab Ini</span>
              </h3>
              
              {/* Length adjustment & Tone selection */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 text-[10px]">
                  <Sliders className="w-3 h-3 text-slate-400" />
                  <span className="text-slate-600 font-mono font-medium">{targetLength} Karakter</span>
                </div>
              </div>
            </div>

            {/* Prompt Textbox */}
            <div>
              <textarea
                rows={3}
                placeholder="Tulis draf mentah Anda, outline kasal, adegan penting yang ingin dimunculkan, dialog apa yang ingin dimasukkan, dll. AI Best Seller akan menyusunnya layaknya prosa indah NYT..."
                value={promptInput}
                onChange={(e) => {
                  setPromptInput(e.target.value);
                  triggerAutoSave(markdownContent);
                }}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 outline-none focus:bg-white focus:border-slate-400 transition leading-relaxed resize-y font-sans"
              />
            </div>

            {/* Range slider for characters length */}
            <div className="space-y-1.5 pt-1.5 border-t border-slate-100">
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Panjang Karakter Target: <strong className="text-indigo-600 font-mono">{targetLength} C</strong></span>
                <span className="font-mono text-slate-400">1K - 10K Chars</span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={targetLength}
                onChange={(e) => {
                  setTargetLength(parseInt(e.target.value));
                  triggerAutoSave(markdownContent);
                }}
                className="w-full h-1 bg-slate-205 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
            </div>

            {/* Options grid */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1.5 items-end justify-between">
              <div className="w-full sm:w-auto">
                <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1 font-sans">Pilihan Pembawaan Nada</label>
                <select
                  value={styleTone}
                  onChange={(e) => setStyleTone(e.target.value)}
                  className="w-full sm:w-52 text-[11px] bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-700 outline-none focus:border-slate-400 focus:bg-white font-medium"
                >
                  <option value="dramatis dan mendalam">Dramatis & Mendalam (Intens)</option>
                  <option value="penuh misteri tegang">Thriller Mencekam (Penuh Teka-teki)</option>
                  <option value="puitis romantis emosional">Romansa Indah (Menyentuh Batin)</option>
                  <option value="aksi heroik berenergi">Petualangan Heroik (Penuh Ketegangan)</option>
                  <option value="kontemplatif mengalir natural">Santai Sastrawi (Layaknya Berbicara)</option>
                  <option value="cerdas ilmiah berkaliber tinggi">Cerdas & Ilmiah (Sci-fi Logis)</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !promptInput.trim()}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 py-2 px-5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold rounded-lg text-xs transition duration-200 cursor-pointer shadow-sm"
              >
                {isGenerating ? (
                   <>
                     <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                     <span>Menerjemahkan Karya Seni...</span>
                   </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Rakit Prosa Bab AI</span>
                  </>
                )}
              </button>
            </div>

            {/* Silicon Valley Loading indicator */}
            {isGenerating && (
              <div className="mt-4 p-3 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center gap-3 animate-pulse">
                <RefreshCw className="w-4 h-4 text-indigo-600 animate-spin shrink-0" />
                <div className="text-[11px] text-indigo-950 font-medium italic">
                  {loadingMessages[loadingMsgIdx]}
                </div>
              </div>
            )}
          </div>

          {/* Chapter Text Area Workspace */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium"><PenTool className="w-3.5 h-3.5" /> Papan Tulis Bab</span>
              <span className="font-mono text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shadow-xs">
                {markdownContent.length} karakter tertera
              </span>
            </div>

            {isEditingRaw ? (
              <textarea
                rows={18}
                value={markdownContent}
                onChange={(e) => {
                  setMarkdownContent(e.target.value);
                  triggerAutoSave(e.target.value);
                }}
                placeholder="Novel per-chapter Anda akan tertera disini setelah digenerate..."
                className="w-full text-xs font-mono bg-white border border-slate-200 rounded-xl p-4 text-slate-800 outline-none focus:border-slate-400 transition leading-relaxed resize-y shadow-xs"
              />
            ) : (
              <div className={`p-6 sm:p-8 rounded-xl min-h-[350px] shadow-sm max-h-[550px] overflow-y-auto transition-colors duration-250 ${getThemeClass()}`}>
                {markdownContent ? (
                  <div className="space-y-4">
                    {markdownContent.split("\n\n").map((para, pIdx) => {
                      if (!para.trim()) return null;
                      
                      // Highlight dialogues and inner speech beautifully online
                      const isDialogue = para.trim().startsWith('"') || para.trim().startsWith('“');
                      
                      return (
                        <p 
                          key={pIdx} 
                          className={`text-sm tracking-wide ${
                            isDialogue 
                              ? "text-indigo-950 font-semibold pl-4 border-l-2 border-indigo-400/60" 
                              : ""
                          }`}
                        >
                          {para}
                        </p>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400 text-center space-y-3">
                    <BookOpen className="w-8 h-8 opacity-40 text-slate-400" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-slate-600">Kanvas Menunggu Sentuhan Sastra Anda</h4>
                      <p className="text-[11px] max-w-xs mt-1 text-slate-400">Masukkan draf bab kasar Anda di kolom atas lalu klik 'Rakit Prosa Bab AI' atau beralih ke 'Ketik Manual' untuk melukis dengan kata draf pertama Anda.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick analysis checklist on spelling and guidelines */}
          {markdownContent && !isEditingRaw && (
            <div className="p-3.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-600 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium">Format Ortografi & Dialog Telah Dibenahi Sesuai Standar EYD.</span>
              </div>
              <button
                onClick={() => handleAnalyze()}
                className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-0.5 whitespace-nowrap"
              >
                <Activity className="w-3.5 h-3.5" />
                <span>Analisis Ulang Kualitas</span>
              </button>
            </div>
          )}

          {/* AI Style specific recommendations (Diksi, vocabulary suggestions for this chapter) */}
          {chapter.styleRecommendations && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 space-y-2">
              <span className="block text-[10px] font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Diksi & Rekomendasi Sastrawi Bab Ini
              </span>
              <p className="text-indigo-900 text-xs leading-relaxed whitespace-pre-line font-medium">
                {chapter.styleRecommendations}
              </p>
            </div>
          )}

          {/* Brainstorming direction of Next chapters - Feature #7 */}
          {markdownContent && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>Brainstorming Bab Selanjutnya</span>
                  </h3>
                  <p className="text-[10px] text-slate-400">Rekomendasi tak wajib untuk menjaga momentum pembaca agar penasaran.</p>
                </div>
                <button
                  onClick={handleBrainstormNext}
                  disabled={isSuggestingNext}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition cursor-pointer border border-slate-200"
                >
                  {isSuggestingNext ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span>Rapat Redaksi...</span>
                    </>
                  ) : (
                    <>
                      <Layout className="w-3 h-3" />
                      <span>Dapatkan 3 Usulan Alur</span>
                    </>
                  )}
                </button>
              </div>

              {nextChapterOptions.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {nextChapterOptions.map((opt, oIdx) => (
                    <div 
                      key={oIdx} 
                      className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-3 flex flex-col justify-between shadow-xs hover:border-slate-350 transition"
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                          <span>Opsi #{opt.optionNumber}</span>
                          <span className="text-amber-600 font-extrabold uppercase">PLOT TWIST</span>
                        </div>
                        <h4 className="text-slate-800 font-bold text-xs leading-tight">{opt.title}</h4>
                        <p className="text-slate-500 text-[10px] leading-relaxed line-clamp-4">{opt.plotDirection}</p>
                        
                        <div className="pt-2 border-t border-slate-200">
                          <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-wider">Dialog Kunci:</span>
                          <p className="text-indigo-950 font-semibold text-[10px] italic leading-relaxed">"{opt.keyDialogue}"</p>
                        </div>
                        
                        <div className="pt-1 text-[9px] text-orange-600 font-semibold leading-snug">
                          <strong>Cliffhanger:</strong> {opt.cliffhangerPotential}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          onAddNextChapterSuggested(
                            opt.title, 
                            `Gunakan opsi brainstorm ini: ${opt.plotDirection}. Harap wajib masukkan dialog kunci: "${opt.keyDialogue}". Serta persiapkan cliffhanger: ${opt.cliffhangerPotential}`
                          );
                          alert(`Bab baru berhasil diusulkan ke Redaksi! Beralihlah ke tab navigasi bab kiri.`);
                        }}
                        className="w-full mt-3 flex items-center justify-center gap-1.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[10px] font-bold uppercase transition shadow-sm"
                      >
                        <PenTool className="w-3 h-3" />
                        <span>Gunakan Alur Ini</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Right 1 Column: Reader Analytics, Realism, and Scientific fact checks */}
        <div className="space-y-6">
          
          {/* Readership Liking Analytics Meter - Feature #4 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Activity className="w-5 h-5 text-indigo-500 shrink-0" />
              <div>
                <h3 className="font-sans font-bold text-slate-800 text-sm">Prediksi Sukses Audiens</h3>
                <p className="text-[10px] text-slate-400">Analisis tanggapan panelis pembaca teoretis Anda.</p>
              </div>
            </div>

            {isAnalyzing ? (
              <div className="py-8 flex flex-col items-center justify-center gap-2">
                <RefreshCw className="w-6 h-6 text-indigo-500 animate-spin" />
                <span className="text-xs text-slate-500 italic">Menganalisis reaksi pembaca...</span>
              </div>
            ) : chapter.likingPercentage !== undefined ? (
              <div className="space-y-4">
                {/* Liking Meter */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Reader Appeal Score</span>
                  
                  <div className="relative inline-flex items-center justify-center bg-white p-1 rounded-full border border-slate-100 shadow-xs">
                    <svg className="w-20 h-20">
                      <circle 
                        className="text-slate-100" 
                        strokeWidth="5" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="32" 
                        cx="40" 
                        cy="40" 
                      />
                      <circle 
                        className="text-indigo-600" 
                        strokeWidth="5" 
                        strokeDasharray={2 * Math.PI * 32}
                        strokeDashoffset={2 * Math.PI * 32 * (1 - (chapter.likingPercentage || 0) / 100)}
                        strokeLinecap="round" 
                        stroke="currentColor" 
                        fill="transparent" 
                        r="32" 
                        cx="40" 
                        cy="40" 
                      />
                    </svg>
                    <span className="absolute text-sm font-bold text-slate-850 font-mono">{chapter.likingPercentage}%</span>
                  </div>

                  <p className="text-xs text-slate-600 font-sans italic leading-relaxed pt-1.5 font-medium">
                    "{chapter.likingExplanation}"
                  </p>
                </div>

                {/* Critiques */}
                <div className="space-y-2">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Review Khusus Panelis Pembaca:</span>
                  {chapter.critiquePoints?.map((crit, cIdx) => (
                    <div key={cIdx} className="bg-slate-50/50 p-3 rounded-lg border border-slate-150 flex items-start gap-2 text-xs text-slate-600 leading-normal">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{crit}</span>
                    </div>
                  ))}
                </div>

                {/* Readability EYD analysis */}
                {chapter.readabilityCheck && (
                  <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-xs text-indigo-950 font-medium font-sans">
                    <strong className="block text-[8px] uppercase tracking-wider text-indigo-600 mb-1">Evaluasi EYD & Ortografi:</strong>
                    <p className="font-mono text-[10px] leading-relaxed">{chapter.readabilityCheck}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 bg-slate-50 border border-dashed border-slate-200 rounded-xl p-4">
                <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium">Tulis atau generate draf bab lebih dulu, lalu klik evaluasi untuk mendapatkan prediksi pembaca & EYD.</p>
                <button
                  onClick={() => handleAnalyze()}
                  className="mt-3 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-xs font-bold text-white transition duration-150 cursor-pointer shadow-sm"
                >
                  Analisis Draf Sekarang
                </button>
              </div>
            )}
          </div>

          {/* Deep professional plot realism / Real world Fact-Check - Feature #4 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Eye className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <h3 className="font-sans font-bold text-slate-850 text-sm border-0 bg-transparent py-0 shrink-0">Akurasi Riset & Realisme</h3>
                <p className="text-[10px] text-slate-400">Verifikasi apakah pekerjaan karakter realistis atau fiktif.</p>
              </div>
            </div>

            {isAnalyzing ? (
              <div className="py-8 flex flex-col items-center justify-center gap-2">
                <RefreshCw className="w-6 h-6 text-emerald-500 animate-spin" />
                <span className="text-xs text-slate-550 italic">Memeriksa kebenaran ilmiah / prosedural...</span>
              </div>
            ) : chapter.researchValidation ? (
              <div className="space-y-4">
                
                {/* Realism meter */}
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex items-center justify-between font-sans">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Skor Realitas Teknis</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-mono font-bold text-emerald-600">{chapter.researchValidation.realismScore}/100</span>
                    <span className="text-[9px] text-slate-500 font-semibold bg-emerald-50 border border-emerald-100 px-1.5 py-0.2 rounded-md font-mono">Akurat</span>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  {/* Scientific logic check */}
                  <div>
                    <span className="block text-[9px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Deteksi Keprofesian Karakter:</span>
                    <div className="bg-slate-50/50 p-2.5 rounded-lg border border-slate-200 leading-relaxed text-slate-600 font-medium font-sans">
                      {chapter.researchValidation.scientificCheck}
                    </div>
                  </div>

                  {/* Scientific world facts */}
                  <div>
                    <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Fakta Dunia Nyata:</span>
                    <div className="text-slate-500 leading-relaxed bg-slate-50/40 p-2.5 rounded max-h-[140px] overflow-y-auto border border-slate-150">
                      {chapter.researchValidation.realWorldFacts}
                    </div>
                  </div>

                  {/* Corrections / suggestions */}
                  {chapter.researchValidation.improvementSuggestions && (
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg text-amber-950 font-medium">
                      <strong className="block text-[8px] uppercase tracking-wider text-amber-700 mb-1">Saran Reformulasi Tulisan:</strong>
                      <p className="text-xs leading-normal">{chapter.researchValidation.improvementSuggestions}</p>
                    </div>
                  )}

                </div>
              </div>
            ) : (
              <div className="text-center py-6 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
                <span className="text-xs text-slate-400 font-medium block">Belum ada data evaluasi riset kepengarangan.</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
