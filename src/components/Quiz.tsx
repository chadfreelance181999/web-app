"use client";

import Image from "next/image";
import { Question } from "../types/quiz";

type Props = {
  questions: Question[];
  current: number;
  handleAnswer: (a: "True" | "False") => void;
};

export default function Quiz({ questions, current, handleAnswer }: Props) {
  const q = questions[current];

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#0C56A6] overflow-hidden">
      <Image src="/bg.png" alt="Background" fill className="object-cover" priority />

      <div className="bg-white rounded-lg shadow-lg p-10 max-w-[900px] w-full min-h-[700px] h-full text-center z-10 flex flex-col justify-around">
        <div className="border-b border-[#E3E3E3] pb-8 flex justify-between items-center">
          <div className="flex gap-8 items-center">
            <Image src="/logo.png" alt="Zeniark Logo" width={60} height={65} />
            <h3 className="text-[25px] font-bold text-gray-900 text-center mb-2">
              Category: {q.category}
            </h3>
          </div>
          <div>
            <p className="text-[20px] font-semibold text-gray-900">
              {current + 1} of {questions.length}
            </p>
          </div>
        </div>

        <div className="border-b border-[#E3E3E3] text-center min-h-[350px] h-full flex justify-center items-center">
          <h2
            className="text-[50px] font-normal text-gray-900"
            dangerouslySetInnerHTML={{ __html: q.question }}
          />
        </div>

        <div className="flex justify-center gap-8 w-full max-w-sm mx-auto">
          <button
            className="text-[30px] w-auto px-[31px] py-[10px] bg-[#4FBD1B] hover:bg-green-700 text-white font-semibold rounded-md transition"
            onClick={() => handleAnswer("True")}
          >
            True
          </button>
          <button
            className="text-[30px] w-auto px-[31px] py-[10px] bg-[#E04E10] hover:bg-red-700 text-white font-semibold rounded-md transition"
            onClick={() => handleAnswer("False")}
          >
            False
          </button>
        </div>
      </div>
    </div>
  );
}
