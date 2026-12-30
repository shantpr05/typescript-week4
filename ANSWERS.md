# Week 12 – Continuous Integration with GitHub Actions Answers

### Question: What do on ,runs-on ,when you only pushed the branch?
Question	Answer
### on	
Defines which GitHub events trigger the workflow.
### runs-on
Defines the machine/runner where the job runs.
### strategy.matrix	
Runs the job with multiple configurations, such as different Node versions.
###steps	
The individual actions and commands executed in a job.
### Why did nothing happen when you only pushed the branch?	
The workflow listens for pushes to week12/ci and pull requests targeting week12/ci. A push to a different branch does not match those filters.

### Question: Why can a test pass on your laptop but fail in CI? Think of why the video's first run failed.

A test can pass locally but fail in CI because the environments may be different. They might use different Node.js versions, operating systems, dependencies or environment variables. CI also starts with a clean environment, so missing files, incorrect configurations or dependencies that were only installed locally can cause failures.

## Exercise 2 – Read the report

**How many jobs ran, and why?**

Two jobs ran because the GitHub Actions workflow uses a matrix with two Node.js versions: 20.x and 22.x. GitHub Actions runs the same job separately for each version.

**Why can a test pass on your laptop but fail in CI?**

A test can pass locally but fail in CI because the environments may be different. They might use different Node.js versions, operating systems, dependencies or environment variables. CI also starts with a clean environment, so missing files or incorrect configurations can cause failures.

### Exercise 3 – Red on purpose

**Why is a red cross on the pull request better than one after merging?**

A red cross on a pull request helps detect problems before the code is merged into the main working branch. It prevents broken code from entering the shared branch and gives the developer an opportunity to fix the problem first.

**Which event starts the new run on week12/ci?**

The push event starts a new workflow run on week12/ci after the pull request is merged.

**Did the typecheck catch the possibly-null bug from Week 11 Exercise 9?**

The typecheck step checks TypeScript errors before running the tests. It catches type errors, including possible null-related errors when strict null checks are enabled.

**What is the difference between npm ci and npm install?**
- npm install installs dependencies and can update package-lock.json.
- npm ci installs dependencies exactly according to package-lock.json and does not modify it.
**Why does CI use npm ci?**
It provides consistent and reproducible dependency installation in the CI environment.

**What does branch protection do beyond CI?**

Branch protection prevents developers from directly pushing changes to protected branches and can require pull requests and successful status checks before merging. It helps maintain code quality and protects the main branch.