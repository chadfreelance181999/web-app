"use client";

import Image from "next/image";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { Question } from "../types/quiz";

type Props = {
  questions: Question[];
  answers: ("True" | "False")[];
  score: number;
  resetAll: () => void;
};

export default function Results({ questions, answers, score, resetAll }: Props) {
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#0C56A6] overflow-hidden">
      <Image src="/bg.png" alt="Background" fill className="object-cover" priority />

      <div className="bg-white rounded-lg shadow-lg p-8 max-w-[900px] w-full z-10">
        <div className="border-b border-[#E3E3E3] pb-4 flex items-center">
          <Image src="/logo.png" alt="Zeniark Logo" width={60} height={65} />
          <h3 className="w-[88%] text-center text-[30px] font-bold text-gray-900 mb-2">
            Final Results
          </h3>
        </div>

        <div className="border-b border-[#E3E3E3] py-6 mb-4">
          <p className="text-center text-[50px] text-gray-900">
            <span className="font-bold">{score}</span> /{" "}
            <span className="font-bold">{questions.length}</span>
          </p>
          <p className="text-center text-xl">Your Score</p>
        </div>

        <div className="max-h-[50vh] overflow-auto">
          <ul className="divide-y divide-gray-200">
            {questions.map((q, i) => {
              const correct = answers[i] === q.correct_answer;
              const isTrue = q.correct_answer === "True";

              return (
                <li key={i} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 mb-2 flex gap-2">
                        <span className="text-[#A5A5A5] font-normal">{i + 1}.</span>
                        <span dangerouslySetInnerHTML={{ __html: q.question }} />
                      </div>

                      <div className="text-sm mt-1 italic text-[#A5A5A5]">
                        The correct answer is{" "}
                        <span
                          className={`font-bold ${
                            isTrue ? "text-[#4FBD1B]" : "text-[#FF4D00]"
                          }`}
                        >
                          {q.correct_answer}.
                        </span>
                        <span className="pl-1">
                          You answered{" "}
                          <span className={correct ? "text-[#4FBD1B]" : "text-[#FF4D00]"}>
                            {answers[i]}.
                          </span>
                        </span>
                      </div>
                    </div>
                    <div>
                      {correct ? (
                        <CheckCircleIcon className="w-8 h-8 text-[#83DB14]" />
                      ) : (
                        <XCircleIcon className="w-8 h-8 text-[#E33131]" />
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={resetAll}
            className="text-[35px] text-[#085696] font-bold border-b-4 hover:text-[#094282] disabled:opacity-60 cursor-pointer"
          >
            Play Again
          </button>
        </div>
      </div>
    </div>
  );
}
