import { LearningStyle, QuizQuestion } from "@/types/quiz";

interface QuestionCardProps {
  question: QuizQuestion;
  selected: LearningStyle | undefined;
  onSelect: (style: LearningStyle) => void;
}

export default function QuestionCard({
  question,
  selected,
  onSelect,
}: QuestionCardProps) {
  return (
    <fieldset className="animate-fade-in">
      <legend className="text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
        {question.question}
      </legend>

      <div className="mt-6 space-y-3">
        {question.options.map((option) => {
          const isSelected = selected === option.style;

          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition focus-within:ring-4 focus-within:ring-violet-200 ${
                isSelected
                  ? "border-violet-600 bg-violet-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50"
              }`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option.style}
                checked={isSelected}
                onChange={() => onSelect(option.style)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  isSelected
                    ? "border-violet-600 bg-violet-600"
                    : "border-slate-300 bg-white"
                }`}
              >
                {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
              </span>
              <span className="text-base text-slate-800">{option.text}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}