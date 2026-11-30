# Week 11 – Catching Bugs in Production with Sentry Answers

## Exercise 2

### 1. You didn't add any extra information to this error yourself. List everything Sentry recorded anyway.

Sentry automatically recorded the following information:

Error message: My first Sentry error!

File and line number: src/index.ts:578:9.

Stack trace: The sequence of function calls leading to the error.

Node.js version: v24.14.0.

Operating system: Windows 10.0.26200.

Environment: production.

HTTP request: GET /debug-sentry.

Request URL: http://localhost:3000/debug-sentry.

Transaction: GET /debug-sentry.

Browser/client: PostmanRuntime 7.53.0.

Request headers and body.

Breadcrumbs: Previous events, including database connection and console information.

Timestamp: Date and time when the error occurred.

Additional context: Runtime, memory, CPU, device and user information.

## Exercise 3 – Order matters

### 2. What happened when the handler was above the routes, and why?

The Sentry issue showed two events after testing. Express processes middleware and routes in the order they are registered. When the Sentry error handler is placed before the routes, it cannot catch errors passed to the error-handling middleware from routes registered later. Therefore, the Sentry error handler should be placed after all routes to capture errors correctly.

## Exercise 4 – Capturing errors in catch blocks

### 3. Why didn't errors inside try/catch automatically reach the Sentry Express error handler?

The try/catch block handles the errors locally. Because the errors are caught, they are not automatically passed to Express's error-handling middleware. Therefore, I used Sentry.captureException(error) inside each database route's catch block to send the errors to Sentry.

## Exercise 5 – Breadcrumbs and tags

### 4. What is the difference between a breadcrumb and a tag?

A breadcrumb records an action or event that happened before an error, helping us understand the sequence of events leading to the error. A tag adds searchable information to an error, allowing us to filter and group issues by feature.

### 5. When would you use each one?

I would use breadcrumbs to understand what happened before an error occurred. I would use tags to identify which feature or route group is associated with an error and to filter issues in Sentry.

### Exercise 6 – Centralized Error Reporting

 ## 6.You now send each error to Sentry. What does each tool give you that the other doesn't?

I created a reusable reportError() helper in src/utils/reportError.ts to centralize Sentry error reporting. It sets the feature tag and captures the exception using Sentry.

This avoids repeating the same error-reporting code in every route and makes the code easier to maintain. I tested it by temporarily using an incorrect database password and confirmed that the error was captured in Sentry with the correct feature tag.

### Exercise 7 – Zod Error Handling

## Question: Why is it a problem if Sentry fills up with errors that aren't bugs? Think about what happens when you get 200 alert emails a day.

I added a custom Express error handler to check whether the error is a ZodError. Validation errors return 400 Bad Request with validation details and are not reported to Sentry. Unexpected errors are reported through the reportError() helper and return 500 Internal Server Error.

## Question: Name one other kind of error that shouldn't go to Sentry, and one that always should.

I tested this by sending an invalid book payload. The API returned 400 Bad Request, and no new issue appeared in Sentry. This prevents expected client validation errors from being treated as production bugs.

### Exercise 8 – Environment Configuration

## Question: Why would a team want to see development and production errors separately?

I configured Sentry to use the NODE_ENV environment variable to distinguish between development and production environments. I tested both environments and confirmed that Sentry displays the correct environment tag for captured errors.

## Question: What could go wrong if /debug-sentry were left open in production?

I also restricted the /debug-sentry route so it is only registered when NODE_ENV is not production. In development, the route generates a test error and sends it to Sentry. In production, the route returns 404 Not Found because it is not registered.

This prevents the intentional error-testing endpoint from being exposed in production.

### Exercise 9 – Incident Report

## Question: What happened?**

When I requested `/items/999999`, the book did not exist in the database. The API returned a 500 Internal Server Error instead of a meaningful response.

## Question: How Sentry helped

Sentry captured a TypeError: `Cannot read properties of null (reading 'getDataValue')`. The stack trace identified the failing line in `src/index.ts`, and the breadcrumb `Fetch item 999999` showed which ID caused the error.

## Question: The fix

I added Zod validation to check that the ID is a positive integer and added a check for a missing book after querying the database. Invalid IDs now return 400 Bad Request, missing books return 404 Not Found, and existing books return 200 OK. Expected validation and not-found errors are not reported to Sentry.

## Question: Prevention

I could have caught this issue earlier by writing unit and integration tests for existing IDs, missing IDs, and invalid IDs. Checking for null database results and validating route parameters would also prevent this type of error.