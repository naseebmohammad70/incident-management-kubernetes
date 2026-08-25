# 🚨 Incident Management System on Kubernetes

A production-style **Incident Management System** deployed on a local Kubernetes cluster using **Minikube**.

The project demonstrates how a modern application can be containerized, deployed, monitored, and automatically scaled using Kubernetes.

---

## 🏗️ Architecture

```text
                         🌐 Browser
                              │
                              ▼
                       NGINX INGRESS
                              │
                              ▼
                      Frontend Service
                              │
                              ▼
                   ┌────────────────────┐
                   │   HTML / CSS / JS  │
                   │    Frontend × 2    │
                   └──────────┬─────────┘
                              │
                         REST API Calls
                              │
                              ▼
                      Backend Service
                              │
                 ┌────────────┼────────────┐
                 ▼            ▼            ▼
             Flask Pod    Flask Pod    Flask Pod
                 │            │            │
                 └────────────┼────────────┘
                              │
                              ▼
                           MongoDB
                              │
                       Persistent Volume
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
             ConfigMap                  Secret
                             
                    Kubernetes / Minikube
                              │
                       Metrics Server
                              │
                              ▼
                             HPA
                              │
                    Automatic Pod Scaling
                              │
                              ▼
                         Prometheus
                              │
                              ▼
                           Grafana

📌 Project Overview

The Incident Management System is a web-based application designed to manage and track incidents through a containerized microservice-style architecture.

The application consists of:

Frontend built with HTML, CSS and JavaScript
Backend REST API built with Python Flask
MongoDB for data storage
Kubernetes for container orchestration
Minikube for the local Kubernetes environment
NGINX Ingress for application routing
ConfigMap and Secret for configuration management
Persistent Volume for MongoDB storage
Metrics Server for Kubernetes resource metrics
Horizontal Pod Autoscaler for automatic scaling
Prometheus for monitoring
Grafana for visualization
🛠️ Technology Stack
Technology	Purpose
HTML	Frontend structure
CSS	Frontend styling
JavaScript	Frontend functionality
Python	Backend development
Flask	REST API
MongoDB	Database
Docker	Containerization
Kubernetes	Container orchestration
Minikube	Local Kubernetes cluster
NGINX Ingress	Traffic routing
ConfigMap	Application configuration
Secret	Sensitive configuration
Persistent Volume	Persistent database storage
Metrics Server	CPU/Memory metrics
HPA	Automatic scaling
Prometheus	Monitoring
Grafana	Visualization
