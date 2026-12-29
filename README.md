# Week 11 – Code Quality with SonarQube

## Project Overview

This assignment focuses on improving code quality and reliability in the TypeScript backend project.

I used **SonarQube** to analyse the source code, **Vitest** to run automated tests and measure code coverage, and **Sentry** to monitor application errors.

The goal was to identify and fix code quality issues, improve test coverage and understand how these tools support software development.

## Technologies Used

- **TypeScript** – Main programming language.
- **Node.js** – JavaScript runtime.
- **Express** – Backend web framework.
- **PostgreSQL** – Database.
- **Docker and Docker Compose** – Running services in containers.
- **Vitest** – Automated testing and code coverage.
- **SonarQube** – Static code analysis and quality gate.
- **Sentry** – Application error monitoring.
- **Zod** – Data validation.

## SonarQube Setup

SonarQube runs in Docker and is available locally at:

`http://localhost:9000`

The project configuration is stored in `sonar-project.properties`.

This file contains settings such as the project key, source directories, test directories and coverage report location.

## Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/shantpr05/typescript-week4.git
cd typescript-week4
npm install
```

Create a local `.env` file using `.env.example` as a reference. Add your own environment values. Do not commit passwords, tokens or other secrets.

## Running Docker

Start the Docker services:

```bash
docker compose up -d
```

Check running containers:

```bash
docker ps
```

## Running Tests

Run all automated tests:

```bash
npm test
```

Run tests with code coverage:

```bash
npm run test:coverage
```

Vitest generates a coverage report that SonarQube can import.

## Running SonarQube Analysis

Run the SonarQube analysis:

```bash
npm run sonar
```

The script runs the tests with coverage first and then starts the SonarQube scanner.

The `&&` operator ensures that the SonarQube analysis only runs if the tests complete successfully.

After the analysis, open the SonarQube dashboard:

`http://localhost:9000`

Select the project **Items Project** to review code quality, issues, coverage and the quality gate.

## What I Worked On

During this assignment, I:

- Configured SonarQube to analyse the TypeScript project.
- Connected the Vitest coverage report to SonarQube.
- Added automated tests for the application and quality gate demonstration code.
- Reviewed and fixed issues reported by SonarQube.
- Improved error handling for database and model initialization promises.
- Disabled the Express `X-Powered-By` response header.
- Reviewed code coverage and quality gate results.
- Used `.gitignore` to exclude generated files and local configuration.
- Reviewed how Sentry helps monitor errors when the application is running.

## Tools and Their Purposes

| Tool | Purpose |
|---|---|
| SonarQube | Analyses source code and identifies code quality issues. |
| Vitest | Tests application functionality and measures coverage. |
| Sentry | Monitors runtime errors in the application. |

## Results

The project initially failed the SonarQube quality gate because some conditions, including code coverage, were not fulfilled.

After reviewing the analysis, fixing issues and adding tests, I improved the project and achieved a passing quality gate.

The assignment helped me understand the importance of automated testing, static code analysis and runtime error monitoring.

## Screenshots

Screenshots showing the assignment work and SonarQube results are available in the `screenshots` folder.

