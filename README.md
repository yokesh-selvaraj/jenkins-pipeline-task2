# Automated CI/CD Pipeline Using Jenkins and Docker

## 1. Project Overview

This project demonstrates the implementation of an automated Continuous Integration and Continuous Deployment (CI/CD) pipeline for a sample Node.js web application using Jenkins and Docker.

The primary objective is to automate the application dependency installation, testing, Docker image building, and container deployment process using Jenkins.

Whenever the pipeline is executed, Jenkins retrieves the application source code from the GitHub repository, installs the required dependencies, executes application tests, builds a Docker image, and deploys the application inside a Docker container.


## 2. Project Objectives

- Develop a sample Node.js web application.
- Manage application source code using Git and GitHub.
- Configure Jenkins for CI/CD pipeline automation.
- Integrate GitHub with Jenkins using Pipeline from SCM.
- Configure Node.js using the Jenkins NodeJS plugin.
- Automate application dependency installation.
- Automate application testing.
- Build Docker images using Jenkins.
- Deploy Node.js applications inside Docker containers.
- Verify application availability after deployment.


## 3. Project Architecture


```text
              Developer
                  |
                  |
           Node.js Application
                  |
                  |
              Git Commit
                  |
                  |
             Push to GitHub
                  |
                  |
           GitHub Repository
                  |
                  |
                Jenkins
                  |
                  |
           Pipeline Execution
                  |
          +-------+-------+
          |               |
       Build             Test
          |               |
     npm install       npm test
          |               |
          +-------+-------+
                  |
                  |
             Docker Build
                  |
                  |
          Docker Image Created
                  |
                  |
          Container Deployment
                  |
                  |
          Docker Container
                  |
                  |
         Node.js Application
                  |
                  |
           localhost:3000
```

## 4. Project Directory Structure

```text
jenkins-pipeline-task2/
│
├── Jenkinsfile
├── Dockerfile
├── .dockerignore
├── server.js
├── app.js
├── package.json
├── package-lock.json
├── test/
│
└── README.md
```

### File Description

| File | Description |
|---|---|
| Jenkinsfile | Defines the Jenkins CI/CD pipeline stages and execution steps |
| Dockerfile | Contains instructions to build the Docker image |
| .dockerignore | Excludes unnecessary files from the Docker build context |
| server.js | Node.js application server |
| app.js | Application logic |
| package.json | Project configuration and npm scripts |
| package-lock.json | Locks dependency versions |
| test/ | Contains application test files |
| README.md | Project documentation |


## 5. Node.js sample application setup

<img width="1280" height="800" alt="nodejs sample app task2" src="https://github.com/user-attachments/assets/34389345-0398-4db6-b744-b99b426f11f5" />


**Configuration Details:**

- Tool Name: NodeJS-22
- Version: Node.js 22
- Installation Method: Automatic installation


### Jenkins Configuration

<img width="1280" height="800" alt="jenkins ui task2" src="https://github.com/user-attachments/assets/91f71460-df11-4430-a716-5ebc1c895dc1" />


## 6. Docker Image Building

Docker image creation is automated through the Jenkins pipeline.

```bash
docker build -t nodejs-jenkins-app:latest .
```

**Docker Image Name:**

`nodejs-jenkins-app:latest`

### Run Docker Container

```bash
docker run -d \
  --name nodejs-jenkins-container \
  -p 3000:3000 \
  --restart unless-stopped \
  nodejs-jenkins-app:latest
```

## 9. Jenkins CI/CD Pipeline

The Jenkins pipeline is configured using the `Jenkinsfile`.


### Pipeline Execution Flow

```text
        Jenkins Pipeline
                |
                |
         GitHub Checkout
                |
                |
          Node.js Setup
                |
                |
          Build Stage
                |
           npm install
                |
                |
           Test Stage
                |
             npm test
                |
                |
          Tests Successful?
                |
                |
          Docker Build
                |
                |
        Docker Image Created
                |
                |
       Remove Previous Container
                |
                |
        Create New Container
                |
                |
       Application Deployment
                |
                |
        Pipeline Completed
                |
                |
          SUCCESS
```

## 10. Docker Configuration

Docker is integrated with Jenkins to automate container image building and application deployment.

- Installed Docker Engine on Ubuntu.
- Verified Docker installation.
- Configured Jenkins user permissions to execute Docker commands.
- Created a Dockerfile for the Node.js application.
- Created a `.dockerignore` file to exclude unnecessary files.
- Integrated Docker commands into the Jenkins pipeline.


## 11. Jenkins Pipeline Execution and Verification

The Jenkins pipeline was executed successfully using the Build Now option.

### Pipeline Verification

| Component | Verification |
|---|---|
| GitHub Integration | Source code retrieved successfully |
| Node.js Configuration | Node.js tool configured successfully |
| Build Stage | npm install completed successfully |
| Test Stage | npm test completed successfully |
| Docker Image | Image built successfully |
| Container Deployment | Container started successfully |
| Application | Accessible through port 3000 |
| Jenkins Pipeline | Finished: SUCCESS |

### Successful Pipeline Execution

The Jenkins console output confirmed successful execution of the pipeline.

**Final Build Status:**

<img width="1280" height="800" alt="jenkins pipeline deployed sucessfully" src="https://github.com/user-attachments/assets/a8c7e992-97a3-48af-b4c8-be918b8d94f4" />


### Application Verification

<img width="1280" height="800" alt="nodejs sample application" src="https://github.com/user-attachments/assets/6fda3ee4-2d40-422e-8f0a-e4214311d1e4" />


The application was verified after successful Docker container deployment.



