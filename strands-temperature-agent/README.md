# 🌡️ Strands + MCP + AWS Lambda Temperature Agent

This project demonstrates how to build a Strands Agent powered by an MCP server that calls an AWS Lambda function via API Gateway.

## 🚀 Setup
1. Install dependencies:
```bash
cd mcp-server
npm install
```
2. Add your API Gateway URL in `mcp-server/index.js`.
3. Run MCP server: `node mcp-server/index.js`.
4. Run agent: `npx strands chat temperature_agent`.
