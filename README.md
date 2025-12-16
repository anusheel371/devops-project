# DevOps Portfolio Project

A production-style Node.js application with a fully automated CI/CD pipeline demonstrating real-world DevOps practices.

This project showcases containerization, private image registry management, Kubernetes deployment, and application monitoring with Grafana.

##Features

- Modern Node.js + Express app with responsive UI
- Built-in Prometheus metrics (`/metrics` endpoint) including custom HTTP request duration histogram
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

##📂 Project Structure
## 📂 Project Structure
devops-project / Repository
app/
├── index.js
├── package.json
docker/
├── Dockerfile
k8s/
├── deployment.yaml
├── service.yaml         
monitoring/
├── grafana.yaml
├── grafana-svc.yaml
├── .gitlab-ci.yml
└── README.md


##  CI/CD Pipeline

Triggered on push to `main` branch with three stages:

1. **build**  
   - Docker login to AWS ECR  
   - Build and push image to ECR (`:latest`)

2. **deploy**  
   - Start Minikube  
   - Create fresh ECR pull secret  
   - Deploy application and NodePort service  
   - Wait for pod readiness  
   - Print application URL

3. **monitoring**  
   - Deploy Grafana  
   - Wait for readiness  
   - Print Grafana URL

## ▶ How to Run

### Prerequisites
- Docker
- Minikube
- kubectl
- AWS CLI (configured with ECR access)
- GitLab Runner (local shell executor)

### Execute Pipeline
1. Push changes to `main` branch
2. Monitor GitLab CI pipeline
3. On completion:
   - Copy **App URL** from deploy stage → open in browser
   - Copy **Grafana URL** from monitoring stage → open in browser

### Access Application
- App URL (e.g., `http://127.0.0.1:xxxxx`) displays the portfolio landing page with tech tiles and description



