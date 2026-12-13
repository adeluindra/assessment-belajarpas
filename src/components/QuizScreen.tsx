import { questions } from "@/data/questions";
import { Answers, LearningStyle } from "@/types/quiz";
import Card from "./Card";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";

interface QuizScreenProps {
  currentIndex: number;
  answers: Answers;
  onSelect: (questionId: number, style: LearningStyle) => void;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
}

export default function QuizScreen({
  currentIndex,
  answers,
  onSelect,
  onPrev,
  onNext,
  onFinish,
}: QuizScreenProps) {
  const question = questions[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;
  const hasAnswer = answers[question.id] !== undefined;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  return (
    <Card>
      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <div className="mt-8">
        <QuestionCard
          key={question.id}
          question={question}
          selected={answers[question.id]}
          onSelect={(style) => onSelect(question.id, style)}
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="rounded-xl border-2 border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Kembali
        </button>

        <button
          type="button"
          onClick={isLast ? onFinish : onNext}
          disabled={isLast ? !allAnswered : !hasAnswer}
          className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-300/50 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {isLast ? "Lanjut ke Formulir" : "Selanjutnya"}
        </button>
      </div>
    </Card>
  );
}