# Development Guide

## Team split (proposed)

- Frontend developer: React UI, routing, chat, document upload/list, citations,
  loading/error states, and API integration.
- Backend developer: FastAPI, database, authentication, document processing,
  embeddings, RAG, Gemini integration, and MCP server/client.

## Git workflow

1. Keep one shared GitHub repository.
2. Each developer clones it to their own laptop after the first commit is pushed.
3. Use separate branches such as `frontend` and `backend`.
4. Commit focused changes and push to the matching branch.
5. Open pull requests into `main`; review and test before merging.

Do not share local `.env` files or API keys through Git.
