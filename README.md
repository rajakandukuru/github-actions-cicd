# End-to-End DevSecOps CI/CD Pipeline (GitHub Actions + Trivy + AWS ECS Fargate)

![CI/CD Status](https://github.com)

A production-grade, automated DevSecOps CI/CD pipeline that tests a Node.js microservice, builds and hardens a minimal Alpine container image, enforces container vulnerability scanning with **Trivy**, publishes immutable artifacts to **Amazon ECR**, and executes rolling deployments to **Amazon ECS on AWS Fargate**.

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
│  • Build hardened node:24-alpine image  │
│  • Trivy CVE scan (blocks HIGH/CRITICAL)│
│  • Push SHA + latest tags to Amazon ECR │
│  • Render ECS Task Def & deploy to      │
│    Amazon ECS Fargate (zero-downtime)   │
└─────────────────────────────────────────┘
```

## Key DevSecOps & Cloud Practices Implemented
* **Container Hardening:** Upgrades Alpine OS libraries (`apk upgrade --no-cache`) and strips unused global package managers (`npm`, `npx`, `yarn`) from the runtime image to eliminate upstream `node-tar` CVEs and shrink attack surface.
* **Shift-Left Security Gate:** Integrates `aquasecurity/trivy-action` prior to registry push, failing the build (`exit-code: 1`) if fixable `HIGH` or `CRITICAL` OS/library vulnerabilities are detected.
* **Immutable Image Tagging:** Tags every release with both `${{ github.sha }}` and `latest` in Amazon ECR for full traceability and instant rollback capability.
* **Serverless Container Orchestration:** Deploys containerized workloads on **AWS Fargate** (`awsvpc` networking mode) with automated task definition rendering and service stability verification.
* **OIDC-Ready IAM Federation:** Includes least-privilege IAM trust policy architecture (`://githubusercontent.com`) for keyless federation in production AWS accounts.

## Tech Stack
* **CI/CD & Automation:** GitHub Actions
* **Security Scanning:** Aqua Security Trivy
* **Containerization:** Docker (`node:24-alpine`)
* **Cloud Infrastructure:** Amazon ECR, Amazon ECS (Fargate), AWS IAM, Amazon VPC
* **Application & Testing:** Node.js, Express, Jest, Supertest
