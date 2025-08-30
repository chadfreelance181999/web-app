import type { NextApiRequest, NextApiResponse } from "next";
import questions from "../../../data/questions.json";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(questions.results.slice(0, 10));
}
