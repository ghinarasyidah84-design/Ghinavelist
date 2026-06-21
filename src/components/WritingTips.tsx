import React, { useState } from "react";
import { BookOpen, Star, Heart, Users, MessageSquare, Check, ShieldAlert } from "lucide-react";

export default function WritingTips() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tips = [
    {
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
      title: "Perbanyak Membaca & Riset",
      description: "Seperti sutradara film yang harus menonton banyak film, beralihlah ke berbagai karya tulisan. Serap info-info baru dan jangan takut membaca jurnal ilmiah untuk memperkaya detail cerita fiksi Anda.",
      checklist: [
        "Catat kosa kata eksotis baru.",
        "Baca buku di luar genre favorit Anda.",
        "Gunakan jurnal medis/teknis untuk akurasi plot."
      ]
    },
    {
      icon: <Star className="w-5 h-5 text-amber-500" />,
      title: "Rumus Bercerita Ala Pixar",
      description: "Gunakan formula legendaris Pixar untuk membuat alur mengalir tegang dan konsisten:",
      template: "Pada suatu hari ada [Tokoh]... Setiap hari dia [Kebiasaan]... Hingga suatu hari [Insiden]... Sehingga [Konsekuensi A]... Sehingga [Konsekuensi B]... Lalu akhirnya [Resolusi/Akhir].",
      checklist: [
        "Identifikasi insiden pendorong (inciting incident) bab ini.",
        "Fokus pada konsekuensi domino.",
        "Akhiri dengan cliffhanger halus."
      ]
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      title: "Menulis dengan Hati & Rasa",
      description: "Audience bisa merasakan jika penulis bersemangat. Tulis adegan yang benar-benar Anda nikmati, gunakan perasaan empati saat merancang konflik emosional, dan jangan tergesa-gesa menulis konflik.",
      checklist: [
        "Resapi kesedihan/kemarahan karakter.",
        "Hindari penulisan terburu-buru demi aksi.",
        "Gunakan analogi indra (bau, sentuhan, suhu)."
      ]
    },
    {
      icon: <Users className="w-5 h-5 text-sky-500" />,
      title: "Berempati Dengan Audiens",
      description: "Kenali siapa penikmat karya Anda (misal: pekerja kantoran kota besar yang penat, remaja pencari jati diri). Sesuaikan bahasa agar bisa berbicara ke hati mereka dan menyelami minat mendalam mereka.",
      checklist: [
        "Cocokkan rentang umur tokoh dengan audiens.",
        "Gunakan latar tempat yang dekat secara emosional.",
        "Berikan pesan moral yang tersirat."
      ]
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-emerald-500" />,
      title: "Bicara Natural (Bukan Kaku)",
      description: "Tulisan Anda seharusnya terasa mengalir seperti berbicara langsung kepada teman dekat yang belum pernah tahu tentang kejadian tersebut, namun tetap anggun, indah, dan bebas dari singkatan chat kasual.",
      checklist: [
        "Bicara lantang dialog untuk menguji keluwesan.",
        "Gunakan bahasa tubuh pengiring dialog.",
        "Hindari dialog info-dumping yang membosankan."
      ]
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-fuchsia-500" />,
      title: "Kaidah Kepenulisan (EYD)",
      description: "Penerbit besar sangat menyukai kerapian manuskrip. Perhatikan detail ortografi demi keterbacaan yang sempurna.",
      checklist: [
        "Gunakan huruf miring (italic) untuk batin/monolog dan kata asing.",
        "Dialog harus diawali & diakhiri tanda kutip ganda (\").",
        "Letakkan koma atau titik tepat di dalam tanda kutip.",
        "Hindari penggunaan tanda seru (!) berlebih (maksimal 1 per bab)."
      ]
    }
  ];

  const colors = [
    "bg-indigo-600 text-white border-indigo-600 shadow-md",
    "bg-amber-500 text-white border-amber-500 shadow-md",
    "bg-rose-500 text-white border-rose-500 shadow-md",
    "bg-sky-500 text-white border-sky-500 shadow-md",
    "bg-emerald-600 text-white border-emerald-600 shadow-md",
    "bg-fuchsia-600 text-white border-fuchsia-600 shadow-md"
  ];

  return (
    <div className="bg-white border border-indigo-100 rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <span className="p-1 px-2.5 bg-gradient-to-r from-indigo-500 to-rose-500 text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-xs">
          Best-Seller Coach
        </span>
        <h3 className="font-sans font-bold text-slate-800 text-sm">Panduan Kepenulisan Profesional</h3>
      </div>

      <div className="flex flex-wrap gap-2 mb-4 border-b border-slate-150 pb-3">
        {tips.map((t, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition duration-200 cursor-pointer ${
                isActive
                  ? `${colors[idx]} border`
                  : "border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              {React.cloneElement(t.icon as React.ReactElement, { className: `w-3.5 h-3.5 ${isActive ? "text-white" : ""}` })}
              <span>{t.title.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>

      <div className="p-4 sm:p-5 bg-slate-50/50 rounded-xl border border-slate-200 min-h-[160px] flex flex-col justify-between shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {tips[activeTab].icon}
            <h4 className="text-slate-900 font-bold text-sm">{tips[activeTab].title}</h4>
          </div>
          <p className="text-slate-650 text-xs font-medium leading-relaxed mb-3">
            {tips[activeTab].description}
          </p>

          {tips[activeTab].template && (
            <div className="p-3 mb-3 bg-indigo-50/60 border border-indigo-150 rounded-xl text-indigo-900 text-xs font-sans leading-relaxed font-semibold">
              <strong className="text-indigo-950 font-extrabold block mb-0.5 text-[10px] uppercase tracking-wider">Pola Struktur:</strong> {tips[activeTab].template}
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 pt-3">
          <div className="text-slate-500 text-[9px] uppercase font-bold tracking-widest mb-1.5">
            Checklist Sukses Redaksi
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {tips[activeTab].checklist.map((item, cIdx) => (
              <div key={cIdx} className="flex items-start gap-1.5 text-xs text-slate-600 font-medium">
                <Check className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
