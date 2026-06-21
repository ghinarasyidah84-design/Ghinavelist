import React, { useState, useEffect } from "react";
import { NovelFolder, Chapter, Character, ReadingTheme } from "./types";
import WritingTips from "./components/WritingTips";
import ResearchPanel from "./components/ResearchPanel";
import CharacterBuilder from "./components/CharacterBuilder";
import ChapterEditor from "./components/ChapterEditor";
import { getSavedApiKey, saveApiKey, hasSavedApiKey } from "./utils/aiClient";
import { 
  FolderPlus, Folder, BookOpen, User, Search, Award, HelpCircle, 
  Settings, Trash2, Plus, LogOut, Moon, Sun, Monitor, Compass, 
  ChevronRight, Volume2, Sparkles, BookOpenCheck, Bookmark, Feather, Download,
  Menu, X
} from "lucide-react";

// Initializing beautiful seed project folders so that user is greeted with a highly completed starting sample
const initialSeedFolders: NovelFolder[] = [
  {
    id: "folder-cyanide",
    title: "Sandiwara Sianida di Jakarta",
    description: "Sebuah novel thriller detektif tentang pembunuhan berantai menggunakan racun sianida jenis baru di kafe-kafe elit Jakarta.",
    genre: "thriller",
    createdAt: new Date().toLocaleDateString(),
    characters: [
      {
        id: "char-bram",
        fullName: "Kompol Bramantyo Setyadi",
        age: "42 tahun",
        profession: "Kepala Detektif Reskrim Polda Metro Jaya",
        personality: "Obsesif, skeptis, perokok berat, sulit tidur, berbicara tenang namun mengintimidasi.",
        habits: "Sering memutar-mutar korek api Zippo perak karatan miliknya saat menginterogasi tersangka.",
        backstory: "Duda tanpa anak semenjak istrinya tewas dalam sabotase bom sepuluh tahun silam. Trauma itu membuatnya mendedikasikan seluruh hidupnya pada bukti material forensik.",
        hobbies: "Mengoleksi vinil musik jazz tahun 60-an, membaca catatan autopsi lama.",
        visualDetails: "Tinggi kokoh, goresan tipis di dagu, selalu memakai mantel parit kelabu gelap, sorot mata lelah berlapis lingkaran kantung mata harian."
      },
      {
        id: "char-ghina",
        fullName: "Dr. Ghina Rasyidah",
        age: "31 tahun",
        profession: "Ahli Toksikologi Forensik RSCM",
        personality: "Sangat perfeksionis, perfesional dingin, detail oriented, pemikir lateral benci spekulasi tanpa sains.",
        habits: "Berulang kali memperbaiki letak kacamata bingkai kawatnya dengan telunjuk kiri bila sedang bergumam draf formula kimia.",
        backstory: "Anak tunggal dari profesor kimia organik ITB yang diasingkan. Menyimpan ambisi membuktikan toksin sianida fiktif yang dibiayai kartel farmasi bayangan.",
        hobbies: "Membuat seduhan teh herbal sendiri di labnya menggunakan tabung reaksi khusus.",
        visualDetails: "Rambut hitam diikat ekor kuda rapi, mata hitam jernih tajam, memakai jas laboratorium putih bersih berbau desinfektan pinus."
      }
    ],
    chapters: [
      {
        id: "chap-cyanide-1",
        index: 1,
        title: "Secangkir Kopi Terakhir",
        prompt: "Bramantyo memeriksa TKP di kafe Kemang. Ghina menemukan keanehan pada busa mulut korban yang berbau almond aneh namun bukan sianida biasa.",
        content: `Malam mendingin di kawasan Kemang, menyisakan jejak gerimis yang memantulkan lampu neon kafe di atas aspal basah. Kompol Bramantyo melangkah melewati garis kuning polisi yang dipasang melintang di pintu masuk utama Resto \"La Cendre\". Sepatunya berdecit pelan di atas lantai marmer hitam. Di pojok ruangan dekat jendela besar yang berembun, seorang wanita paruh baya terduduk kaku di kursi beludru maroon. Matanya melotot kosong menatap langit-langit, tangan kanannya masih menggenggam cangkir porselen yang retak.\n\n\"Ketemu lagi, Kompol,\" suara tenang nan dingin menyapa dari balik punggung Bram. \n\nBram berbalik pelan, mendapati Dr. Ghina Rasyidah sedang melepas sarung tangan lateks ungunya. Ghina memperbaiki posisi kacamata bingkai kawatnya dengan telunuk kiri—kebiasaan khasnya ketika mendeteksi anomali di ruang mayat.\n\n\"Apa hasil pemeriksaan awalmu, Ghina? Jangan katakan ini serangan jantung biasa lagi,\" Bram bergumam pelan, mengeluarkan pemantik Zippo peraknya dan mulai memutarnya dengan jempol kasar.\n\n\"Jantungnya sehat sampai detik kopi itu menyentuh epiglotisnya. Korban tewas dalam waktu kurang dari sembilan puluh detik,\" Ghina menunjuk cangkir kopi espresso yang tinggal separuh di lantai. \"Mouth foaming-nya memiliki aroma almond yang sangat tajam, Bram. Seperti dugaan klasikmu: Sianida. Tapi ada yang keliru di sini. Spektroskopi cepat di lab portable-ku menunjukkan tidak ada reaksi pembentukan pigmen biru Prusia seperti Kalium Sianida standar. Ini adalah senyawa derivat sintetis fungsional baru. Seseorang di luar sana telah mendesain racun ini agar lolos uji toksikologi biasa.\"\n\nBram mengerutkan dahi, Zippo peraknya berhenti berputar seketika. \"Seseorang berotak cerdas sedang mendikte kita.\"\n\n\"Bukan hanya cerdas, Bram,\" Ghina berbisik seraya mendekatkan tabung reaksi berisi sampel liur korban. \"Dia seorang seniman kimia fiksi yang jenius.\"\n\nBram menatap cangkir kopi porselen tersebut. Keheningan Kemang mendadak terasa mencekam, layaknya labirin beracun yang baru saja terbuka lebar menjebak mereka berdua.`,
        targetLength: 3000,
        styleRecommendations: "- Eksplorasi kosa kata baru: 'Derivat fungsional', 'Epiglotis', 'Spektroskopi'\n- Gaya bahasa: Kontemplatif dan penuh bayang-bayang film noir.\n- Dialog menyentil Bram tentang trauma masa lakunya.",
        pixarFormulaUsed: "Pada suatu hari ada Bram dan Ghina di TKP kafe elit. Setiap hari Bram memutar Zippo menyelidiki kasus. Hingga suatu hari ada korban sianida aneh jenis baru. Sehingga penyelidikan forensik macet. Sehingga mereka sadar pemburunya adalah kimiawan jenius. Akhirnya Bram memutuskan bermitra khusus dengan Ghina.",
        likingPercentage: 94,
        likingExplanation: "Pembaca thriller urban modern Jakarta sangat menyukai sains forensik yang akurat dikombinasikan dengan dinamika hubungan Bram-Ghina yang bertolak belakang.",
        critiquePoints: [
          "Pacing adegan awal di kafe sangat intens dan solid.",
          "Deskripsi penciuman (aroma almond kopi) sangat kental dengan Show-Don't-Tell."
        ],
        researchValidation: {
          realismScore: 95,
          scientificCheck: "Sangat akurat. Reaksi Prusia Blue memang merupakan landasan deteksi sianida standar. Derivat sianida (organofosfat sianogen atau sianogen halida) sering kali lambat terkelupas jika diuji di lab biasa.",
          realWorldFacts: "Sianogen (CN)2 adalah gas beracun yang larut lambat dalam air namun mematikan instan. Deteksi cepat menggunakan kromatografi gas spektrometri massa (GC-MS).",
          improvementSuggestions: "Pada dialog Ghina kedua, ditekankan bahwa reaksi pengasaman sampel menghasilkan gas hidrogen sianida bebas untuk mengarahkan pembaca pada proses investigasi laboratorium."
        },
        readabilityCheck: "Sempurna. Aturan EDY untuk kata depan 'di kafe' dan cetak miring istilah 'mouth foaming', 'epiglotis' sudah diawasi dan ditulis dengan presisi."
      }
    ]
  },
  {
    id: "folder-scifi",
    title: "Singularitas Helios-9",
    description: "Novel fiksi ilmiah tentang ekspedisi stasiun luar angkasa bumi di dekat lubang hitam mikro yang meremukkan ruang dan waktu.",
    genre: "sci-fi",
    createdAt: new Date().toLocaleDateString(),
    characters: [
      {
        id: "char-vance",
        fullName: "Dr. Elara Vance",
        age: "35 tahun",
        profession: "Astrofisikawan Kuantum",
        personality: "Sangat analitis, gigih, mengalami sindrom imposter ringan, pesimis terhadap masa depan bumi.",
        habits: "Sering menggenggam dan mengusap kalung batu meteorit hitam peninggalan ayahnya.",
        backstory: "Lulusan terbaik MIT silsilah akademis tinggi yang kehilangan seluruh tim risetnya di Helios-5 akibat anomali gravitasi.",
        hobbies: "Mendengarkan rekaman debu kosmik, menulis jurnal kertas tulisan tangan.",
        visualDetails: "Postur agak ramping, pakaian jumpsuits abu-abu logam berlogo Helios Corp, rambut pirang cepak, mata biru pucat berkilau dingin."
      }
    ],
    chapters: [
      {
        id: "chap-scifi-1",
        index: 1,
        title: "Batasan Cakrawala Peristiwa",
        prompt: "Elara mengamati Helios-9 mendekati singularitas lubang hitam mikro. Komputer memperingatkan draf dilatasi waktu yang tidak stabil.",
        content: `Helios-9 terombang-ambing di bibir kegelapan absolut. Di balik kokpit baja polimer stasiun, Dr. Elara Vance berdiri kaku menatap ke luar jendela observasi ganda. Lubang hitam mikro—yang mereka sebut sebagai \"Singularitas Helios-9\"—berputar laksana cakram emas murka, melengkungkan cahaya bintang-bintang di belakangnya membentuk siluet cincin Einstein yang meliuk gaib.\n\n\"Dokter Vance, dilatasi waktu sistem telah menyentuh rasio satu banding empat puluh delapan jam bumi,\" suara sintetis komputer stasiun, A.D.A.M, berdering datar menembus keheningan kabin.\n\nElara meraba kalung batu meteorit hitam di lehernya, mengusap permukaannya yang kasar dengan ibu jari. Jantungnya berdegup konstan. Setiap detik ia berdiri di ruang observasi ini, dua hari kehidupan di bumi hangus menguap menjadi sejarah.\n\n\"Jaga posisi thruster ionik pada grid 0.4, ADAM. Kita tidak boleh tergelincir melewati kaki cakrawala peristiwa,\" Elara menegaskan, matanya menatap grafik fluktuasi partikel radiasi Hawking di monitor kuantum stasiun.\n\n\"Sensor menangkap fluktuasi gravitasi masif dari arah anomali, Dokter. Struktur luar lambung mendeteksi regangan spasial sebesar tiga milimeter,\" komputer memberi tahu beralih ke warna merah waspada.\n\nElara menelan ludah. Ia tahu persis secara fisika: gaya pasang surut lubang hitam mikro ini sangat kejam. Jika mereka mendekat satu mil saja lagi, spaghetifikasi bukan lagi sekadar teori matematika yang ia pelajari di bangku kuliah—tubuhnya akan ditarik memanjang menjadi rantai atom tunggal sehalus benang sutra. Namun, rahasia energi abadi bumi tertimbun tepat di pusaran singularitas itu. Dan Elara bersumpah ia tidak akan pulang dengan tangan kosong, meski ia harus kembali ke bumi di abad berikutnya sebagai orang asing tanpa keluarga tersisa.`,
        targetLength: 2500,
        styleRecommendations: "- Istilah sastra fiksi ilmiah: 'Spaghetifikasi', 'Radiasi Hawking', 'Dilatasi Waktu', 'Ionik'\n- Gaya penulisan yang sunyi, hampa, menekan perasaan psikologis terisolasi.",
        pixarFormulaUsed: "Pada suatu hari ada Dr. Elara di Helios-9 mengorbit lubang hitam. Setiap hari dia mengukur dilatasi waktu yang merenggut umurnya di bumi. Hingga suatu hari komputer mendeteksi regangan spasial kritis. Sehingga dia dihadapkan pada mati ditarik gravitasi atau pulang tanpa membawa apapun. Sehingga dia mengambil keputusan nekat menyuntikkan ion booster. Akhirnya dia selamat di detik kritis namun terlempar ke zonasi waktu tak dikenal.",
        likingPercentage: 89,
        likingExplanation: "Penikmat fiksi ilmiah menyukai ketegangan fisika nyata seperti spaghetifikasi dan dilatasi waktu yang dijelaskan secara naratif tanpa terasa kaku seperti buku pelajaran.",
        critiquePoints: [
          "Ketegangan sains terasa sangat nyata dan meyakinkan.",
          "Analogi emosional kalung meteorit memberikan ruang humanis yang rapuh pada sains dingin."
        ],
        researchValidation: {
          realismScore: 92,
          scientificCheck: "Akurasi fisika teoritis sekitar 92%. Teori dilatasi waktu akibat efek medan gravitasi Einstein (General Relativity) digambarkan dengan sangat presisi. Begitu juga penjelasan spaghetifikasi akibat gaya pasang surut gravitasi tinggi di kepala dan kaki jika melintasi lubang hitam ukuran mikro.",
          realWorldFacts: "Lubang hitam mikro memiliki gaya pasang surut yang jauh lebih meremukkan di luar cakrawala peristiwa dibanding lubang hitam supermasif, karena gradien massanya berubah secara ekstrem dalam jarak pendek.",
          improvementSuggestions: "Tambahkan detail mengenai radiasi synchrotron yang dipancarkan oleh cakram akresi agar detail visual di luar cockpit terasa lebih berkilau menyilaukan mata."
        },
        readabilityCheck: "Sangat baik. Penggunaan tanda baca untuk mengapit dialog teratur, kata serapan asing seperti 'thruster', 'ionic' dicetak miring dengan konsisten."
      }
    ]
  }
];

export default function App() {
  const [folders, setFolders] = useState<NovelFolder[]>(() => {
    const local = localStorage.getItem("ghinavelist_folders");
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        return initialSeedFolders;
      }
    }
    return initialSeedFolders;
  });

  const [activeFolderId, setActiveFolderId] = useState<string>(() => {
    return folders[0]?.id || "folder-cyanide";
  });

  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    const activeFold = folders.find(f => f.id === (folders[0]?.id || "folder-cyanide"));
    return activeFold?.chapters[0]?.id || "";
  });

  const [activeTab, setActiveTab] = useState<'chapters' | 'characters' | 'research' | 'tips'>('chapters');
  const [readingTheme, setReadingTheme] = useState<ReadingTheme>('editorial');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Modal / Creation forms states
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newGenre, setNewGenre] = useState("thriller");
  const [newDesc, setNewDesc] = useState("");

  const [isCreatingChapter, setIsCreatingChapter] = useState(false);
  const [newChapTitle, setNewChapTitle] = useState("");
  const [newChapPrompt, setNewChapPrompt] = useState("");

  const [isAiSettingsOpen, setIsAiSettingsOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => getSavedApiKey());
  const [showKey, setShowKey] = useState(false);

  // Persist state to localstorage safe
  useEffect(() => {
    localStorage.setItem("ghinavelist_folders", JSON.stringify(folders));
  }, [folders]);

  const activeFolder = folders.find(f => f.id === activeFolderId) || folders[0];

  // Selected Active Chapter within selected active folder
  const activeChapter = activeFolder?.chapters.find(c => c.id === activeChapterId) || activeFolder?.chapters[0];

  // Add new novel folder project
  const handleCreateFolder = () => {
    if (!newTitle.trim()) {
      alert("Judul novel tidak boleh kosong.");
      return;
    }
    const newFold: NovelFolder = {
      id: "folder-" + Math.random().toString(36).substring(2, 9),
      title: newTitle,
      description: newDesc,
      genre: newGenre,
      createdAt: new Date().toLocaleDateString(),
      characters: [],
      chapters: [
        {
          id: "chap-init-" + Math.random().toString(),
          index: 1,
          title: "Draf Pendahuluan",
          prompt: "Tulis ringkasan bab pembuka Anda di sini...",
          content: "",
          targetLength: 2000
        }
      ]
    };
    const updated = [newFold, ...folders];
    setFolders(updated);
    setActiveFolderId(newFold.id);
    setActiveChapterId(newFold.chapters[0].id);
    setIsCreatingFolder(false);
    setNewTitle("");
    setNewDesc("");
    setActiveTab("chapters");
  };

  // Delete a folder project
  const handleDeleteFolder = (id: string, title: string) => {
    if (folders.length <= 1) {
      alert("Anda harus menyisakan minimal satu proyek karya tulis di Ghinavelist.");
      return;
    }
    if (window.confirm(`Hapus seluruh folder novel "${title}"? Tindakan ini permanen.`)) {
      const updated = folders.filter(f => f.id !== id);
      setFolders(updated);
      setActiveFolderId(updated[0].id);
      setActiveChapterId(updated[0].chapters[0]?.id || "");
    }
  };

  // Save/Update characters of the active folder
  const handleSaveCharacters = (updatedChars: Character[]) => {
    const updated = folders.map(f => {
      if (f.id === activeFolderId) {
        return { ...f, characters: updatedChars };
      }
      return f;
    });
    setFolders(updated);
  };

  // Save/Update chapter details of active chapter
  const handleSaveChapter = (updatedChap: Chapter) => {
    const updated = folders.map(f => {
      if (f.id === activeFolderId) {
        const updatedChaptersList = f.chapters.map(c => c.id === updatedChap.id ? updatedChap : c);
        return { ...f, chapters: updatedChaptersList };
      }
      return f;
    });
    setFolders(updated);
  };

  // Add Chapter (Manual)
  const handleCreateChapter = () => {
    if (!newChapTitle.trim()) {
      alert("Judul bab tidak boleh kosong.");
      return;
    }
    const nextIdx = (activeFolder?.chapters.length || 0) + 1;
    const newChap: Chapter = {
      id: "chap-" + Math.random().toString(),
      index: nextIdx,
      title: newChapTitle,
      prompt: newChapPrompt,
      content: "",
      targetLength: 3000
    };
    const updatedFolders = folders.map(f => {
      if (f.id === activeFolderId) {
        return { ...f, chapters: [...f.chapters, newChap] };
      }
      return f;
    });
    setFolders(updatedFolders);
    setActiveChapterId(newChap.id);
    setIsCreatingChapter(false);
    setNewChapTitle("");
    setNewChapPrompt("");
    setActiveTab("chapters");
  };

  // Add Next Chapter from suggested option (AI suggestion integration)
  const handleAddNextChapterSuggested = (title: string, prompt: string) => {
    const nextIdx = (activeFolder?.chapters.length || 0) + 1;
    const newChap: Chapter = {
      id: "chap-" + Math.random().toString(),
      index: nextIdx,
      title: title,
      prompt: prompt,
      content: "",
      targetLength: 3000
    };
    const updatedFolders = folders.map(f => {
      if (f.id === activeFolderId) {
        return { ...f, chapters: [...f.chapters, newChap] };
      }
      return f;
    });
    setFolders(updatedFolders);
    setActiveChapterId(newChap.id);
    setActiveTab("chapters");
  };

  // Trigger export of selected novel project
  const handleExportFullNovelMarkdown = () => {
    if (!activeFolder) return;
    let text = `# ${activeFolder.title}\n\n`;
    text += `**Deskripsi**: ${activeFolder.description}\n`;
    text += `**Genre**: ${activeFolder.genre.toUpperCase()}\n\n`;
    text += `## SILSILAH TOKOH & CHARACTERS BUILDER\n\n`;
    activeFolder.characters.forEach(c => {
      text += `### ${c.fullName} (${c.age}, ${c.profession})\n`;
      text += `- Sifat: ${c.personality}\n`;
      text += `- Kebiasaan: ${c.habits}\n`;
      text += `- Backstory: ${c.backstory}\n`;
      text += `- Rekomendasi Visual: ${c.visualDetails}\n\n`;
    });
    text += `\n## MANUSKRIP CHAPTER NOVEL\n\n`;
    activeFolder.chapters.forEach(ch => {
      text += `# Bab ${ch.index}: ${ch.title}\n\n`;
      text += `${ch.content}\n\n---\n\n`;
    });

    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `MANUSKRIP_PENUH_${activeFolder.title.replace(/\s+/g, "_")}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Header Bar */}
      <header className="border-b border-indigo-100/80 bg-white px-4 sm:px-6 py-3.5 flex items-center justify-between z-20 shadow-xs relative overflow-hidden">
        {/* Subtle top creative accent line */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-indigo-500 via-pink-500 via-amber-400 to-emerald-500" />
        
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Menu Button for Mobile Screens */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden p-2 hover:bg-indigo-50 border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 transition cursor-pointer shrink-0"
            title="Buka Navigasi"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="w-8 h-8 sm:w-9.5 sm:h-9.5 rounded-xl bg-gradient-to-tr from-indigo-600 via-pink-500 to-amber-500 flex items-center justify-center shadow-lg hover:rotate-6 transition duration-300 shrink-0">
            <Feather className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm sm:text-lg font-black tracking-widest bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent font-sans">GHINAVELIST</h1>
            <p className="text-[7.5px] sm:text-[9.5px] text-slate-400 uppercase tracking-widest font-bold leading-none flex items-center gap-1">
              <span>Workspace</span>
              <span className="text-pink-500 font-extrabold">•</span>
              <span className="text-indigo-500">Creative Brain</span>
            </p>
          </div>
        </div>

        {/* Read Options themes / Modes setting */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs">
          
          {/* Aesthetic Reader Themes selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 sm:p-1 border border-slate-200 rounded-lg">
            <span className="hidden lg:inline-block text-[9px] uppercase font-bold text-slate-400 pl-2 pr-1 font-sans">Aesthetic Read:</span>
            <button
              onClick={() => setReadingTheme("editorial")}
              className={`px-2 sm:px-3 py-1 rounded-md text-[9px] sm:text-[10px] transition font-bold ${
                readingTheme === "editorial" ? "bg-white text-slate-900 shadow-sm border border-slate-200/50" : "text-slate-500 hover:text-slate-900"
              }`}
              title="Classic Editorial Paper"
            >
              Paper
            </button>
            <button
              onClick={() => setReadingTheme("obsidian")}
              className={`px-2 sm:px-3 py-1 rounded-md text-[9px] sm:text-[10px] transition font-bold ${
                readingTheme === "obsidian" ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"
              }`}
              title="Deep Ink Dark"
            >
              Ink
            </button>
            <button
              onClick={() => setReadingTheme("manuscript")}
              className={`px-2 sm:px-3 py-1 rounded-md text-[9px] sm:text-[10px] transition font-bold ${
                readingTheme === "manuscript" ? "bg-[#e2d5bd] text-amber-950 shadow-sm" : "text-slate-400 hover:text-slate-700"
              }`}
              title="Vintage Typewriter Sepia"
            >
              Retro
            </button>
          </div>

          <button
            onClick={() => setIsAiSettingsOpen(true)}
            className="flex items-center gap-1.5 py-1.5 px-2.5 sm:px-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg transition duration-150 text-[10px] sm:text-[11px] font-bold cursor-pointer shadow-sm"
            title="Pengaturan Kunci API Gemini"
          >
            <Settings className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Setelan AI</span>
          </button>

          <button
            onClick={handleExportFullNovelMarkdown}
            className="flex items-center gap-1.5 py-1.5 px-2.5 sm:px-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition duration-150 text-[10px] sm:text-[11px] font-bold cursor-pointer shadow-sm"
            title="Download Full Manuskrip MD"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Unduh Manuskrip</span>
          </button>
        </div>
      </header>

      {/* Main Container Workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Backdrop overlay for mobile drawer */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/40 md:hidden z-30 transition-opacity" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Left Side: Novel Project Folders list and Chapters sidebar list (Responsive Slide Drawer on Mobile) */}
        <aside className={`fixed md:relative inset-y-0 left-0 z-40 flex flex-col w-80 bg-white border-r border-slate-200 h-full transition-transform duration-300 ease-in-out shrink-0 ${
          isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0 md:shadow-xs"
        }`}>
          
          {/* Novel Selector Folder Section */}
          <div className="p-4 border-b border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">Katalog Proyek Novel</span>
              <button
                onClick={() => {
                  setIsCreatingFolder(true);
                  setIsSidebarOpen(false);
                }}
                className="p-1.5 hover:bg-slate-50 border border-slate-200 rounded-lg text-slate-600 hover:text-slate-950 transition cursor-pointer"
                title="Buka Proyek Baru"
              >
                <FolderPlus className="w-4 h-4" />
              </button>
            </div>

            {/* Folders List */}
            <div className="space-y-2">
              {folders.map(f => {
                // Determine colorful borders and tag colors for different genres
                let genreTagClass = "bg-slate-100 text-slate-700 border-slate-200";
                let selectBorderColor = "border-l-indigo-600";
                
                switch (f.genre?.toLowerCase()) {
                  case "thriller":
                    genreTagClass = "bg-red-50 text-red-600 border-red-200";
                    selectBorderColor = "border-l-rose-600";
                    break;
                  case "romance":
                    genreTagClass = "bg-pink-50 text-pink-600 border-pink-200";
                    selectBorderColor = "border-l-pink-500";
                    break;
                  case "action":
                    genreTagClass = "bg-amber-50 text-amber-700 border-amber-200";
                    selectBorderColor = "border-l-amber-500";
                    break;
                  case "sci-fi":
                    genreTagClass = "bg-purple-50 text-purple-600 border-purple-250";
                    selectBorderColor = "border-l-purple-600";
                    break;
                  case "teenlit":
                    genreTagClass = "bg-sky-50 text-sky-700 border-sky-200";
                    selectBorderColor = "border-l-sky-500";
                    break;
                  case "drama":
                    genreTagClass = "bg-emerald-50 text-emerald-700 border-emerald-200";
                    selectBorderColor = "border-l-emerald-600";
                    break;
                }

                return (
                  <div 
                    key={f.id}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all duration-200 relative group ${
                      f.id === activeFolderId 
                        ? `bg-slate-50 border-slate-350 text-slate-900 shadow-md border-l-4 ${selectBorderColor}` 
                        : "bg-transparent border-slate-100 hover:bg-slate-50/70 text-slate-500 hover:border-slate-200"
                    }`}
                    onClick={() => {
                      setActiveFolderId(f.id);
                      setActiveChapterId(f.chapters[0]?.id || "");
                      setIsSidebarOpen(false); // Close sidebar on selection
                    }}
                  >
                    <div className="flex items-start gap-2.5">
                      <Folder className={`w-4 .5 h-4.5 mt-0.5 shrink-0 ${f.id === activeFolderId ? "text-indigo-600" : "text-slate-400"}`} />
                      <div className="space-y-1.5 pragmatist-truncate">
                        <h3 className="font-bold text-xs leading-tight text-slate-800 group-hover:text-slate-950">{f.title}</h3>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[8px] uppercase font-extrabold px-1.5 py-0.5 rounded border ${genreTagClass}`}>
                            {f.genre}
                          </span>
                          <span className="text-[9px] font-bold text-slate-400 font-mono">
                            {f.chapters.length} Bab
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Delete button only shown on hover and if select project is active */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteFolder(f.id, f.title);
                      }}
                      className="absolute right-2.5 top-2.5 p-1 bg-white border border-slate-200 rounded text-slate-400 hover:text-red-600 hover:border-red-200 opacity-0 group-hover:opacity-100 transition duration-150 shadow-sm cursor-pointer z-10"
                      title="Hapus proyek"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sub Navigation (TABS within active Novel project) */}
          <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 grid grid-cols-4 gap-1.5 shadow-xs">
            <button
              onClick={() => {
                setActiveTab('chapters');
                setIsSidebarOpen(false);
              }}
              className={`py-2 px-1 rounded-xl text-[10px] uppercase font-bold tracking-wider text-center transition-all duration-200 cursor-pointer ${
                activeTab === 'chapters' 
                  ? "bg-indigo-600 text-white shadow-md font-extrabold border border-indigo-600" 
                  : "text-slate-500 hover:text-indigo-600 hover:bg-slate-100"
              }`}
            >
              Prosa
            </button>
            <button
              onClick={() => {
                setActiveTab('characters');
                setIsSidebarOpen(false);
              }}
              className={`py-2 px-1 rounded-xl text-[10px] uppercase font-bold tracking-wider text-center transition-all duration-200 cursor-pointer ${
                activeTab === 'characters' 
                  ? "bg-amber-500 text-white shadow-md font-extrabold border border-amber-500" 
                  : "text-slate-500 hover:text-amber-600 hover:bg-slate-100"
              }`}
            >
              Tokoh
            </button>
            <button
              onClick={() => {
                setActiveTab('research');
                setIsSidebarOpen(false);
              }}
              className={`py-2 px-1 rounded-xl text-[10px] uppercase font-bold tracking-wider text-center transition-all duration-200 cursor-pointer ${
                activeTab === 'research' 
                  ? "bg-emerald-600 text-white shadow-md font-extrabold border border-emerald-600" 
                  : "text-slate-500 hover:text-emerald-700 hover:bg-slate-100"
              }`}
            >
              Riset
            </button>
            <button
              onClick={() => {
                setActiveTab('tips');
                setIsSidebarOpen(false);
              }}
              className={`py-2 px-1 rounded-xl text-[10px] uppercase font-bold tracking-wider text-center transition-all duration-200 cursor-pointer ${
                activeTab === 'tips' 
                  ? "bg-rose-500 text-white shadow-md font-extrabold border border-rose-500" 
                  : "text-slate-500 hover:text-rose-600 hover:bg-slate-100"
              }`}
            >
              Tips
            </button>
          </div>

          {/* Chapters Navigation List (Only shows when active Tab is 'chapters') */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'chapters' ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Daftar Bab / Chapter</span>
                  <button
                    onClick={() => {
                      setIsCreatingChapter(true);
                      setIsSidebarOpen(false);
                    }}
                    className="flex items-center gap-1 py-1 px-2.5 bg-slate-900 hover:bg-slate-850 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition cursor-pointer shadow-sm"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Bab Baru</span>
                  </button>
                </div>

                <div className="space-y-1.5">
                  {activeFolder?.chapters.map((ch) => (
                    <div
                      key={ch.id}
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`p-3 rounded-lg border text-left cursor-pointer transition duration-150 ${
                        activeChapterId === ch.id
                          ? "bg-slate-50 border-slate-300 text-slate-900 shadow-xs"
                          : "bg-transparent border-transparent hover:bg-slate-50/40 text-slate-500"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-[9px] uppercase font-bold tracking-wider font-mono text-indigo-600">
                          Bab {ch.index}
                        </span>
                        {ch.content ? (
                          <span className="text-[8px] bg-emerald-50 border border-emerald-250 text-emerald-700 px-1.5 py-0.2 rounded font-mono font-medium">Drafted</span>
                        ) : (
                          <span className="text-[8px] bg-slate-100 border border-slate-200 text-slate-500 px-1.5 py-0.2 rounded font-mono">Kosong</span>
                        )}
                      </div>
                      <h4 className="text-xs font-semibold leading-tight pr-2 truncate text-slate-800">{ch.title}</h4>
                      {ch.likingPercentage && (
                        <div className="flex items-center gap-1.5 mt-1.5 text-[9px] text-slate-400 font-mono">
                          <span>Pembaca: <strong className="text-slate-600">{ch.likingPercentage}%</strong></span>
                          <span>•</span>
                          <span>Riset: <strong className="text-teal-600">{ch.researchValidation?.realismScore || 0}%</strong></span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3.5 pr-1">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Acuan Karakter Aktif</span>
                {activeFolder?.characters.map((char) => (
                  <div key={char.id} className="p-3 bg-white border border-slate-200 rounded-lg space-y-1.5 shadow-xs">
                    <div className="flex items-center gap-2 text-xs text-slate-800 font-semibold truncate">
                      <div className="w-5 h-5 rounded-full bg-slate-900 flex items-center justify-center text-[10px] font-bold text-white">
                        {char.fullName.charAt(0)}
                      </div>
                      <span>{char.fullName}</span>
                    </div>
                    <p className="text-[9px] text-slate-500 italic line-clamp-2 leading-relaxed">"{char.personality}"</p>
                    <p className="text-[9px] text-slate-400 font-mono">Profesi: {char.profession}</p>
                  </div>
                ))}
                {activeFolder?.characters.length === 0 && (
                  <p className="text-[11px] text-slate-400 italic font-sans">Belum ada silsilah tokoh. Klik tab 'Tokoh' di atas untuk merangkum karakter.</p>
                )}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-200 text-[10px] text-slate-400 font-mono text-center space-y-0.5 bg-slate-50">
            <div>GHINAVELIST v1.4.2 "Opus"</div>
            <div>Berdasarkan NYT Best Seller Formulations</div>
          </div>
        </aside>

        {/* Center Canvas Workspace Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 p-5 sm:p-7 relative shadow-inner">
          
          {/* Active Navigation Workspace Switcher */}
          {activeTab === 'chapters' && activeChapter && (
            <ChapterEditor
              novelTitle={activeFolder?.title}
              genre={activeFolder?.genre}
              chapter={activeChapter}
              characters={activeFolder?.characters || []}
              completedChapters={activeFolder?.chapters || []}
              onSaveChapter={handleSaveChapter}
              onAddNextChapterSuggested={handleAddNextChapterSuggested}
              readingTheme={readingTheme}
            />
          )}

          {activeTab === 'chapters' && !activeChapter && (
            <div className="flex flex-col items-center justify-center h-full py-20 text-center">
              <Compass className="w-10 h-10 text-slate-300 mb-2 mt-4" />
              <h3 className="font-sans font-bold text-slate-400 uppercase tracking-widest text-xs">Belum ada Bab Terpilih</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1">Gunakan panel kiri untuk membuat bab baru atau pilih draf yang ada untuk memulai menyunting.</p>
            </div>
          )}

          {activeTab === 'characters' && (
            <CharacterBuilder
              characters={activeFolder?.characters || []}
              novelGenre={activeFolder?.genre || "thriller"}
              onSaveCharacters={handleSaveCharacters}
            />
          )}

          {activeTab === 'research' && (
            <div className="max-w-3xl mx-auto">
              <ResearchPanel />
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="max-w-3xl mx-auto">
              <WritingTips />
            </div>
          )}

        </main>
      </div>

      {/* MODAL: Creative "New Novel Folder" creation - requirement #2 */}
      {isCreatingFolder && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <FolderPlus className="w-4 h-4 text-slate-800" />
                <span>Buka Proyek Novel Baru</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">Folder khusus ini akan merawat cerita agar tidak tercampur dengan novel lainnya.</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Judul Novel Proyek *</label>
                <input
                  type="text"
                  placeholder="misal: Kereta Berdarah di Bandung, Labirin Kosmik"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Genre Utama Cerita</label>
                <select
                  value={newGenre}
                  onChange={(e) => setNewGenre(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition"
                >
                  <option value="thriller">Thriller / Misteri Mencekam (Detektif & Kejahatan)</option>
                  <option value="romance">Romansa / Drama Emosional (Percintaan & Melodrama)</option>
                  <option value="action">Action / Petualangan Seru (Aksi & Pertikaian)</option>
                  <option value="sci-fi">Sci-Fi / Spekulasi Kuantum (Masa Depan & Luar Angkasa)</option>
                  <option value="teenlit">Teenlit / Dunia Remaja (Sekolah & Kedewasaan)</option>
                  <option value="drama">Drama / Kehidupan Umum (Sosial & Silsilah)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Sinopsis Singkat / Logline</label>
                <textarea
                  rows={3}
                  placeholder="Ceritakan gambaran besar konflik utama novel ini..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsCreatingFolder(false)}
                className="px-4 py-2 hover:bg-slate-50 text-slate-600 font-semibold rounded-lg text-xs transition border border-transparent hover:border-slate-200"
              >
                Batal
              </button>
              <button
                onClick={handleCreateFolder}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition shadow"
              >
                Buat Folder & Mulai Menulis
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Creative "New Chapter" manual creation */}
      {isCreatingChapter && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-slate-800" />
                <span>Tambah Bab Baru</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">Ukur target alur bab untuk draf berikutnya.</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Judul Bab Baru *</label>
                <input
                  type="text"
                  placeholder="misal: Di Balik Tirai Kegelapan, Bisikan Rahasia"
                  value={newChapTitle}
                  onChange={(e) => setNewChapTitle(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Draf Pemicu Alur Kasar (Opsional)</label>
                <textarea
                  rows={3}
                  placeholder="Tulis premis kasar kejadian bab ini..."
                  value={newChapPrompt}
                  onChange={(e) => setNewChapPrompt(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 outline-none focus:border-slate-400 focus:bg-white transition"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsCreatingChapter(false)}
                className="px-4 py-2 hover:bg-slate-50 text-slate-600 font-semibold rounded-lg text-xs transition border border-transparent hover:border-slate-200"
              >
                Batal
              </button>
              <button
                onClick={handleCreateChapter}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition shadow"
              >
                Tambahkan Bab
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Standalone Gemini API Control Center - Luxury Minimalist */}
      {isAiSettingsOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#FAF8F5] border border-stone-200 rounded-2xl p-6 md:p-8 max-w-lg w-full space-y-6 shadow-2xl relative overflow-hidden">
            {/* Elegant luxury top trim line */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200" />
            
            <div className="flex items-start justify-between border-b border-stone-200 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900 tracking-tight flex items-center gap-2">
                  <Feather className="w-5 h-5 text-amber-600" />
                  <span>AI Creative Engine Control</span>
                </h3>
                <p className="text-xs text-stone-400 mt-1 font-sans font-medium">Sambungkan kunci API Anda secara langsung untuk draf super kaya atau deploy static.</p>
              </div>
              <button 
                onClick={() => setIsAiSettingsOpen(false)}
                className="text-stone-400 hover:text-stone-900 p-1.5 hover:bg-stone-100 rounded-lg transition shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 font-sans text-xs text-stone-700">
              {/* Connection status diagnostics list */}
              <div className="bg-white rounded-xl p-4 border border-stone-200/60 space-y-2.5">
                <span className="block text-[10px] font-bold text-stone-400 uppercase tracking-widest">Status Jaringan Prosa</span>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-stone-500">Tipe Koneksi:</span>
                  <span className="text-stone-800">Cepat & Aman</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-stone-500">Kunci Standalone Aktif:</span>
                  <span className="flex items-center gap-1.5">
                    {hasSavedApiKey() ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-emerald-700">Tersimpan di Browser</span>
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-stone-500 text-[10px]">Server Default / Mode Static</span>
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* API Key Form */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-widest">Kunci API Gemini Anda</label>
                <div className="relative">
                  <input
                    type={showKey ? "text" : "password"}
                    placeholder="Masukkan Gemini API Key (AIzaSy...)"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    className="w-full text-xs bg-white border border-stone-200 rounded-xl p-3.5 pr-24 text-stone-800 outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-450 transition font-mono"
                  />
                  <div className="absolute right-2 top-2.5 flex items-center">
                    <button
                      type="button"
                      onClick={() => setShowKey(!showKey)}
                      className="px-2 py-1.5 hover:bg-stone-100 border border-stone-200 rounded-lg text-[9px] font-bold text-stone-600 transition tracking-wide cursor-pointer uppercase"
                    >
                      {showKey ? "Sembunyikan" : "Intip"}
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-stone-400 leading-normal">
                  * Kunci Anda disimpan dengan aman dan **hanya di memori lokal peramban Anda** sendiri (`localStorage`). Kunci ini digunakan secara langsung oleh peramban Anda tanpa melalui pihak ketiga mana pun.
                </p>
              </div>

              {/* Author's Core Rules & Reminders based on James Scott Bell's best selling systems */}
              <div className="bg-[#FAF8F5]/80 rounded-xl p-4 border border-stone-200/50 space-y-2">
                <span className="block text-[10px] font-bold text-amber-700 uppercase tracking-widest">Panduan Master Novelis</span>
                <ul className="list-disc pl-4 space-y-1.5 text-stone-600 text-[11px] font-medium leading-relaxed">
                  <li><strong>LOCK System</strong>: Pastikan setiap Bab mengandung <em>Lead, Obstacle, Character, & Killer Confrontation</em>.</li>
                  <li><strong>Tensi Konflik Tinggi</strong>: Jangan beri kenyamanan berlebih pada tokoh; buat hambatan makin runcing.</li>
                  <li><strong>Gaya Bahas & Show-Don't-Tell</strong>: Hindari kalimat pasif kaku. Ilustrasikan gerakan tubuh dan panca indra.</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={() => {
                  saveApiKey("");
                  setApiKeyInput("");
                  alert("Kunci API dicabut.");
                }}
                className="text-[10px] font-bold text-red-600 hover:text-red-700 uppercase tracking-widest cursor-pointer hover:underline"
              >
                Hapus Kunci
              </button>
              
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAiSettingsOpen(false)}
                  className="px-4 py-2 hover:bg-stone-100 border border-transparent hover:border-stone-200 text-stone-650 font-bold rounded-xl text-xs transition duration-150 cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    saveApiKey(apiKeyInput);
                    alert("Kunci API berhasil disimpan! Workspace siap beroperasi penuh.");
                    setIsAiSettingsOpen(false);
                  }}
                  className="px-5 py-2.5 bg-stone-900 hover:bg-stone-850 text-white font-bold rounded-xl text-xs transition duration-150 cursor-pointer shadow-md"
                >
                  Simpan Kunci
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
