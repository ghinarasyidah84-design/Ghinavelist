import React, { useState } from "react";
import { Character } from "../types";
import { User, Sparkles, Plus, Trash2, Edit2, Check, X, Shield, Briefcase, Heart, Fingerprint, RefreshCw, Camera } from "lucide-react";
import { generateCharacterProfile } from "../utils/aiClient";

interface CharacterBuilderProps {
  characters: Character[];
  novelGenre: string;
  onSaveCharacters: (updated: Character[]) => void;
}

export default function CharacterBuilder({ characters, novelGenre, onSaveCharacters }: CharacterBuilderProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loadingAi, setLoadingAi] = useState(false);

  // Form State
  const [formName, setFormName] = useState("");
  const [formAge, setFormAge] = useState("");
  const [formProfession, setFormProfession] = useState("");
  const [formPersonality, setFormPersonality] = useState("");
  const [formHabits, setFormHabits] = useState("");
  const [formBackstory, setFormBackstory] = useState("");
  const [formHobbies, setFormHobbies] = useState("");
  const [formVisual, setFormVisual] = useState("");
  const [formAvatar, setFormAvatar] = useState("");

  const resetForm = () => {
    setFormName("");
    setFormAge("");
    setFormProfession("");
    setFormPersonality("");
    setFormHabits("");
    setFormBackstory("");
    setFormHobbies("");
    setFormVisual("");
    setFormAvatar("");
  };

  const handleStartAdd = () => {
    resetForm();
    setIsAdding(true);
    setEditingId(null);
  };

  const handleStartEdit = (char: Character) => {
    setEditingId(char.id);
    setIsAdding(false);
    setFormName(char.fullName);
    setFormAge(char.age);
    setFormProfession(char.profession);
    setFormPersonality(char.personality);
    setFormHabits(char.habits);
    setFormBackstory(char.backstory);
    setFormHobbies(char.hobbies);
    setFormVisual(char.visualDetails);
    setFormAvatar(char.avatarUrl || "");
  };

  const handleCancel = () => {
    resetForm();
    setIsAdding(false);
    setEditingId(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!formName.trim()) return;

    const newChar: Character = {
      id: editingId || Math.random().toString(),
      fullName: formName,
      age: formAge,
      profession: formProfession,
      personality: formPersonality,
      habits: formHabits,
      backstory: formBackstory,
      hobbies: formHobbies,
      visualDetails: formVisual,
      avatarUrl: formAvatar
    };

    let updatedList: Character[];
    if (editingId) {
      updatedList = characters.map(c => c.id === editingId ? newChar : c);
    } else {
      updatedList = [...characters, newChar];
    }

    onSaveCharacters(updatedList);
    handleCancel();
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Hapus character "${name}"? Ini akan menghilangkan acuan silsilah tokoh.`)) {
      const updated = characters.filter(c => c.id !== id);
      onSaveCharacters(updated);
    }
  };

  // call the backend endpoint or direct client-side fallback
  const handleAutoRecommend = async () => {
    if (!formName.trim()) {
      alert("Tolong masukkan nama karakter terlebih dahulu agar AI bisa mendeduksi profil silsilah!");
      return;
    }

    setLoadingAi(true);
    try {
      const data = await generateCharacterProfile({
        fullName: formName,
        age: formAge,
        profession: formProfession,
        personality: formPersonality,
        genre: novelGenre
      });

      setFormBackstory(data.backstory || "");
      setFormHabits(data.habits || "");
      setFormHobbies(data.hobbies || "");
      setFormVisual(data.visualDetails || "");
    } catch (err) {
      alert("Gagal memanggil asisten AI. Pastikan API Key di panel Secrets benar.");
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section with trigger to add */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-850 flex items-center gap-2">
            <User className="w-5 h-5 text-indigo-600" />
            <span>Character & Backstory Builder</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Kelola bibit silsilah tokoh agar alur novel tetap konsisten dan matang.</p>
        </div>
        {!isAdding && !editingId && (
          <button
            onClick={handleStartAdd}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-850 text-white font-bold rounded-lg text-xs transition duration-150 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tokoh Baru</span>
          </button>
        )}
      </div>

      {/* Form Area - Shown when adding or editing */}
      {(isAdding || editingId) && (
        <div id="character-form" className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{editingId ? "Edit Profil Karakter" : "Buat Profil Karakter Baru"}</span>
            </h3>
            <button
              onClick={handleAutoRecommend}
              disabled={loadingAi || !formName}
              className="flex items-center gap-1.5 py-1 px-3 bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200 text-indigo-750 disabled:opacity-40 rounded-lg text-[10px] uppercase font-bold tracking-wider transition duration-150 cursor-pointer"
            >
              {loadingAi ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Dekomposisi Profil...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Rekomendasi Profil & Visual</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Foto Tokoh Upload */}
            <div className="flex flex-col items-center justify-center border border-dashed border-slate-200 hover:border-slate-350 rounded-xl p-4 bg-slate-50/50 hover:bg-slate-50 transition cursor-pointer relative group text-center min-h-[140px] md:h-full">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                title="Pilih foto profil"
              />
              {formAvatar ? (
                <div className="relative z-0">
                  <img
                    src={formAvatar}
                    alt="Upload preview"
                    className="w-20 h-20 rounded-full object-cover border border-slate-300 shadow-md group-hover:opacity-75 transition mx-auto"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFormAvatar("");
                    }}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 shadow-xs hover:bg-red-650 transition z-20 cursor-pointer"
                    title="Hapus Foto"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <p className="text-[10px] text-slate-500 mt-2 font-semibold">Ganti Foto Tokoh</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-hover:scale-105 transition duration-150 mx-auto">
                    <Camera className="w-5 h-5 text-slate-500" />
                  </div>
                  <span className="text-[10px] text-slate-650 font-bold uppercase tracking-wider mt-2.5">Foto Tokoh</span>
                  <span className="text-[9px] text-slate-400 mt-0.5">Drag & drop / klik</span>
                </div>
              )}
            </div>

            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Nama Lengkap Tokoh *</label>
                <input
                  type="text"
                  placeholder="misal: Raditya Pratama, Elara Vance"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Usia / Umur</label>
                  <input
                    type="text"
                    placeholder="misal: 28 tahun"
                    value={formAge}
                    onChange={(e) => setFormAge(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Profesi / Pekerjaan</label>
                  <input
                    type="text"
                    placeholder="misal: Dokter Forensik, Detektif"
                    value={formProfession}
                    onChange={(e) => setFormProfession(e.target.value)}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Kepribadian & Sifat Utama</label>
            <input
              type="text"
              placeholder="misal: Introvert, logis, memiliki trauma masa lalu, selalu waspada"
              value={formPersonality}
              onChange={(e) => setFormPersonality(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Kebiasaan Unik (Quirks / Habits)</label>
              <input
                type="text"
                placeholder="misal: Mengetuk jari dengan sandi morse saat bingung"
                value={formHabits}
                onChange={(e) => setFormHabits(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Hobi / Keseharian</label>
              <input
                type="text"
                placeholder="misal: Mengoleksi jam saku kuno, bermain catur offline"
                value={formHobbies}
                onChange={(e) => setFormHobbies(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Silsilah Keluarga & Backstory Utama</label>
            <textarea
              rows={3}
              placeholder="Ceritakan sejarah hidupnya, silsilah keluarga bangsawan, masa kecil, atau rahasia yang ia sembunyikan rapat-rapat..."
              value={formBackstory}
              onChange={(e) => setFormBackstory(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition font-sans"
            />
          </div>

          <div>
             <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Rekomendasi Deskripsi Visual (Detils Pakaian, Sorot Mata, Benda Signature)</label>
            <textarea
              rows={2}
              placeholder="Mata kelabu tajam, mantel wol panjang hitam dengan noda tinta di lengan, memegang koin perunggu keberuntungan..."
              value={formVisual}
              onChange={(e) => setFormVisual(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:ring-1 focus:ring-slate-300 focus:border-slate-350 focus:bg-white transition font-sans"
            />
          </div>

          <div className="flex items-center gap-2 justify-end pt-3.5 border-t border-slate-100">
            <button
              onClick={handleCancel}
              className="flex items-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold rounded-lg text-xs transition duration-150 cursor-pointer border border-transparent hover:border-slate-200"
            >
              <X className="w-4 h-4" />
              <span>Batal</span>
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition duration-150 cursor-pointer shadow-sm"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Profil</span>
            </button>
          </div>
        </div>
      )}

      {/* Listing Area */}
      {characters.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-slate-200 rounded-2xl bg-white text-center shadow-xs">
          <User className="w-8 h-8 text-slate-400 mb-2" />
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Belum Ada Tokoh yang Dirawat</h4>
          <p className="text-xs text-slate-500 max-w-sm font-medium">Tulis silsilah dan data karakter pertama Anda agar AI bisa menyesuaikan dialog bab dengan sangat realistis.</p>
          <button
            onClick={handleStartAdd}
            className="mt-4 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition duration-150 cursor-pointer shadow-sm"
          >
            Mulai Builder Tokoh
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {characters.map((char) => (
            <div
              key={char.id}
              className="bg-white border border-slate-200 text-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-350 transition duration-150 shadow-xs relative group"
            >
              {/* Card Title & Badges */}
              <div>
                <div className="flex items-start justify-between mb-3.5">
                  <div className="flex items-center gap-2.5">
                    {char.avatarUrl ? (
                      <img 
                        src={char.avatarUrl} 
                        alt={char.fullName} 
                        className="w-12 h-12 rounded-full border border-slate-200 object-cover shrink-0" 
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-extrabold text-sm uppercase shrink-0">
                        {char.fullName.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm leading-tight">{char.fullName}</h3>
                      <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500 font-semibold">
                        <span className="bg-slate-50 px-2 py-0.5 border border-slate-150 rounded-full font-bold">{char.age || "Umur N/A"}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5 text-slate-500"><Briefcase className="w-2.5 h-2.5 text-slate-400" /> {char.profession || "N/A"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-0.5 bg-slate-50 p-1 border border-slate-200/60 rounded-lg">
                    <button
                      onClick={() => handleStartEdit(char)}
                      className="p-1 text-slate-500 hover:text-indigo-600 rounded-md hover:bg-white transition"
                      title="Edit Tokoh"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(char.id, char.fullName)}
                      className="p-1 text-slate-500 hover:text-red-600 rounded-md hover:bg-white transition"
                      title="Hapus Tokoh"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Profile Grid Detail */}
                <div className="space-y-3.5 text-xs">
                  {char.personality && (
                    <div>
                      <span className="block text-[9px] font-bold text-indigo-600 uppercase tracking-widest mb-0.5">Sifat & Sifat Introspektif</span>
                      <p className="text-slate-600 italic font-medium">"{char.personality}"</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 pb-1">
                    {char.habits && (
                      <div className="bg-slate-50/50 p-2.5 rounded-xl border border-slate-200/70">
                        <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5">
                          <Fingerprint className="w-3 h-3 text-emerald-600" /> Kebiasaan (Quirk)
                        </span>
                        <p className="text-slate-650 text-[11px] leading-tight font-medium">{char.habits}</p>
                      </div>
                    )}
                    {char.hobbies && (
                      <div className="bg-slate-50/50 p-2.5 rounded-xl border border-slate-200/70">
                        <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5">
                          <Heart className="w-3 h-3 text-red-500" /> Hobi Harian
                        </span>
                        <p className="text-slate-650 text-[11px] leading-tight font-medium">{char.hobbies}</p>
                      </div>
                    )}
                  </div>

                  {char.backstory && (
                    <div className="border-t border-slate-100 pt-2.5">
                      <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                        <Shield className="w-3 h-3 text-indigo-600" /> Silsilah & Backstory Alur
                      </span>
                      <p className="text-slate-650 text-[11px] leading-relaxed line-clamp-3 hover:line-clamp-none transition-all cursor-pointer font-medium">
                        {char.backstory}
                      </p>
                    </div>
                  )}

                  {char.visualDetails && (
                    <div className="border-t border-slate-100 pt-2.5">
                      <span className="block text-[9px] font-bold text-amber-600 uppercase tracking-wider mb-1">Rekomendasi Fisik / Visual (AI)</span>
                      <p className="text-slate-650 text-[10.5px] leading-relaxed italic bg-amber-50/40 p-2 border border-amber-100/50 rounded-lg">
                        {char.visualDetails}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
