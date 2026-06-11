# Changelog

All notable changes to this project will be documented in this file.

The format is based on Keep a Changelog and follows Semantic Versioning (SemVer).

---

# [1.0.0] - 2026-06-11

## Added

### Core Application

* Initial NestJS project setup
* Modular application architecture
* Environment-based configuration support

### Inquiry System

* Inquiry submission endpoint
* Request validation using DTOs
* Standardized API response format
* Inquiry email notifications

### Email Infrastructure

* Nodemailer integration
* Hostinger SMTP integration
* HTML email templates
* Reply-to support for client responses

### Queue System

* BullMQ integration
* Redis queue support
* Background email processing
* Automatic retry mechanism for failed email jobs

### Security

* Helmet security middleware
* Request rate limiting
* Global validation pipe
* CORS protection
* Payload validation and sanitization
* SMTP spoofing prevention

### Logging

* NestJS Logger integration
* Queue processing logs
* Failed email logging

### Documentation

* Project README
* API documentation
* Architecture documentation
* Security documentation
* Deployment documentation
* Environment variable documentation

---

## Technical Stack

### Backend

* NestJS
* TypeScript

### Messaging & Queues

* BullMQ
* Redis

### Email

* Nodemailer
* Hostinger SMTP

### Validation

* class-validator
* class-transformer

### Security

* Helmet
* NestJS Throttler

---

## Architecture

Implemented layered architecture:

```text
Controller
    ↓
Service
    ↓
Queue
    ↓
Worker
    ↓
SMTP
```

Implemented asynchronous email processing:

```text
Client
    ↓
API
    ↓
BullMQ
    ↓
Redis
    ↓
Worker
    ↓
SMTP
```

---

## Planned Features

### Database

* PostgreSQL
* Prisma ORM
* Database migrations

### Authentication

* JWT authentication
* Role-based access control
* Refresh tokens

### Client Management

* Client portal
* Project management
* Service requests

### Automation Platform

* Workflow management
* AI-powered automation tools
* CRM integrations
* Third-party service integrations

### Monitoring

* Application monitoring
* Queue monitoring
* Analytics dashboard
* Audit logs

---

# Versioning Strategy

## Major Version (X.0.0)

Breaking changes or major architectural changes.

Example:

```text
1.0.0 → 2.0.0
```

---

## Minor Version (1.X.0)

New features that are backward compatible.

Example:

```text
1.0.0 → 1.1.0
```

---

## Patch Version (1.0.X)

Bug fixes and small improvements.

Example:

```text
1.0.0 → 1.0.1
```

---

# Upcoming Releases

## [1.1.0]

Planned:

* PostgreSQL integration
* Prisma ORM
* Database layer implementation

## [1.2.0]

Planned:

* Authentication system
* User management
* Role-based permissions

## [1.3.0]

Planned:

* Client dashboard
* Project management module

## [2.0.0]

Planned:

* Full automation platform
* Workflow orchestration
* AI service integrations
