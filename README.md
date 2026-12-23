# Full Stack Open: Containers

This repository contains my solutions for the Full Stack Open Containers course.

## Structure

- `answers/`: Text logs for CLI exercises (`exercise1.txt` to `exercise4.txt`, `exercise8.txt`, `exercise11.txt`).
- `todo-app/`: Containerized Todo application (backend, frontend, MongoDB, Redis, Nginx reverse proxy) with both development and production Docker Compose setups.
- `todo-tests/`: Playwright end-to-end tests running against the production Docker Compose stack on `http://localhost:8080`.
- `my-app/`: Containerized development and production configurations for my own Bloglist full-stack application.
- `.github/workflows/e2e-tests.yml`: GitHub Actions workflow building both Docker images, launching the production stack, and running Playwright E2E tests.

## My Full-Stack App Repository (Exercises 22 and 23)

- Repository: https://github.com/satvik426/full-stack-open-extension
