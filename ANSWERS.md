# Week 11 – Code Quality with SonarQube Question and Answers

### 1. What does docker ps show you? Which columns tell you that SonarQube is running, and on which port?

The docker ps command shows all currently running Docker containers. The STATUS column tells me whether the container is running. The PORTS column shows which ports are mapped between my computer and the container. SonarQube was available on port 9000, so I could open it in my browser using http://localhost:9000.

### 2. Why run SonarQube in Docker instead of installing it directly on your computer?

Running SonarQube in Docker is easier because I don't need to install and configure all its dependencies directly on my computer. Docker keeps the environment separate and makes it easier to start, stop and manage SonarQube. It also makes the setup more consistent across different computers.

### 3. Did your project pass or fail the quality gate? How many issues did SonarQube find?

My project initially failed the quality gate because some conditions were not fulfilled, including code coverage. I worked on fixing the reported issues and adding tests. After making improvements, my quality gate passed.

SonarQube initially reported open issues, but I worked on fixing them until the open issue count reached zero.

### 4. Depending on the version, SonarQube groups issues either by quality (Security, Reliability, Maintainability) or by type (Vulnerability, Bug, Code Smell). Explain each of the three groups your SonarQube uses, with an example.

My SonarQube version groups issues into Security, Reliability and Maintainability.

Security: Problems that could make an application vulnerable to attacks. For example, exposing passwords or sensitive information in the source code.

Reliability: Problems that could cause the application to behave incorrectly or crash. For example, not handling a database connection error properly.

Maintainability: Problems that make code difficult to understand or maintain. For example, duplicated code or unnecessary complexity.

These categories help developers understand what kind of problems they need to fix.

### 5. SonarQube, your tests and Sentry all help you find problems. What does each one find that the others can't?

SonarQube: Finds code quality problems, security issues, bugs and code smells by analysing the source code.

Vitest: Runs automated tests to check whether the application behaves as expected. It helps find errors in the functionality.

Sentry: Monitors errors that happen when the application is running. It helps developers identify runtime exceptions and understand what went wrong.

They have different purposes and work together to improve the application.

### 6. Your package.json goes to GitHub. What could someone do with your SonarQube token if they found it there? What about a database password or a Sentry DSN?

If someone finds my SonarQube token, they might be able to access or modify SonarQube information with the permissions given to that token.

If someone finds my database password, they could potentially connect to my database and access, change or delete data.

If someone finds my Sentry DSN, they could potentially send unwanted events to my Sentry project or misuse its event quota.

That is why sensitive information should be stored in environment variables in a .env file and that file should be added to .gitignore. Secrets should never be committed to GitHub.

### 7. Why is it better to put settings like the project key in sonar-project.properties instead of writing everything in one long command?

It is better because the configuration is stored in one place and is easier to read, understand and maintain. I don't need to remember or write a long command every time I run SonarQube. It also makes the project configuration easier for other developers to use.

### 8. What changed in the numbers, and why? Why is it a problem when a tool reports issues in code you didn't write?

The numbers changed when I fixed code quality issues and added tests. The number of open issues decreased, and the coverage percentage changed as I added tests.

It is a problem when a tool reports issues in code I didn't write because third-party libraries or generated files can produce warnings that are not related to my own code. It can make the report confusing and hide the important problems in my project. That is why exclusions are useful.

### 9. Why run your tests after every fix, even when the change looks small?

I run tests after every fix to make sure the changes work correctly and do not break existing functionality. Even a small change can introduce new errors. Running tests regularly helps me find problems early.

### 10. Choose one of your fixes. Is the code easier to read now? Explain why or why not.

One of my fixes was handling the database connection promise properly. I used void when calling the function because the promise was intentionally not awaited.

This makes the intention clearer and helps address the issue reported by SonarQube. The code is easier to understand because it shows that the promise is intentionally handled without awaiting it.

### 11. Compare the coverage percentage in SonarQube with the table Vitest prints. Are they the same? If not, why might they differ?

The coverage percentages in SonarQube and Vitest may not always be the same. Vitest calculates coverage using the test coverage report, while SonarQube imports the coverage report and analyses the files included in its configuration.

They can differ because of different file inclusions, exclusions, source paths or coverage metrics. For example, one report might include generated files while the other excludes them.

### 12. Why does the script use && between the two commands? What happens if a test fails?

The && operator makes sure that the second command runs only if the first command finishes successfully.

In my script, the tests run first and SonarQube analysis runs afterwards.

If a test fails, the first command returns an error and the SonarQube analysis will not run. This prevents analysing the project when the tests have failed.