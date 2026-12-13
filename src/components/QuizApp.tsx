"use client";

import { useEffect, useMemo, useState } from "react";
import QuizScreen from "@/components/QuizScreen";
import ResultScreen from "@/components/ResultScreen";
import UserForm from "@/components/UserForm";
import WelcomeScreen from "@/components/WelcomeScreen";
import { questions } from "@/data/questions";
import { calculateResult } from "@/lib/scoring";
import { Answers, LearningStyle, Stage, UserInfo } from "@/types/quiz";

export default function QuizApp({
  initialStage = "welcome",
}: {
  initialStage?: Stage;
}) {
  const [stage, setStage] = useState<Stage>(initialStage);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const result = useMemo(() => calculateResult(answers), [answers]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [stage]);

  const handleSelect = (questionId: number, style: LearningStyle) => {
    setAnswers((prev) => ({ ...prev, [questionId]: style }));
  };

  const handleFinishQuiz = () => {
    if (allAnswered) setStage("form");
  };

  const handleBackToQuiz = () => {
    setCurrentIndex(questions.length - 1);
    setStage("quiz");
  };

  const handleSubmitForm = (info: UserInfo) => {
    setUserInfo(info);
    setStage("result");
  };

  const handleRestart = () => {
    setStage("welcome");
    setCurrentIndex(0);
    setAnswers({});
    setUserInfo(null);
  };

  // Hasil hanya tampil jika semua soal terjawab DAN form sudah valid terkirim
  const canShowResult = stage === "result" && userInfo !== null && allAnswered;

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-100 px-4 py-8 sm:py-12">
      <div className="mx-auto flex min-h-[80vh] w-full max-w-2xl items-center">
        <div className="w-full">
          {stage === "welcome" && (
            <WelcomeScreen onStart={() => setStage("quiz")} />
          )}

          {stage === "quiz" && (
            <QuizScreen
              currentIndex={currentIndex}
              answers={answers}
              onSelect={handleSelect}
              onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              onNext={() =>
                setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
              }
              onFinish={handleFinishQuiz}
            />
          )}

          {stage === "form" && allAnswered && (
            <UserForm onSubmit={handleSubmitForm} onBack={handleBackToQuiz} />
          )}

          {canShowResult && (
            <ResultScreen
              name={userInfo.name}
              result={result}
              onRestart={handleRestart}
            />
          )}
        </div>
      </div>
    </main>
  );
}