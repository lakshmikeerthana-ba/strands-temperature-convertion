import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import fetch from "node-fetch";

const server = new Server({
  name: "temperature-converter-mcp",
  version: "1.0.0",
});

server.tool("convertTemperature", {
  description: "Convert temperature via AWS Lambda API Gateway",
  inputSchema: {
    type: "object",
    properties: {
      scale: { type: "string", enum: ["CtoF", "FtoC"] },
      value: { type: "number" }
    },
    required: ["scale", "value"]
  },
  execute: async ({ scale, value }) => {
    const url = "YOUR_API_GATEWAY_URL_HERE";

    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ scale, value }),
      headers: { "Content-Type": "application/json" }
    });

    const result = await response.json();

    return {
      content: [
        { type: "text", text: JSON.stringify(result, null, 2) }
      ]
    };
  }
});

server.start();