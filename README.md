# Containerized CI/CD Pipeline with GitHub Actions & GHCR

![CI/CD Status](https://github.com)

An automated end-to-end CI/CD pipeline built with GitHub Actions that runs unit tests, builds a production Docker container, and publishes versioned images to GitHub Container Registry (`ghcr.io`) using zero static secrets.

## Architecture
1. **Continuous Integration (CI):** Triggers on every push and pull request to `main`, installing dependencies via `npm ci` and executing Jest/Supertest suites.
2. **Continuous Delivery (CD):** Authenticates securely via short-lived `GITHUB_TOKEN` permissions, extracts Git SHA metadata, and pushes immutable container images to `ghcr.io`.
