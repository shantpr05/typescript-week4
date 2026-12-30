# Week 12 – Continuous Integration with GitHub Actions

[![CI](https://github.com/shantpr05/typescript-week4/actions/workflows/ci.yml/badge.svg?branch=week12%2Fci)](https://github.com/shantpr05/typescript-week4/actions/workflows/ci.yml)

## Overview

This assignment focuses on setting up and improving Continuous Integration (CI) using GitHub Actions for a TypeScript project. The goal was to automate type checking, testing, code coverage, and enforce quality requirements through pull requests.

## Exercises

### Exercise 1 – GitHub Actions
- Created a GitHub Actions workflow.
- Configured CI to run automatically on pushes and pull requests.
- Used Ubuntu as the runner environment.

### Exercise 2 – Node.js Setup
- Configured Node.js using `actions/setup-node`.
- Installed project dependencies using `npm ci`.
- Automated the test execution with `npm test`.

### Exercise 3 – Red Test
- Introduced an intentional failing test.
- Verified that GitHub Actions detected the failure.
- Fixed the test and confirmed that CI passed again.

### Exercise 4 – TypeScript Type Checking
- Added a TypeScript type-checking step to the CI workflow.
- Used `npm run typecheck` to detect type errors.
- Verified that CI failed when an intentional type error was introduced.
- Fixed the error and confirmed that the workflow passed.

### Exercise 5 – Node.js Versions
- Configured a Node.js version matrix.
- Tested the project with Node.js 22, 24 and 26.
- Verified that the workflow passed across all configured versions.

### Exercise 6 – Branch Protection
- Configured branch protection rules for `week12/ci`.
- Required changes to be submitted through pull requests.
- Used CI status checks to help protect the main assignment branch.

### Exercise 7 – CI Status Badge
- Added a GitHub Actions CI status badge to the project README.
- The badge displays the workflow status for the `week12/ci` branch.

### Exercise 8 – Test Coverage
- Configured Vitest coverage using the V8 provider.
- Set global coverage thresholds to 80% for:
  - Statements
  - Branches
  - Functions
  - Lines
- Added coverage reporting to the CI workflow.
- Uploaded the coverage report as a GitHub Actions artifact.
- Verified that CI failed when coverage fell below the required threshold and passed after restoring the missing tests.

## CI Workflow

The GitHub Actions workflow (`.github/workflows/ci.yml`) performs the following checks:

1. Checks out the repository.
2. Sets up Node.js using a version matrix (22.x, 24.x and 26.x).
3. Installs dependencies using `npm ci`.
4. Checks TypeScript types using `npm run typecheck`.
5. Runs automated tests using `npm test`.
6. Runs test coverage on Node.js 22.x.
7. Uploads the coverage report as an artifact.

## Technologies Used

- TypeScript
- Node.js
- Vitest
- GitHub Actions
- Git and GitHub
- npm

## Screenshots

Screenshots documenting the exercises are available in the `screenshots/` directory.

## Learning Outcomes

Through this assignment, I learned how to:

- Configure automated CI pipelines using GitHub Actions.
- Run automated tests and TypeScript type checking in CI.
- Test code against multiple Node.js versions.
- Enforce code coverage thresholds.
- Upload and inspect CI coverage artifacts.
- Protect branches using pull request requirements.
- Identify and fix failing CI checks.

## Branch

The completed assignment work is available on the `week12/ci` branch.