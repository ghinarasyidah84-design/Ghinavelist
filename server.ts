import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase request size limit for rich novel drafts
app.use(express.json({ limit: "15mb" }));

// Initialize Google Gen AI
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// 1. Chapter Generation Route
// Generates professional, highly engaging chapters adhering to NYT best-seller standards, EYD rules, dynamic dialogs, etc.
app.post("/api/generate-chapter", async (req, res) => {
  try {
    const {
      novelTitle,
      chapterTitle,
      chapterIndex,
      chapterPrompt,
      characters,
      targetLength, // range 1000 - 5000 characters
      genre, // thriller, romance, action, sci-fi, teenlit, etc.
      styleTone, // modern, dramatic, formal, light, conversational
      writingGuidelines // boolean or object specifying rules
    } = req.body;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is missing on the server. Please check Settings > Secrets." });
    }

    const charactersContext = (characters || [])
      .map((c: any) => {
        return `- Nama: ${c.fullName || c.name}
  * Umur: ${c.age || 'Tidak diketahui'} | Profesi: ${c.profession || 'Tidak diketahui'}
  * Kepribadian: ${c.personality || '-'} | Kebiasaan: ${c.habits || '-'}
  * Silsilah/Backstory: ${c.backstory || '-'}
  * Hobi: ${c.hobbies || '-'}
  * Rekomendasi Visual: ${c.visualDetails || '-'}`;
      })
      .join("\n");

    const prompt = `Anda adalah novelis legendaris pemenang penghargaan New York Times Best Seller, terkenal dengan penulisan cerita bergenre ${genre} yang sangat rapi, mendalam, kaya emosi, terkesan natural, dan cerdas. 

Tugas Anda adalah menulis draf lengkap untuk Bab ${chapterIndex} dari novel berjudul "${novelTitle || 'Tanpa Judul'}" dengan judul bab "${chapterTitle || 'Bab Baru'}".

Detail Instruksi Penulisan:
1. Target panjang isi bab: kurang lebih ${targetLength || 3000} karakter tulisan (termasuk spasi). Harap kembangkan plot dengan deskriptif, detail, dan tidak terburu-buru.
2. Gaya Penulisan: Bergenre ${genre} dengan nada (tone) yang ${styleTone || "dramatis dan mendalam"}. Buat tulisan ini mengalir alami layaknya berbicara dengan seseorang namun tetap puitis dan profesional (tidak seperti chat kasual yang bersingkat-singkat). Jangan bertele-tele namun kaya akan deskripsi "Show, Don't Tell".
3. Gunakan silsilah dan backstory karakter yang disediakan berikut sebagai acuan konsistensi alur agar cerita tidak melenceng. Pastikan pembawaan karakter sesuai silsilah, umur, kebiasaan, dan sifatnya.
4. Perhatikan dengan sangat cermat tata bahasa, EDY (Ejaan Yang Disempurnakan), penggunaan tanda baca yang tepat (tanda kutip dialog yang rapi, huruf miring untuk monolog batin atau kata asing, tanda tanya/seru yang tidak berlebih, spasi setelah titik/koma). Jangan ada pengolahan kata (wordiness) yang redundan.
5. Gunakan struktur formula penceritaan ala Pixar bila relevan, bangun ketegangan, romansa, atau petualangan selangkah demi selangkah.

Berikut adalah Karakter-Karakter yang terlibat atau menjadi latar belakang bab ini:
${charactersContext || 'Tidak ada spesifikasi karakter khusus.'}

Berikut adalah Instruksi Alur, Dialog, atau Prompt kasar dari User untuk Bab ini (Kembangkan ini menjadi tulisan yang sangat bernilai sastra tinggi):
"${chapterPrompt}"

Harap kembalikan respon dalam struktur JSON dengan format berikut:
{
  "chapterContent": "isi novel lengkap dalam markdown, gunakan paragraf yang tertata, dialog interaktif, huruf miring untuk batin, dll.",
  "styleRecommendations": "3 rekomendasi diksi/kosa kata eksotis, gaya bahasa khusus, atau dialog alternatif berbobot yang bisa mempercantik bab ini selanjutnya.",
  "pixarFormulaUsed": "Bagaimana struktur cerita bab ini dianalisis dengan formula penceritaan Pixar."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chapterContent: { type: Type.STRING },
            styleRecommendations: { type: Type.STRING },
            pixarFormulaUsed: { type: Type.STRING }
          },
          required: ["chapterContent", "styleRecommendations"]
        },
        temperature: 0.85
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    res.json(parsedResponse);
  } catch (err: any) {
    console.error("Error in generate-chapter:", err);
    res.status(500).json({ error: err.message || "Gagal mengenerate bab." });
  }
});

// 2. Reader Liking & Research Validation Route
// Analyzes the chapter text, predicts readers' appeal percentage, provides critiques, and verifies scientific/professional research truthfulness.
app.post("/api/analyze-chapter", async (req, res) => {
  try {
    const { chapterText, chapterPrompt, genre, characters } = req.body;

    if (!chapterText) {
      return res.status(400).json({ error: "Isi bab kosong." });
    }

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is missing on the server." });
    }

    const charactersContext = (characters || []).map((c: any) => `${c.fullName || c.name} (${c.profession || 'Tidak diketahui'})`).join(", ");

    const prompt = `Anda adalah tim Panelis Pembaca Senior dan Ahli Verifikasi Riset Ilmiah/Profesional dari penerbit besar dunia.
Tugas Anda adalah menilai draf bab novel di bawah ini. Anda harus:
1. Memprediksi persentase (0-100%) kecocokan dan seberapa mungkin pembaca dari audiens target menyukai bab ini. Berikan alasan yang sangat kritis dan tajam untuk persentase ini.
2. Melakukan verifikasi fakta/riset mendalam terkait silsilah, pekerjaan, aktivitas ilmiah, atau detail teknis yang dilakukan karakter di bab ini (misal: prosedur forensik detektif, teori fisika untuk sci-fi, terminologi medis dokter, atau detail psikologis). Analisis apakah detail tersebut terasa realistis, logis, dan akurat di dunia nyata. Berikan skor akurasi riset (0-100%) beserta koreksi fakta nyata dan sumber konsep ilmiah jika ada yang keliru/kurang tepat.
3. Berikan saran empati audiens dan perbaikan tanda baca/EYD jika ada kesalahan.

Daftar Karakter: ${charactersContext}
Genre: ${genre || "Drama"}
Prompt Alur Bab: ${chapterPrompt || ""}

Teks Bab:
"""
${chapterText}
"""

Kembalikan respon JSON dalam format berikut:
{
  "likingPercentage": 85,
  "likingExplanation": "Penjelasan mengapa panelis menyukai bab ini, kekuatan emosional, kecocokan audiens.",
  "critiquePoints": [
    "Kelebihan draf ini...",
    "Kelemahan atau hal yang berpotensi membosankan..."
  ],
  "researchValidation": {
    "realismScore": 90,
    "scientificCheck": "Penjelasan apakah riset teknis/pekerjaan karakter di bab ini realistis atau fiktif belaka.",
    "realWorldFacts": "Fakta ilmiah/operasional dunia nyata yang mendukung atau mengoreksi alur di bab ini.",
    "improvementSuggestions": "Cara mengubah dialog atau deskripsi agar risetnya terasa jauh lebih meyakinkan dan profesional."
  },
  "readabilityCheck": "Analisis kerapian tanda baca (EYD, miring, seru, spasi)."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            likingPercentage: { type: Type.INTEGER },
            likingExplanation: { type: Type.STRING },
            critiquePoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            researchValidation: {
              type: Type.OBJECT,
              properties: {
                realismScore: { type: Type.INTEGER },
                scientificCheck: { type: Type.STRING },
                realWorldFacts: { type: Type.STRING },
                improvementSuggestions: { type: Type.STRING }
              },
              required: ["realismScore", "scientificCheck", "realWorldFacts"]
            },
            readabilityCheck: { type: Type.STRING }
          },
          required: ["likingPercentage", "likingExplanation", "critiquePoints", "researchValidation", "readabilityCheck"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    res.json(parsedResponse);
  } catch (err: any) {
    console.error("Error in analyze-chapter:", err);
    res.status(500).json({ error: err.message || "Gagal menganalisis bab." });
  }
});

// 3. Next Chapter Recommendation Route
// Automatically suggests creative path options for the next chapters based on previous events and character constraints.
app.post("/api/recommend-next", async (req, res) => {
  try {
    const { novelTitle, completedChapters, characters, genre } = req.body;

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is missing on the server." });
    }

    const previousSummary = (completedChapters || [])
      .map((ch: any, idx: number) => `Bab ${idx + 1}: ${ch.title} - ${ch.content.substring(0, 300)}...`)
      .join("\n\n");

    const charactersContext = (characters || []).map((c: any) => `- ${c.fullName || c.name} (${c.personality || 'Sifat umum'})`).join("\n");

    const prompt = `Lakukan brainstorming alur sebagai asisten penulis New York Times Best Seller. Berdasarkan novel bergenre ${genre || "Umum"} berjudul "${novelTitle || 'Tanpa Judul'}" yang sejauh ini telah memiliki bab berikut:
${previousSummary || "Belum ada bab yang diselesaikan. Ini adalah awal cerita."}

Daftar karakter:
${charactersContext}

Berikan 3 rekomendasi alternatif alur untuk bab berikutnya (Bab ${(completedChapters?.length || 0) + 1}) agar cerita bergulir semakin seru, emosional, dan tidak terduga.

Kembalikan respon JSON dalam format berikut:
{
  "recommendations": [
    {
      "optionNumber": 1,
      "title": "Judul Bab yang diusulkan",
      "plotDirection": "Deskripsi alur bab ini secara padat dan menarik.",
      "keyDialogue": "Diksi dialog kunci yang sangat berbobot dan menaikkan tensi cerita.",
      "cliffhangerPotential": "Deskripsi potensi ketegangan di akhir bab untuk membuat pembaca tidak sabar membaca bab selanjutnya."
    },
    {
      "optionNumber": 2,
      "title": "Alternatif Judul Kedua",
      "plotDirection": "Deskripsi alur...",
      "keyDialogue": "Kutipan dialog...",
      "cliffhangerPotential": "Ketegangan..."
    },
    {
      "optionNumber": 3,
      "title": "Alternatif Judul Ketiga (Kemungkinan Plot Twist)",
      "plotDirection": "Deskripsi alur...",
      "keyDialogue": "Kutipan dialog...",
      "cliffhangerPotential": "Ketegangan..."
    }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  optionNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  plotDirection: { type: Type.STRING },
                  keyDialogue: { type: Type.STRING },
                  cliffhangerPotential: { type: Type.STRING }
                },
                required: ["optionNumber", "title", "plotDirection", "keyDialogue", "cliffhangerPotential"]
              }
            }
          },
          required: ["recommendations"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    res.json(parsedResponse);
  } catch (err: any) {
    console.error("Error in recommend-next:", err);
    res.status(500).json({ error: err.message || "Gagal merekomendasikan bab berikutnya." });
  }
});

// 4. Research Helper Route
// Assists in retrieving structured facts for high-realism plot devices
app.post("/api/summarize-research", async (req, res) => {
  try {
    const { topic, query } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topik riset tidak boleh kosong." });
    }

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is missing on the server." });
    }

    const prompt = `Anda adalah peneliti forensik, ahli sejarah, ilmuwan, dan konsultan teknis fiksi nomor satu di dunia.
Tugas Anda adalah merangkum topik riset berikutnya agar bisa diadaptasi langsung ke dalam cerita fiksi (novel):
Topik: "${topic}"
Kebutuhan Spesifik: "${query || 'Informasi umum & adaptasi sastra'}"

Buat rangkuman riset mendalam yang sangat akurat, informatif, namun mudah dicerna oleh penulis pemula sekalipun.

Kembalikan respon JSON dalam format berikut:
{
  "summary": "Rangkuman fakta-fakta ilmiah / prosedural / sejarah yang 100% akurat di dunia nyata (ditulis dengan rapi berkelompok).",
  "sources": [
    "Nama Teori/Jurnal/Buku Sejarah referensi...",
    "Prosedur standar kepolisian/medis..."
  ],
  "dialogueSuggestions": [
    "Saran dialog 1 yang terlihat sangat pintar dan alami jika diucapkan oleh karakter profesional.",
    "Saran dialog 2..."
  ],
  "descriptionSuggestions": [
    "Satu paragraf deskripsi novel puitis nan realistis (Show, Don't Tell) menggunakan kosa kata hasil riset ini."
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            sources: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            dialogueSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            descriptionSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "sources", "dialogueSuggestions", "descriptionSuggestions"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    res.json(parsedResponse);
  } catch (err: any) {
    console.error("Error in summarize-research:", err);
    res.status(500).json({ error: err.message || "Gagal mereset topik." });
  }
});

// 5. Intelligent Character profiling and Visual references recommendation
app.post("/api/generate-character-profile", async (req, res) => {
  try {
    const { fullName, age, profession, personality, genre } = req.body;

    if (!fullName) {
      return res.status(400).json({ error: "Nama karakter tidak boleh kosong." });
    }

    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is missing on the server." });
    }

    const prompt = `Anda adalah Ahli Penilai Karakter Novel (Character Profiler) dan desainer kostum/visual fiksi terkemuka.
Berikan kustomisasi profil luar biasa untuk mengembangkan karakter di bawah ini agar terasa unik, berdimensi, dan memiliki ciri khas (quirks) tersendiri untuk novel bergenre ${genre || "drama/umum"}:

Nama Karakter: ${fullName}
Umur: ${age || "Tidak ditentukan"}
Profesi: ${profession || "Tidak ditentukan"}
Sifat Utama: ${personality || "Tidak ditentukan"}

Harap buat rancangan silsilah/backstory, kebiasaan sehari-hari yang unik (habits), hobi yang mencerminkan psikologis mereka, serta rekomendasi deskripsi visual (pakaian, postur, barang signature, sorot mata) yang sangat terperinci dan sinematik.

Kembalikan respon JSON dalam format berikut:
{
  "backstory": "Silsilah keluarga padat, rahasia masa kecil, atau drama silsilah kehidupan yang memicu motivasi utama karakter.",
  "habits": "3 kebiasaan/gerik tubuh unik (quirks) ketika sedang tegang, senang, atau berpikir (misal: memutar cincin perak, mengetuk jari dengan ketukan morse).",
  "hobbies": "Hobi harian yang relevan dengan profesi atau bertolak belakang untuk menambah sisi humanis karakter.",
  "visualDetails": "Deskripsi visual detail: bentuk mata, pakaian ciri khas, satu benda signature yang selalu dibawa, postur tubuh saat berjalan."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            backstory: { type: Type.STRING },
            habits: { type: Type.STRING },
            hobbies: { type: Type.STRING },
            visualDetails: { type: Type.STRING }
          },
          required: ["backstory", "habits", "hobbies", "visualDetails"]
        }
      }
    });

    const parsedResponse = JSON.parse(response.text || "{}");
    res.json(parsedResponse);
  } catch (err: any) {
    console.error("Error in generate-character-profile:", err);
    res.status(500).json({ error: err.message || "Gagal membuat rekomendasi profil karakter." });
  }
});

// Serve static assets in production, otherwise mount Vite in development mode
if (process.env.NODE_ENV !== "production") {
  const startVite = async () => {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  };
  startVite().then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Development server running on http://0.0.0.0:${PORT}`);
    });
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Production server running on port ${PORT}`);
  });
}
