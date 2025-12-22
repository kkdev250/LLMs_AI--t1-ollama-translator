"use client";

import { useState } from "react";
import { translateText } from "../actions/ollamaActions";

export default function TranslationForm() {
  const [text, setText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTranslation("");
    try {
      const result = await translateText({ text, targetLanguage });
      setTranslation(result);
    } catch {
      setError("Translation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-xl">
      <label className="font-medium">Text to translate:</label>
      <textarea
        className="border rounded p-2 min-h-20"
        value={text}
        onChange={e => setText(e.target.value)}
        required
      />
      <label className="font-medium">Target language:</label>
      <input
        className="border rounded p-2"
        value={targetLanguage}
        onChange={e => setTargetLanguage(e.target.value)}
        placeholder="e.g. French"
        required
      />
      <button
        type="submit"
        className="bg-black text-white rounded px-4 py-2 font-semibold hover:bg-zinc-800 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Translating..." : "Translate"}
      </button>
      {error && <div className="text-red-600">{error}</div>}
      {translation && (
        <div className="mt-4 p-3 bg-zinc-100 dark:bg-zinc-800 rounded">
          <strong>Translation:</strong>
          <div className="mt-2 text-zinc-800 dark:text-zinc-200">{translation}</div>
        </div>
      )}
    </form>
  );
}
