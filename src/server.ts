import type { Chat } from "@hashbrownai/core";
import { HashbrownOpenAI } from "@hashbrownai/openai";

export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    if (url.pathname === "/chat" && request.method === "POST") {
      const body = (await request.json()) as Chat.Api.CompletionCreateParams;

      const stream = HashbrownOpenAI.stream.text({
        apiKey: process.env.OPENAI_API_KEY as string,
        request: body,
      });

      const responseStream = new ReadableStream({
        async start(controller) {
          for await (const chunk of stream) {
            controller.enqueue(chunk);
          }
          controller.close();
        },
      });
      return new Response(responseStream, {
        headers: {
          "Content-Type": "application/octet-stream",
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};
