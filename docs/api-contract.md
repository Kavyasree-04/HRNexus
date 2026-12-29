# API Contract (Draft)

Proposed initial endpoints; request/response schemas will be finalized before implementation.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/health` | Health check |
| POST | `/api/v1/auth/register` | Register account, if multi-user auth is confirmed |
| POST | `/api/v1/auth/login` | Sign in |
| POST | `/api/v1/auth/logout` | Sign out |
| POST | `/api/v1/documents/upload` | Upload a document |
| GET | `/api/v1/documents` | List accessible documents |
| GET | `/api/v1/documents/{document_id}` | Get document details |
| DELETE | `/api/v1/documents/{document_id}` | Delete an owned document |
| POST | `/api/v1/chat` | Ask a question |
| GET | `/api/v1/conversations` | List conversations |
| GET | `/api/v1/conversations/{conversation_id}/messages` | Get conversation messages |

All document and conversation operations must enforce authenticated-user ownership.
