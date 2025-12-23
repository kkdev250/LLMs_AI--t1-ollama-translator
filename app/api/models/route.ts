import { getAvailableModels } from "@/app/actions/ollamaActions";

export async function GET() {
  const models = await getAvailableModels();
  return new Response(JSON.stringify({ models }), {
    headers: { "Content-Type": "application/json" },
  });
}
