
# HRNexus

An AI-powered HR knowledge assistant built using Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP).

## Technology Stack

- Frontend: React + Vite + TypeScript
- Backend: Python + FastAPI
- Database: PostgreSQL with pgvector
- AI integration: Gemini API
- Knowledge retrieval: Retrieval-Augmented Generation (RAG)
- Tool integration: Model Context Protocol (MCP)

## Project Status

This repository contains the initial project structure and starter documentation.

Application features, dependencies, database migrations, and provider integrations will be implemented phase by phase.

## Repository Structure

- `frontend/` — Browser application
- `backend/` — API, authentication, document processing, and RAG orchestration
- `mcp-server/` — MCP tools, resources, prompts, and server entry point
- `docs/` — Architecture and development documentation
- `tests/` — Integration and end-to-end tests

## Local Setup

See [docs/setup-guide.md](docs/setup-guide.md) for setup instructions.

Environment variables should be configured using the provided `.env.example` files.

Never commit actual `.env` files, API keys, database passwords, or other secrets.

## Team Collaboration

Use separate feature branches for frontend and backend development.

- `main` — Stable, integrated project
- `frontend` — Frontend development
- `backend` — Backend development

Merge changes into `main` through reviewed pull requests.

## Project Goals

1. Build an HR knowledge assistant.
2. Support document upload and extraction.
3. Generate embeddings and store them in PostgreSQL with pgvector.
4. Retrieve relevant document content for user questions.
5. Generate grounded responses using Gemini.
6. Expose selected capabilities through MCP tools.
