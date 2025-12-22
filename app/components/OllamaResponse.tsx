import { getOllamaResponse } from "../actions/ollamaActions";

export default async function OllamaResponse() {
  const response = await getOllamaResponse();
  return (
    <div className="mt-4">
      <strong>Ollama response:</strong>
      <div className="mt-2 text-zinc-800 dark:text-zinc-200">
        {response}
      </div>
    </div>
  );
}