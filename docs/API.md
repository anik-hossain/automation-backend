# API Documentation

## Base URL

```text
http://localhost:3000/api
```

## Inquiry Endpoints

### Send Inquiry

**POST** `/mail/send`

#### Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 555 123 4567",
  "company": "Acme Inc",
  "budget": "$5,000 - $10,000",
  "projectType": "Business Process Automation",
  "requirements": "We want to automate our lead management workflow."
}
```

#### Success Response

```json
{
  "success": true,
  "message": "Inquiry received successfully",
  "data": null
}
```

#### Error Response

```json
{
  "success": false,
  "message": "Too many requests"
}
```
