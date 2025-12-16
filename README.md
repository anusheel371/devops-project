# DevOps Portfolio Project

A production-style Node.js application with a fully automated CI/CD pipeline demonstrating real-world DevOps practices.

This project showcases containerization, private image registry management, Kubernetes deployment, and application monitoring with Grafana.

##Features

- Modern Node.js + Express app with responsive UI
- Docker containerization
- Image storage in private AWS ECR repository
- Fully automated GitLab CI/CD pipeline
- Local Kubernetes deployment using Minikube
- Grafana for real-time metrics visualization
- End-to-end automation: push to `main` → build → deploy → monitoring

##Tech Stack

- **Application**: Node.js, Express, prom-client
- **Containerization**: Docker
- **Registry**: AWS ECR (private)
- **Orchestration**: Kubernetes (Minikube with Docker driver)
- **CI/CD**: GitLab CI (local shell executor)
- **Monitoring**: Grafana (direct metrics access via port-forward)


##  CI/CD Pipeline

Triggered on push to `main` branch with three stages:

1. **Build**  
   - Docker login to AWS ECR  
   - Build and push image to ECR (`:latest`)

2. **Deploy**  
   - Start Minikube  
   - Create fresh ECR pull secret  
   - Deploy application and NodePort service  
   - Wait for pod readiness  
   - Print application URL

3. **Monitoring**  
   - Deploy Grafana  
   - Wait for readiness  
   - Print Grafana URL

## ▶ How to Run

### Prerequisites
- Docker
- Minikube
- Kubectl
- AWS CLI (configured with ECR access using IAM)
- GitLab Runner (Local shell executor)

### Execute Pipeline
1. Push changes to `main` branch
2. Monitor GitLab CI pipeline
3. On completion:
   - Open two windows of MAC Terminal
   - Create Minikube service using the following command: "minikube service devops-project-service" and access it using the URL:- http://localhost:5000/
   - Do port forwarding of application  using the following command: "kubectl port-forward deployment/devops-project 9095:5000" and access it using the URL:- http://localhost:9095/metrics

### Access Application
- Exposing service using Minikube and accessing it using given URL.
- App URL (e.g., `http://127.0.0.1:xxxxx`) displays the portfolio landing page with tech tiles and description



