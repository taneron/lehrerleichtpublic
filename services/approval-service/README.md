# Lehrerleicht Approval Service

ASP.NET Core 10.0 service for managing teacher approval workflows — approve/reject actions, real-time notifications via SignalR, and audit history.

## Prerequisites

- [.NET 10.0 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) (preview)
- PostgreSQL database (e.g. [Neon](https://neon.tech))
- RabbitMQ (optional for local dev — the service will start but background consumers will fail to connect)

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description | Example |
|---|---|---|
| `ConnectionStrings__DefaultConnection` | Npgsql connection string for PostgreSQL | `Host=your-host;Port=5432;Database=neondb;Username=user;Password=pass;SSL Mode=Require` |
| `Jwt__SecretKey` | JWT signing key (min 32 chars) | `change-me-to-a-real-secret-key-at-least-32-chars` |
| `RabbitMQ__Host` | RabbitMQ hostname | `localhost` |
| `RabbitMQ__Port` | RabbitMQ port | `5672` |
| `RabbitMQ__Username` | RabbitMQ username | `guest` |
| `RabbitMQ__Password` | RabbitMQ password | `devpassword` |

**Important:** ASP.NET Core uses `__` (double underscore) to represent nested config sections. The app reads `ConnectionStrings:DefaultConnection` from config — the env var `ConnectionStrings__DefaultConnection` maps to this automatically.

**Important:** If you're using Neon or another cloud Postgres, you must convert the URI format to Npgsql format:

```
# Neon gives you this (URI format — won't work with Npgsql):
postgresql://user:password@host/dbname?sslmode=require

# Convert to this (Npgsql format):
Host=host;Port=5432;Database=dbname;Username=user;Password=password;SSL Mode=Require
```

## Running Locally

```bash
# From the service root directory
cd src/Lehrerleicht.Approval.Api

# Restore dependencies
dotnet restore

# make sure the docker-compose is running
# cd ../..
docker-compose up -d

# Run in development mode (auto-migrates the database)
dotnet run --project src/Lehrerleicht.Approval.Api --environment Development

# Open Scalar UI
http://localhost:5045/scalar/v1
```

The service starts on `http://localhost:5000` (or the port configured by ASP.NET).

To pass environment variables from your `.env` file, either:
- Export them in your shell: `export $(cat ../../.env | xargs) && dotnet run --environment Development`
- Or use a tool like [dotenv](https://github.com/motdotla/dotenv) / [direnv](https://direnv.net/)

## Running with Docker

```bash
# From the service root (where the Dockerfile is)
docker build -t approval-service .

docker run -p 8080:8080 \
  --env-file .env \
  approval-service
```

## API Documentation

Once running, visit:

- **Scalar UI**: `http://localhost:<port>/scalar`
- **OpenAPI spec**: `http://localhost:<port>/openapi/v1.json`

## Key Endpoints

| Endpoint | Description |
|---|---|
| `POST /api/auth/register` | Register a new teacher |
| `POST /api/auth/login` | Login and get JWT token |
| `GET /api/approvals` | List pending approvals |
| `POST /api/approvals/{id}/approve` | Approve an action |
| `POST /api/approvals/{id}/reject` | Reject an action |
| `GET /api/approvals/stats` | Approval statistics |
| `GET /api/actions/history` | Action audit history |
| `GET /health` | Health check |
| `GET /health/ready` | Database readiness check |
| `WS /hubs/approvals` | SignalR hub for real-time updates |

## Project Structure

```
src/
├── Lehrerleicht.Approval.Api/            # Web layer — controllers, middleware, hubs
├── Lehrerleicht.Approval.Core/           # Domain — entities, interfaces, services
└── Lehrerleicht.Approval.Infrastructure/ # Data — EF Core, repositories, RabbitMQ, migrations
```


## Seeding
After running POST `http://localhost:5045/dev/seed`
you can use these credentials:
- School: "Dev Testschule Wien" (code: DEV001)
- Teacher: dev@lehrerleicht.at / Dev12345!
