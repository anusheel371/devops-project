#!/bin/bash

echo " Starting cleanup of DevOps Portfolio Project..."


echo "Deleting application deployment and service..."
kubectl delete deployment devops-project --ignore-not-found
kubectl delete service devops-project-service --ignore-not-found
7
echo "Deleting Grafana..."
kubectl delete deployment grafana --ignore-not-found
kubectl delete service grafana --ignore-not-found


echo "Deleting monitoring namespace..."
kubectl delete namespace monitoring --ignore-not-found

# Delete ECR secret
echo "Deleting ECR secret..."
kubectl delete secret ecr-secret --ignore-not-found

echo "Deleting image from ECR..."
aws ecr batch-delete-image \
  --repository-name devops-project \
  --image-ids imageTag=latest \
  --region ap-south-1 || true

sleep 15s

echo "Stopping Minikube..."
minikube stop
echo "=================================================="
echo " Cleanup complete!"
echo "=================================================="