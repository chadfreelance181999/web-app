"use client";

import { useQuiz } from "../hooks/useQuiz";
import Intro from "../components/Intro";
import Quiz from "../components/Quiz";
import Results from "../components/Result";

export default function Home() {
  const {
    step,
    questions,
    current,
    answers,
    loading,
    err,
    startQuiz,
    handleAnswer,
    resetAll,
    score,
  } = useQuiz();

  if (step === "intro") {
    return <Intro startQuiz={startQuiz} loading={loading} err={err} />;
  }

  if (step === "quiz") {
    return <Quiz questions={questions} current={current} handleAnswer={handleAnswer} />;
  }

  return <Results questions={questions} answers={answers} score={score} resetAll={resetAll} />;
}
