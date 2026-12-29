# RAG Pipeline (Planned)

## Indexing
1. Validate uploaded file type, size, and ownership.
2. Extract text and page metadata.
3. Split text into chunks while retaining source metadata.
4. Generate embeddings with the selected embedding model.
5. Store chunks and vectors in PostgreSQL/pgvector.

## Question answering
1. Authenticate the user.
2. Embed the question with the same embedding model.
3. Retrieve relevant chunks, filtered by document access.
4. Build a prompt that treats retrieved documents as untrusted data.
5. Call the configured LLM.
6. Return the answer with source references.
7. Use a clear no-answer response when evidence is insufficient.
