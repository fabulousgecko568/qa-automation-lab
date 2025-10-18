# 🧪 QA Automation Lab (Podman Edition)

A ready-to-run QA automation environment using **Podman Compose**.  
Includes Jenkins, Selenium Grid, Cypress, Pytest, and OWASP Juice Shop — all wired up for local learning.

## 🚀 Quick Start

1. Install Podman and podman-compose.
2. Clone this repo and start it:
   ```bash
   podman-compose up --build
   ```
3. Open Jenkins → [http://localhost:8080](http://localhost:8080)
4. Juice Shop is available at [http://localhost:3000](http://localhost:3000)

---

## 🧩 Run Tests in Jenkins

1. Open Jenkins → “New Item” → “Pipeline”
2. Name it `pytest-lab` or `cypress-lab`
3. Under “Pipeline script”, paste one of the provided Jenkinsfiles:
   - `jenkins/Jenkinsfile-pytest`
   - `jenkins/Jenkinsfile-cypress`
4. Click **Build Now** and watch the tests run!

---

## 🧠 What You’ll Learn
- Automating API and UI tests using Pytest & Cypress
- Running automation from Jenkins pipelines
- Testing against real-world web apps (Juice Shop)
- Rootless container orchestration with Podman
