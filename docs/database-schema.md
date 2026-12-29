# Database Schema (Draft)

Planned entities:
- `users` — accounts and authentication metadata (if multi-user authentication is required)
- `documents` — owner, filename, content type, storage reference, processing status
- `document_chunks` — extracted text, chunk metadata, and vector embedding
- `conversations` — conversation ownership and timestamps
- `messages` — user and assistant messages
- `message_sources` — links answers to retrieved document chunks
- `mcp_tool_logs` — audit metadata for tool calls, excluding secrets

The embedding model and vector dimensions must be selected before finalizing the
pgvector column definition. Use the same embedding model for indexing and queries.
