"use server";

import ollama from "ollama";

export async function getOllamaResponse() {
  const response = await ollama.chat({
    model: "gemma3:1b-it-qat",
    messages: [{ role: "user", content: "Why is the sky blue?" }],
  });
  return response.message.content;
}