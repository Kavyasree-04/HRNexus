# HRNexus – Authentication & Role-Based API Contract

**Version:** 1.0  
**Status:** Proposed implementation contract  
**Base path:** `/api/v1`

This document is the shared API contract for the HRNexus authentication, registration, approval, and role-administration frontend and backend. Endpoint definitions describe the agreed target API; they do not imply that the endpoints are already implemented.

## 1. Roles

HRNexus has five roles:

- `SUPER_ADMIN`
- `HR`
- `MANAGER`
- `TEAM_LEAD`
- `EMPLOYEE`

### Registration and approval rules

| Requested role | Registration | Approval authority |
|---|---|---|
| Employee | Public signup | HR |
| Manager | Public signup | HR |
| Team Lead | Public signup | HR |
| HR | Public signup | Super Admin |
| Super Admin | Secure backend provisioning only | No public signup |

The requested role is not an active role until approval. The backend must assign the confirmed role during approval. Users must never be able to grant themselves roles or permissions.

Super Admin has full administrative access to all 16 HR modules, users, roles, permissions, approvals, organisation settings, integrations, and system operations. Privileged actions must be permission-checked and audited.

## 2. API conventions

- All paths below are relative to `/api/v1`.
- Use JSON request and response bodies unless an endpoint explicitly specifies otherwise.
- Authenticated endpoints require `Authorization: Bearer <access_token>`.
- Use consistent response and error envelopes across endpoints.
- Use UUIDs for resource identifiers unless the existing implementation specifies another stable identifier.
- Apply organisation/tenant scoping on the backend; never trust an organisation ID supplied by the client without checking access.
- Use pagination and filtering for list endpoints.
- Validate input and enforce permissions server-side.

### Standard success envelope

```json
{
  "data": {},
  "meta": {
    "request_id": "request-id"
  }
}
```

### Standard error envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request could not be processed.",
    "details": []
  },
  "meta": {
    "request_id": "request-id"
  }
}
```

Use appropriate HTTP status codes, including `200`, `201`, `202`, `204`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, and `500`.

## 3. Authentication APIs

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `POST` | `/auth/register` | Submit an Employee, HR, Manager, or Team Lead registration | Public |
| `POST` | `/auth/login` | Common login for all five roles | Public |
| `POST` | `/auth/mfa/verify` | Verify an MFA challenge | MFA challenge |
| `POST` | `/auth/refresh` | Rotate refresh token and issue a new access token | Refresh token |
| `POST` | `/auth/logout` | Revoke the current session | Authenticated |
| `POST` | `/auth/logout-all` | Revoke all sessions for the current user | Authenticated |
| `GET` | `/auth/me` | Get the current user's profile and role information | Authenticated |
| `GET` | `/auth/permissions` | Get effective permissions for the current user | Authenticated |
| `POST` | `/auth/forgot-password` | Request a password-reset process | Public |
| `POST` | `/auth/reset-password` | Reset password using a valid reset token | Reset token |

### Registration request example

`POST /auth/register`

```json
{
  "first_name": "Asha",
  "last_name": "Rao",
  "email": "asha@example.com",
  "password": "Use-a-strong-password",
  "requested_role": "EMPLOYEE",
  "organization_id": "organization-uuid",
  "department_id": "department-uuid"
}
```

The example is illustrative. The backend must validate the organisation and department, enforce password policy, hash the password using Argon2id, and create a pending registration. Do not accept `SUPER_ADMIN` as a public requested role.

### Login request example

`POST /auth/login`

```json
{
  "email": "asha@example.com",
  "password": "Use-a-strong-password"
}
```

If MFA is required, return an MFA challenge rather than issuing a fully authenticated session before verification.

## 4. Registration status and applicant updates

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/auth/registrations/{reference}/status` | Check the status of a registration | Applicant with registration status token |
| `PATCH` | `/auth/registrations/{reference}` | Submit requested corrections or additional information | Applicant with valid registration status token |

The status endpoint must not expose private reviewer notes or other applicants' information. Use a high-entropy, unguessable status token, store only its hash, and avoid exposing it in URLs or logs where practical. Registration status should support states such as `PENDING_REVIEW`, `NEEDS_INFORMATION`, `APPROVED`, `REJECTED`, and `DISABLED`.

## 5. HR registration review

HR reviews Employee, Manager, and Team Lead registrations.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/hr/registrations` | List registrations assigned to HR review | HR |
| `GET` | `/hr/registrations/{id}` | View registration details | HR |
| `POST` | `/hr/registrations/{id}/approve` | Approve registration and activate account | HR |
| `POST` | `/hr/registrations/{id}/reject` | Reject registration | HR |
| `POST` | `/hr/registrations/{id}/request-information` | Request additional information | HR |

Approval request example:

```json
{
  "confirmed_role": "EMPLOYEE",
  "department_id": "department-uuid",
  "designation_id": "designation-uuid",
  "review_comment": "Approved."
}
```

The backend must verify that the reviewer is authorised for the organisation and registration. Account activation and confirmed role assignment must occur atomically in one database transaction.

## 6. Super Admin HR registration review

Super Admin reviews HR registrations.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/super-admin/registrations` | List pending HR registrations | Super Admin |
| `GET` | `/super-admin/registrations/{id}` | View HR registration details | Super Admin |
| `POST` | `/super-admin/registrations/{id}/approve` | Approve HR registration and activate account | Super Admin |
| `POST` | `/super-admin/registrations/{id}/reject` | Reject HR registration | Super Admin |
| `POST` | `/super-admin/registrations/{id}/request-information` | Request additional information | Super Admin |

Super Admin approval must atomically activate the account and assign the confirmed HR role. Every review decision must be recorded in the audit log.

## 7. Super Admin user management

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/super-admin/users` | List users | Super Admin |
| `POST` | `/super-admin/users` | Create a user through an authorised administrative workflow | Super Admin |
| `GET` | `/super-admin/users/{id}` | View user details | Super Admin |
| `PATCH` | `/super-admin/users/{id}` | Update user details | Super Admin |
| `PATCH` | `/super-admin/users/{id}/status` | Activate or deactivate a user | Super Admin |
| `PUT` | `/super-admin/users/{id}/roles` | Assign or replace user roles | Super Admin |
| `DELETE` | `/super-admin/users/{id}/roles/{role_id}` | Remove an assigned role | Super Admin |

Role changes must be validated against the organisation's policies and recorded in the audit log. Prevent accidental removal or deactivation of the last active Super Admin.

## 8. Super Admin role and permission management

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/super-admin/roles` | List roles | Super Admin |
| `POST` | `/super-admin/roles` | Create a role if custom roles are supported | Super Admin |
| `GET` | `/super-admin/roles/{id}` | View role details | Super Admin |
| `PATCH` | `/super-admin/roles/{id}` | Update role details | Super Admin |
| `GET` | `/super-admin/permissions` | List available permissions | Super Admin |
| `POST` | `/super-admin/permissions` | Create a permission if supported by the permission catalogue | Super Admin |
| `PUT` | `/super-admin/roles/{id}/permissions` | Replace the permissions assigned to a role | Super Admin |

Protect built-in system roles and critical permissions from unsafe modification. The backend must enforce permission checks regardless of what the frontend displays.

## 9. Super Admin organisation and system management

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| `GET` | `/super-admin/organizations` | List organisations | Super Admin |
| `POST` | `/super-admin/organizations` | Create an organisation | Super Admin |
| `PATCH` | `/super-admin/organizations/{id}` | Update an organisation | Super Admin |
| `GET` | `/super-admin/departments` | List departments | Super Admin |
| `POST` | `/super-admin/departments` | Create a department | Super Admin |
| `PATCH` | `/super-admin/departments/{id}` | Update a department | Super Admin |
| `GET` | `/super-admin/integrations` | List configured integrations and their connection status | Super Admin |
| `GET` | `/super-admin/settings` | View system settings | Super Admin |
| `PATCH` | `/super-admin/settings` | Update permitted system settings | Super Admin |
| `GET` | `/super-admin/audit-logs` | Search and view audit logs | Super Admin |

Do not return OAuth access tokens, refresh tokens, client secrets, or other credentials from integration endpoints.

## 10. Security requirements

1. Hash passwords with Argon2id; never store plaintext passwords.
2. Use short-lived access tokens and securely stored, rotating refresh tokens.
3. Detect refresh-token reuse and revoke the affected token family/session as appropriate.
4. Enforce MFA for Super Admin and support policy-based MFA for other roles.
5. Apply login, registration, password-reset, and MFA rate limits.
6. Configure restrictive CORS for approved frontend origins.
7. Protect cookie-based authentication against CSRF where applicable.
8. Enforce authentication, role permissions, resource-level authorisation, and organisation isolation in FastAPI.
9. Never trust a user ID, role, or permission supplied by the AI model or frontend; derive identity from the authenticated session.
10. Audit registration decisions, role/permission changes, user status changes, privileged settings changes, and sensitive access.
11. Avoid logging passwords, tokens, reset links, or other secrets.
12. Use idempotency protection for sensitive operations where retries could cause duplicate actions.

## 11. Database implementation guidance

Reuse the existing HRNexus Neon PostgreSQL schema and migrations. Inspect the current models and tables before proposing new tables or migrations.

Expected existing tables include:

- Authentication and RBAC: `users`, `roles`, `permissions`, `user_roles`, `role_permissions`, `refresh_tokens`
- Organisation: `organizations`, `departments`, `designations`, `locations`
- Workflow and approvals: `workflows`, `workflow_runs`, `approvals`, `action_snapshots`
- Security and audit: `audit_logs`, `security_events`
- Employee data: `employees`

If the current schema cannot safely represent pending registrations or password-reset tokens, propose a reviewed migration for `registration_requests` or `password_reset_tokens` rather than duplicating existing functionality. Keep schema changes aligned with the existing Alembic migration history.

## 12. Frontend integration requirements

- Use the endpoint paths, request fields, response formats, and role names in this contract.
- Keep the requested role selector on the common signup page limited to Employee, HR, Manager, and Team Lead.
- Do not show a public Super Admin signup option.
- Use one common login flow for all roles; route users to role-appropriate areas based on the authenticated user's server-returned permissions.
- Display pending, needs-information, approved, and rejected registration states.
- Show approval and administration screens only to authorised roles.
- Do not hardcode permissions as the security mechanism; the backend is authoritative.
- The React frontend must call FastAPI only. It must never connect directly to Neon PostgreSQL.

## 13. Scope and implementation status

This contract covers authentication, registration, registration review, and Super Admin role/system administration. It is not the complete API contract for all 16 HR modules.

All endpoints in this document are target API definitions. Implementations must be completed, tested, and reflected in the generated OpenAPI specification before being treated as available.

## 14. Acceptance checklist

- [ ] Public signup accepts only Employee, HR, Manager, and Team Lead requested roles.
- [ ] Super Admin is provisioned securely and cannot be publicly registered.
- [ ] All five roles use the common login endpoint.
- [ ] MFA challenge and verification work when required.
- [ ] Access-token refresh, rotation, logout, and logout-all work.
- [ ] Password reset tokens are single-use, time-limited, and safely stored.
- [ ] Applicants can securely check registration status and provide requested information.
- [ ] HR can review Employee, Manager, and Team Lead registrations.
- [ ] Super Admin can review HR registrations.
- [ ] Approval atomically activates the account and assigns the confirmed role.
- [ ] Backend enforces role permissions and organisation isolation.
- [ ] Super Admin administrative actions are audited.
- [ ] API tests and OpenAPI documentation match the implemented contract.
- [ ] Frontend integration uses FastAPI endpoints only.
