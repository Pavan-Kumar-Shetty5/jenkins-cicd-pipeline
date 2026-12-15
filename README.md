# Jenkins CI/CD Pipeline using Docker

## Project Overview

This project demonstrates Continuous Integration and Continuous Deployment (CI/CD) using Jenkins and Docker. It automates the process of building a Docker image and deploying a Node.js application inside a Docker container.

## Technologies Used

- **Jenkins** – CI/CD automation
- **Docker** – Application containerization
- **Node.js** – Backend application
- **Git & GitHub** – Version control
- **PowerShell** – Command-line operations
- **Windows** – Development environment

## CI/CD Pipeline Workflow

1. Prepare project files in the Jenkins workspace.
2. Build a Docker image using the Dockerfile.
3. Remove the previously running application container.
4. Deploy the updated application in a new Docker container.
5. Verify deployment using Docker commands.

## Project Architecture

Local Project → Jenkins Pipeline → Docker Image Build → Docker Container Deployment → Running Node.js Application

## Project Structure

```text
jenkins-cicd-pipeline/
│
├── Dockerfile
├── Dockerfile.jenkins
├── Jenkinsfile
├── app.js
├── package.json
└── README.md
```

## How to Run

**1. Clone the repository**

```bash
git clone https://github.com/Pavan-Kumar-Shetty5/jenkins-cicd-pipeline.git
```

**2. Build the Docker image**

```bash
docker build -t jenkins-cicd-app .
```

**3. Run the application**

```bash
docker run -d -p 3000:3000 --name jenkins-test jenkins-cicd-app
```

**4. Access the application**

```text
http://localhost
