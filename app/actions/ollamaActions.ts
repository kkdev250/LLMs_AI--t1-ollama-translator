"use server";

import ollama from "ollama";

export async function translateText({ text, targetLanguage, model }: { text: string; targetLanguage: string; model: string }) {
  const prompt = `Translate to ${targetLanguage}, return only translated text. If there are several options choose only one you recommend. Do not embrace the translated text with quotation marks. The sentence to translate is:\n"${text}"`
  const response = await ollama.generate({
    model,
    prompt,
    stream: false,
  });
  return response.response;
}

export async function* translateTextStream({ text, targetLanguage, model }: { text: string; targetLanguage: string; model: string }) {
  const instruction = `You are a translation engine. Translate the given text to ${targetLanguage}. Return only the translated text without any additional commentary or formatting.`
  const stream = await ollama.chat({
    model,
    messages: [
      { role: "system", content: instruction },
      { role: "user", content: text }
    ],
    options: {
      temperature: 0.2,
    },
    stream: true,
  });
  for await (const part of stream) {
    yield part.message.content;
  }
}

export async function getAvailableModels() {
  const result = await ollama.list();
  return result.models;
}

// export async function getAvailableModels() {
//   const res = await fetch("http://localhost:11434/api/tags");
//   if (!res.ok) {
//     throw new Error("Failed to fetch models");
//   }
//   const data = await res.json();
//   return data.models;
// }