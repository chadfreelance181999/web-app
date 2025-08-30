import { Question } from "../types/quiz";

export async function fetchQuestions(): Promise<Question[]> {
  const res = await fetch("/api/questions");

  if (!res.ok) throw new Error("Failed to fetch questions");

  return res.json();
}
