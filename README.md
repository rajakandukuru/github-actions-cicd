# End-to-End DevSecOps CI/CD Pipeline (GitHub Actions + Trivy + AWS ECS Fargate)

![CI/CD Status](https://github.com)

A production-grade, automated DevSecOps CI/CD pipeline built with **GitHub Actions** that tests a Node.js microservice, builds a hardened Alpine container image, enforces shift-left vulnerability scanning with **Aqua Trivy**, publishes immutable artifacts to **Amazon ECR**, and executes rolling deployments to **Amazon ECS on AWS Fargate**.

## Architecture Flow

```text
Developer Push (main)
       │
       ▼
┌─────────────────────────────────────────┐
│  Job 1: Continuous Integration (CI)     │
│  • Node.js 24 setup with npm caching    │
│  • Deterministic install (npm ci)       │
│  • Automated unit & API tests (Jest)    │
└────────────────────┬────────────────────┘
                     │ Passes ✔
                     ▼
┌─────────────────────────────────────────┐
│  Job 2: DevSecOps Build, Scan & Deploy  │
│  • Authenticate to AWS (OIDC / IAM)     │
│  • Build hardened node:24-alpine image  │
│  • Trivy CVE scan (blocks HIGH/CRITICAL)│
│  • Push SHA + latest tags to Amazon ECR │
│  • Render ECS Task Def & deploy to      │
│    Amazon ECS Fargate (zero-downtime)   │
└─────────────────────────────────────────┘
```

## Key DevSecOps & Cloud Engineering Highlights
* **Container Hardening & Attack Surface Reduction:** Upgrades Alpine OS libraries (`apk update && apk upgrade --no-cache`) and removes build-time global utilities (`npm`, `npx`, `yarn`) from the runtime layer to eliminate upstream `node-tar` CVEs and shrink image size.
* **Shift-Left Security Gate (`Trivy`):** Scans the locally built container image (`aquasecurity/trivy-action`) before pushing to Amazon ECR, failing the pipeline (`exit-code: 1`) if fixable `HIGH` or `CRITICAL` vulnerabilities are detected.
* **Immutable Artifact Traceability (`Amazon ECR`):** Tags every verified build with both the exact `${{ github.sha }}` commit hash and `latest` for deterministic deployments and rapid rollbacks.
* **Serverless Container Orchestration (`Amazon ECS Fargate`):** Dynamically renders the ECS Task Definition with the new ECR image URI and performs a rolling service update with stability verification (`wait-for-service-stability: true`).
* **IAM Federation Architecture (`GitHub OIDC`):** Designed around short-lived OIDC JWT tokens (`://githubusercontent.com` trusting `://amazonaws.com` scoped strictly to `repo:rajakandukuru/github-actions-cicd:*`) to eliminate long-lived static cloud keys in production environments. *(Note: When running inside restricted sandbox environments where Organization SCPs block `sts:AssumeRoleWithWebIdentity`, temporary scoped lab credentials are substituted).*

## Tech Stack
* **CI/CD Automation:** GitHub Actions
* **Container Security:** Aqua Security Trivy
* **Containerization:** Docker (`node:24-alpine`)
* **AWS Cloud Services:** Amazon ECR, Amazon ECS (Fargate), AWS IAM, Amazon VPC
* **Application & Testing:** Node.js 24, Express, Jest, Supertest
