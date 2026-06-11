# Environment Variables

This document describes all environment variables used by the Automation Agency Backend.

---

# Environment File

Create a `.env` file in the project root:

```env
# Application
NODE_ENV=development
PORT=3000

# SMTP Configuration
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=hello@yourdomain.com
SMTP_PASS=your-secure-password

# Destination Mailbox
MAIL_TO=hello@yourdomain.com

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Frontend URL
FRONTEND_URL=http://localhost:3001
```

---

# Application Variables

## NODE_ENV

Defines the current application environment.

### Values

```env
NODE_ENV=development
```

```env
NODE_ENV=production
```

### Description

Used to enable environment-specific behavior such as logging, debugging, and security settings.

---

## PORT

Defines the HTTP server port.

### Example

```env
PORT=3000
```

### Description

The NestJS application will listen on this port.

---

# SMTP Configuration

SMTP settings are used for sending emails through the configured mail provider.

---

## SMTP_HOST

SMTP server hostname.

### Example

```env
SMTP_HOST=smtp.hostinger.com
```

### Description

Specifies the mail server used by Nodemailer.

---

## SMTP_PORT

SMTP server port.

### Example

```env
SMTP_PORT=465
```

### Description

Common values:

```text
465 = Secure SSL/TLS
587 = STARTTLS
```

Recommended:

```env
SMTP_PORT=465
```

---

## SMTP_USER

SMTP authentication username.

### Example

```env
SMTP_USER=hello@yourdomain.com
```

### Description

Used to authenticate with the SMTP server.

---

## SMTP_PASS

SMTP authentication password.

### Example

```env
SMTP_PASS=your-secure-password
```

### Description

Password associated with the SMTP account.

### Important

Never commit this value to source control.

---

# Mail Configuration

---

## MAIL_TO

Destination email address for inquiry submissions.

### Example

```env
MAIL_TO=hello@yourdomain.com
```

### Description

All website inquiries will be delivered to this mailbox.

---

# Redis Configuration

Redis is used by BullMQ for queue processing.

---

## REDIS_HOST

Redis server hostname.

### Example

```env
REDIS_HOST=localhost
```

### Production Example

```env
REDIS_HOST=redis
```

### Description

Specifies the Redis server used by BullMQ.

---

## REDIS_PORT

Redis server port.

### Example

```env
REDIS_PORT=6379
```

### Description

Default Redis port.

---

# Frontend Configuration

---

## FRONTEND_URL

Allowed frontend origin.

### Example

```env
FRONTEND_URL=http://localhost:3001
```

Production:

```env
FRONTEND_URL=https://yourdomain.com
```

### Description

Used for CORS configuration and frontend integration.

---

# Future Variables

The following variables are planned for future releases.

---

## PostgreSQL

```env
DATABASE_URL=
```

Example:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/automation_agency
```

Used by Prisma ORM for database access.

---

## JWT Authentication

```env
JWT_SECRET=
JWT_EXPIRES_IN=7d
```

Used for authentication and authorization.

---

## Cloudflare Turnstile

```env
TURNSTILE_SECRET_KEY=
```

Used for bot protection on public forms.

---

## OpenAI

```env
OPENAI_API_KEY=
```

Used for future AI-powered services and automations.

---

# Security Guidelines

## Never Commit

The following values should never be committed:

```env
SMTP_PASS
DATABASE_URL
JWT_SECRET
TURNSTILE_SECRET_KEY
OPENAI_API_KEY
```

---

## Recommended Setup

Create separate environment files:

```text
.env
.env.development
.env.production
```

This allows environment-specific configurations while keeping production secrets isolated.

---

# Example Production Configuration

```env
NODE_ENV=production
PORT=3000

SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=hello@yourdomain.com
SMTP_PASS=super-secure-password

MAIL_TO=hello@yourdomain.com

REDIS_HOST=redis
REDIS_PORT=6379

FRONTEND_URL=https://yourdomain.com
```
