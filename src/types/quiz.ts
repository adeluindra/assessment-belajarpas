export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export type Stage = "welcome" | "quiz" | "form" | "result";

export interface QuizOption {
  id: string;
  text: string;
  style: LearningStyle;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

// key = id pertanyaan, value = kategori dari opsi yang dipilih
export type Answers = Record<number, LearningStyle>;

export type Scores = Record<LearningStyle, number>;

export interface UserInfo {
  name: string;
  email: string;
}

export interface QuizResult {
  scores: Scores;
  dominant: LearningStyle[]; // lebih dari satu jika seri
}