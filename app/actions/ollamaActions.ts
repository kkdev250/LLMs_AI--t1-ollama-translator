"use server";

import ollama from "ollama";

export async function translateText({ text, targetLanguage }: { text: string; targetLanguage: string }) {
  const prompt = `Translate to ${targetLanguage}, return only translated text. If there are several options choose only one you recommend. Do not embrace the translated text with quotation marks. The sentence to translate is:\n"${text}"`
  const response = await ollama.generate({
    model: "gemma3:1b-it-qat",
    prompt,
    stream: false,
  });
  return response.response;
}

export async function* translateTextStream({ text, targetLanguage }: { text: string; targetLanguage: string }) {
  const instruction = `You are a translation engine. Translate the given text to ${targetLanguage}. Return only the translated text without any additional commentary or formatting.`
  const stream = await ollama.chat({
    model: "gemma3:1b-it-qat",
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