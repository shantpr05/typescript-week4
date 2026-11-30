# Week 11 – Catching Bugs in Production with Sentry

## Overview

This assignment focuses on integrating **Sentry** into a TypeScript, Express.js and Sequelize application to monitor errors, track application issues and improve error handling.

The implementation demonstrates how to capture exceptions, add contextual information using breadcrumbs and tags, validate requests, and handle expected errors without reporting them as application bugs.

## Technologies Used

- TypeScript
- Node.js
- Express.js
- Sequelize
- PostgreSQL
- Zod
- Sentry (`@sentry/node`)
- Docker

## Features Implemented

### 1. Sentry Configuration
- Configured Sentry using `instrument.ts`.
- Loaded the Sentry DSN from environment variables.
- Configured development and production environments.
- Kept sensitive configuration in `.env`, excluded from Git.

### 2. Error Monitoring
- Centralized error reporting using a reusable `reportError()` helper.
- Captured application exceptions in Sentry.
- Added breadcrumbs to provide context about application requests.
- Used feature tags to identify where errors occurred.

### 3. Error Handling and Validation
- Added custom Express error handling middleware.
- Used Zod to validate request data and route parameters.
- Returned appropriate HTTP status codes for validation and application errors.

### 4. Exercise 9 – Error Investigation and Fix

Investigated an error caused by requesting a book that did not exist.

Sentry identified the issue:

`Cannot read properties of null (reading 'getDataValue')`

The stack trace identified the failing line, and the breadcrumb showed the requested ID.

**Implemented solution:**
- Existing book ID: `200 OK`
- Non-existing book ID: `404 Not Found`
- Invalid book ID: `400 Bad Request`
- Unexpected errors: captured and reported to Sentry.

Expected validation and not-found errors are handled without creating unnecessary Sentry issues.

## Project Structure

```text
typescript-week4/
├── instrument.ts
├── src/
│   ├── index.ts
│   └── utils/
│       └── reportError.ts
├── screenshots/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js and npm
- PostgreSQL
- Docker (if using the project's Docker database setup)
- A Sentry account and project

### 1. Clone the repository

```bash
git clone https://github.com/shantpr05/ypescript-week4.git
cd typescript-week4
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

Add your database configuration and Sentry DSN.

```env
SENTRY_DSN=your_sentry_dsn
NODE_ENV=development
```

Use your own database environment values as required by the project.

**Note:** Never commit your actual `.env` file or expose your Sentry DSN.

### 4. Start the application

```bash
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check TypeScript types |
| `npm run lint` | Run ESLint |

## Verification

The following scenarios were manually tested using Insomnia:

| Scenario | Expected result |
|---|---|
| Existing book ID | 200 OK |
| Missing book ID | 404 Not Found |
| Invalid book ID (`abc`) | 400 Bad Request |
| Debug route in development | Error captured by Sentry |
| Debug route in production | 404 Not Found |

TypeScript type checking completed successfully using:

```bash
npm run typecheck
```

## Screenshots

The `screenshots/` directory contains evidence of the Sentry exercises, including:

- Initial error capture
- Database error monitoring
- Feature-based filtering
- Zod validation
- Development and production environment testing

## Learning Outcomes

Through this assignment, I gained practical experience in:

- Integrating Sentry into a TypeScript backend application.
- Monitoring and investigating application errors.
- Understanding stack traces and breadcrumbs.
- Implementing structured error handling.
- Validating API requests with Zod.
- Handling missing database records safely.
- Distinguishing expected client errors from unexpected server errors.