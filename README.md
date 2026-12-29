# MCP + RAG AI Assistant

A starting-point monorepo for a document-aware AI assistant that combines:
- React + Vite + TypeScript frontend
- Python + FastAPI backend
- PostgreSQL with pgvector
- Retrieval-Augmented Generation (RAG)
- A separate Python MCP server
- Gemini API integration (to be configured later)

## Project status

This repository contains the initial project structure and starter documentation.
Application features, dependencies, database migrations, and provider integrations
will be implemented phase by phase.

## Repository layout

- `frontend/` — browser application
- `backend/` — API, authentication, document processing, and RAG orchestration
- `mcp-server/` — MCP tools, resources, prompts, and server entry point
- `docs/` — architecture and development contracts
- `tests/` — cross-component tests

## Local setup

See [docs/setup-guide.md](docs/setup-guide.md). Do not commit `.env` files, API keys,
database passwords, or other secrets.

## Team workflow

Use separate feature branches (for example, `frontend` and `backend`) and merge
changes into `main` through reviewed pull requests.
