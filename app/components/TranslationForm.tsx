"use client";

import { useState } from "react";
// import { translateText } from "../actions/ollamaActions";

export default function TranslationForm() {
  const [text, setText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("");
  const [translation, setTranslation] = useState("");
  const [controller, setController] = useState<AbortController | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [streaming, setStreaming] = useState(true); // streaming toggle

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTranslation("");
    if (controller) controller.abort();
    const abortController = new AbortController();
    setController(abortController);
    try {
      if (streaming) {
        const res = await fetch("/api/translate-stream", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, targetLanguage }),
          signal: abortController.signal,
        });
        if (!res.body) throw new Error("No response body");
        const reader = res.body.getReader();
        let fullText = "";
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          fullText += chunk;
          setTranslation(fullText);
        }
      } else {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, targetLanguage }),
          signal: abortController.signal,
        });
        if (!res.ok) throw new Error("Translation failed");
        const data = await res.json();
        setTranslation(data.translation);
      }
    } catch (err) {
      console.log("Translation error:", err);
      setError("Translation failed. Please try again.");
    } finally {
      setLoading(false);
      setController(null);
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
        rows={10}
      />
      <label className="font-medium">Target language:</label>
      <input
        className="border rounded p-2"
        value={targetLanguage}
        onChange={e => setTargetLanguage(e.target.value)}
        placeholder="e.g. French"
        required
      />
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="streaming-toggle"
          checked={streaming}
          onChange={e => setStreaming(e.target.checked)}
        />
        <label htmlFor="streaming-toggle">Enable streaming</label>
      </div>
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
