export interface Character {
  id: string;
  fullName: string;
  age: string;
  profession: string;
  personality: string;
  habits: string;
  backstory: string; // silsilah keluarga, silsilah alur, silsilah kehidupan
  hobbies: string;
  visualDetails: string; // rekomendasi deskripsi visual
  avatarUrl?: string; // AI generated visual or placeholder icon
}

export interface Chapter {
  id: string;
  index: number;
  title: string;
  prompt: string;
  content: string;
  targetLength: number; // 1000 - 5000 characters
  styleRecommendations?: string;
  pixarFormulaUsed?: string;
  // Analysis metrics
  likingPercentage?: number;
  likingExplanation?: string;
  critiquePoints?: string[];
  researchValidation?: {
    realismScore: number;
    scientificCheck: string;
    realWorldFacts: string;
    improvementSuggestions: string;
  };
  readabilityCheck?: string;
}

export interface NovelFolder {
  id: string;
  title: string;
  description: string;
  genre: string; // thriller, romance, action, sci-fi, teenlit, drama
  createdAt: string;
  characters: Character[];
  chapters: Chapter[];
}

export interface ResearchItem {
  id: string;
  topic: string;
  query: string;
  summary: string;
  sources: string[];
  dialogueSuggestions: string[];
  descriptionSuggestions: string[];
  createdAt: string;
}

export type ViewMode = 'edit' | 'read';
export type ReadingTheme = 'editorial' | 'obsidian' | 'manuscript';
