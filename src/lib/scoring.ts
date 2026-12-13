import { Answers, LearningStyle, QuizResult, Scores } from "@/types/quiz";

export const STYLES: LearningStyle[] = ["visual", "auditory", "kinesthetic"];

export function calculateResult(answers: Answers): QuizResult {
  const scores: Scores = { visual: 0, auditory: 0, kinesthetic: 0 };

  Object.values(answers).forEach((style) => {
    scores[style] += 1;
  });

  const highest = Math.max(...STYLES.map((s) => scores[s]));
  const dominant = STYLES.filter((s) => scores[s] === highest);

  return { scores, dominant };
}