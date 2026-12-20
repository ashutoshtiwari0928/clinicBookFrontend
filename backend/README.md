# Fieldnotes API

Spring Boot REST API for accounts and blog posts. PostgreSQL stores users and stories; every story has an owner. Public registration always creates a `READER`, and only admins can create, edit, publish, or delete posts. Admin roles are assigned using the first-admin bootstrap environment variables or by an existing admin through the admin users endpoint.

## Requirements

- Java 17+
- Maven 3.9+
- Docker Desktop (for the included PostgreSQL container), or a compatible PostgreSQL 16 database

## Run locally

1. Start PostgreSQL from this directory:

   ```powershell
   docker compose up -d postgres
   ```

2. Configure a bootstrap administrator for the first run. In PowerShell, set environment variables in the current terminal (choose your own secret values):

   ```powershell
   $env:BOOTSTRAP_ADMIN_NAME = "Site Admin"
   $env:BOOTSTRAP_ADMIN_EMAIL = "admin@example.com"
   $env:BOOTSTRAP_ADMIN_PASSWORD = "choose-a-unique-password-12-plus"
   $env:JWT_SECRET = "choose-a-random-secret-at-least-32-characters-long"
   ```

3. Run the API:

   ```powershell
   mvn spring-boot:run
   ```

The API listens on `http://localhost:8080`. The bootstrap admin is created only if its email does not already exist. Do not commit real secrets. The checked-in YAML values are local development defaults, not production credentials.

## API overview

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health status |
| `POST` | `/api/auth/register` | Public | Create a reader account |
| `POST` | `/api/auth/login` | Public | Sign in and receive a JWT |
| `GET` | `/api/blogs` | Public | List published posts |
| `GET` | `/api/blogs/{slug}` | Public | Read a published post |
| `GET` | `/api/blogs/mine` | Admin | List the signed-in admin's posts, including drafts |
| `POST` | `/api/blogs` | Admin | Create a post owned by the signed-in admin |
| `PUT` | `/api/blogs/{id}` | Admin | Update a post owned by the signed-in admin |
| `DELETE` | `/api/blogs/{id}` | Admin | Delete a post owned by the signed-in admin |
| `GET` | `/api/admin/users` | Admin | List registered users |
| `POST` | `/api/admin/users/admins` | Admin | Create another admin |

Send `Authorization: Bearer <token>` for protected routes. Example login request:

```json
{
  "email": "admin@example.com",
  "password": "choose-a-unique-password-12-plus"
}
```

Registration and login responses include `token`, `tokenType`, `expiresAt`, and a safe user profile. Password hashes are stored using BCrypt and are never included in API responses. Public registration deliberately does not accept a role field.

## Frontend integration

The Vite development server is on port `4028`; CORS allows that origin by default. Replace the browser-only logic in `src/data/auth.js` and `src/data/posts.js` with HTTP calls to `http://localhost:8080/api`. Keep the bearer token in a suitable client session strategy, and continue treating the API as the authority for roles and ownership. Never use the current demo role selector for production.

## Database schema

JPA creates `users` and `blog_posts` tables locally. A blog row has a non-null `owner_id` foreign key to its user. The default `ddl-auto: update` is for local setup; use versioned migrations such as Flyway before production deployments.
