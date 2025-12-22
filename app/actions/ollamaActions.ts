"use server";

import ollama from "ollama";

export async function translateText({ text, targetLanguage }: { text: string; targetLanguage: string }) {
  const prompt = `Translate to ${targetLanguage}, return only translated text. If there are several options choose only one you recommend. The sentence to translate is:\n"${text}"`
  const response = await ollama.chat({
    model: "gemma3:1b-it-qat",
    messages: [{ role: "user", content: prompt }],
  });
  return response.message.content;
}

// Streaming translation for client fetch
export async function* translateTextStream({ text, targetLanguage }: { text: string; targetLanguage: string }) {
  const prompt = `Translate to ${targetLanguage}, return only translated text. If there are several options choose only one you recommend. The sentence to translate is:\n"${text}"`
  const stream = await ollama.chat({
    model: "gemma3:1b-it-qat",
    messages: [{ role: "user", content: prompt }],
    stream: true,
  });
  for await (const part of stream) {
    yield part.message.content;
  }
}