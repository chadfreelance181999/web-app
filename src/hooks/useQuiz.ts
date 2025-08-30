"use client";

import { useState } from "react";
import { Question, Step } from "../types/quiz";
import { fetchQuestions } from "@/lib/api";

export function useQuiz() {
  const [step, setStep] = useState<Step>("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<("True" | "False")[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const startQuiz = async () => {
    try {
      setLoading(true);
      setErr(null);
      const data = await fetchQuestions();
      setQuestions(data);
      setCurrent(0);
      setAnswers([]);
      setStep("quiz");
    } catch (e: any) {
      setErr(e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (answer: "True" | "False") => {
    const nextAnswers = [...answers];
    nextAnswers[current] = answer;
    setAnswers(nextAnswers);

    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
    } else {
      setStep("results");
    }
  };

  const resetAll = () => {
    setStep("intro");
    setQuestions([]);
    setCurrent(0);
    setAnswers([]);
    setErr(null);
    setLoading(false);
  };

  const score = answers.filter((a, i) => a === questions[i]?.correct_answer).length;

  return {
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
  };
}
