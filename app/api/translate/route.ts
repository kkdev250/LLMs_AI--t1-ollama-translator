import { NextRequest } from "next/server";
import { translateText } from "@/app/actions/ollamaActions";

export async function POST(req: NextRequest) {
  const { text, targetLanguage, model } = await req.json();
  const translation = await translateText({ text, targetLanguage, model });
  return new Response(JSON.stringify({ translation }), {
    headers: { "Content-Type": "application/json" },
  });
}
