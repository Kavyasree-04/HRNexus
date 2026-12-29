# Architecture

## Planned request flow

1. A user interacts with the React frontend.
2. The frontend calls the FastAPI backend.
3. The backend authenticates the user and checks document permissions.
4. For document questions, the RAG pipeline retrieves relevant chunks from PostgreSQL/pgvector.
5. The backend sends grounded context to the configured LLM provider (planned: Gemini).
6. The response and source references are returned to the frontend.
7. The backend's MCP host/client can connect to the separate MCP server and invoke approved tools.

## Important boundaries

- The MCP server is a separate component from the FastAPI application.
- Gemini is an external model API; it is not the MCP server.
- Claude Code/FCC are development-time coding tools, not automatically part of the deployed app.
- Cloudflare product selection is pending; do not assume Workers AI, AI Gateway, R2, or Tunnel.
