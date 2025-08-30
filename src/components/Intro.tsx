"use client";

import Image from "next/image";

type Props = {
  startQuiz: () => void;
  loading: boolean;
  err: string | null;
};

export default function Intro({ startQuiz, loading, err }: Props) {
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#0C56A6] overflow-hidden">
      <Image src="/bg.png" alt="Background" fill className="object-cover" priority />

      <div className="bg-white rounded-lg shadow-lg p-10 max-w-[900px] w-full min-h-[700px] h-full text-center z-10 flex flex-col justify-center gap-2.5">
        <div className="flex justify-center mb-4">
          <Image src="/zeniark-logo.png" alt="Zeniark Logo" width={344} height={91} priority />
        </div>

        <h1 className="text-[35px] font-bold text-gray-900 mb-2">
          Welcome to the Trivia Challenge!
        </h1>
        <p className="text-[22px] text-gray-700 font-semibold mb-6">
          You will be presented with 10 True or False questions.
        </p>

        <div>
          <button
            className="w-[523px] h-[83px] py-3 bg-[#085696] text-white font-semibold rounded-md mb-6 text-[35px]"
            aria-disabled
          >
            Can you score 10/10?
          </button>
        </div>

        <button
          onClick={startQuiz}
          disabled={loading}
          className="text-[35px] text-[#085696] font-bold underline hover:text-[#094282] disabled:opacity-60 cursor-pointer"
        >
          {loading ? "Loading…" : "LET’S START!"}
        </button>

        {err && <p className="mt-4 text-sm text-red-600">{err}</p>}
      </div>
    </div>
  );
}
