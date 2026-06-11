# Architecture Overview

## Introduction

This document describes the overall architecture of the Automation Agency Backend.

The backend is built with NestJS and follows a modular, scalable, and production-ready architecture. It is designed to support client inquiries, workflow automations, email processing, future authentication, client management, and AI-powered services.

---

# High-Level Architecture

```text
┌─────────────────┐
│   Next.js App   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   NestJS API    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Validation Layer│
│ Security Layer  │
│ Rate Limiting   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Business Logic  │
│    Services     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ BullMQ Queue    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│     Redis       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Queue Workers   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Nodemailer SMTP │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Business Inbox  │
└─────────────────┘
```

---

# Request Flow

## Inquiry Submission

```text
Client
  ↓
POST /mail/send
  ↓
DTO Validation
  ↓
Rate Limiting
  ↓
Controller
  ↓
BullMQ Queue
  ↓
Redis
  ↓
Mail Worker
  ↓
SMTP Server
  ↓
Business Mailbox
```

### Benefits

* Fast API responses
* Background email processing
* Retry support
* Improved reliability
* Better scalability

---

# Application Layers

## Controller Layer

Responsibilities:

* Receive HTTP requests
* Validate incoming payloads
* Return standardized responses
* Delegate business logic to services

Controllers should remain thin and contain no business logic.

---

## Service Layer

Responsibilities:

* Business logic
* Data processing
* Integration with external services
* Queue management

Services act as the core of the application.

---

## Queue Layer

Responsibilities:

* Process long-running tasks asynchronously
* Handle retries
* Reduce API response times
* Improve reliability

Current queue system:

* BullMQ
* Redis

Future queue usage:

* Email processing
* CRM synchronization
* Workflow execution
* AI task processing

---

## Worker Layer

Responsibilities:

* Consume jobs from queues
* Execute background operations
* Retry failed jobs

Examples:

* Sending emails
* Processing automation tasks
* Running scheduled jobs

---

# Security Architecture

## Request Validation

All incoming requests are validated using DTOs and ValidationPipe.

Protections include:

* Required field validation
* Email validation
* Input sanitization
* Unknown property rejection

---

## Rate Limiting

Endpoints are protected against abuse.

Example:

```text
POST /mail/send

Limit:
3 requests per minute per IP
```

---

## Security Headers

Helmet is used to provide:

* XSS protection
* Clickjacking protection
* Content security improvements
* Browser security enhancements

---

## CORS Protection

Only approved frontend domains can access the API.

---

# Folder Structure

```text
src/
├── modules/
│   ├── mail/
│   │   ├── dto/
│   │   ├── templates/
│   │   ├── mail.controller.ts
│   │   ├── mail.service.ts
│   │   ├── mail.queue.ts
│   │   ├── mail.processor.ts
│   │   └── mail.module.ts
│   │
│   ├── common/
│   │   ├── filters/
│   │   ├── interceptors/
│   │   ├── response/
│   │   └── logger/
│   │
│   └── config/
│
├── app.module.ts
├── main.ts
└── env/
```

---

# Response Architecture

All API responses follow a consistent structure.

## Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

## Error Response

```json
{
  "success": false,
  "message": "Something went wrong"
}
```

---

# Logging Strategy

Application logging is handled through NestJS Logger.

Log categories:

* Application logs
* Queue logs
* Email delivery logs
* Error logs
* Security events

Future integrations may include:

* Winston
* Datadog
* ELK Stack
* CloudWatch

---

# Future Database Architecture

The project is designed to support PostgreSQL through Prisma ORM.

Planned architecture:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
Prisma
    ↓
PostgreSQL
```

Benefits:

* Type-safe queries
* Migrations
* Better maintainability
* Improved scalability

---

# Future Modules

Planned modules include:

* Authentication
* Users
* Clients
* Projects
* Automations
* CRM Integrations
* AI Services
* Notifications
* Analytics

---

# Scalability Considerations

The system is designed to scale horizontally through:

* Stateless API servers
* Redis-backed queues
* Background workers
* PostgreSQL
* Cloud infrastructure

This architecture allows the platform to grow from a simple inquiry system into a complete automation agency platform without requiring major architectural changes.
