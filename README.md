# Task 5.2 – CI/CD Pipeline Using GitHub Actions

## Objective
Understand Continuous Integration (CI) and automate the build and testing process using GitHub Actions.

## Technologies Used
- Node.js
- Express.js
- Git and GitHub
- GitHub Actions
- YAML

## CI/CD Pipeline
This project uses GitHub Actions to automatically build and test a Node.js application.

The workflow configuration is stored in `.github/workflows/ci.yml`.

## Workflow Stages

1. **Trigger:** The workflow runs automatically when code is pushed to the `main` branch or a pull request targets `main`.
2. **Checkout:** Retrieves the source code from the GitHub repository.
3. **Set up Node.js:** Configures Node.js 22 on the Ubuntu runner.
4. **Install Dependencies:** Runs `npm install` to install required packages.
5. **Build Application:** Runs `node --check app.js` to validate JavaScript syntax.
6. **Run Tests:** Executes `npm test` to run automated application tests.

## Automated Tests
- Verifies that the homepage returns HTTP 200.
- Verifies that the health endpoint returns the expected healthy status.

## GitHub Actions Concepts
- **Workflow:** Automated CI pipeline.
- **Job:** Build and Test Node.js Application.
- **Runner:** GitHub-hosted Ubuntu environment.
- **Steps:** Individual tasks executed within the job.

## Result
The GitHub Actions workflow executed successfully after pushing code to the `main` branch. The build and automated tests passed.

## GitHub Repository
https://github.com/BSB00/task5-2-github-actions
