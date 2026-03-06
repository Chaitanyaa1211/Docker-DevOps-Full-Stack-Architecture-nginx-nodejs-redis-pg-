# Docker DevOps Full Stack Architecture Dashboard

## Project Overview

This project demonstrates a **multi-container DevOps architecture** built using Docker and Docker Compose.

The application provides a **visual dashboard** that illustrates how a modern backend system works using:

* **Nginx** as a reverse proxy
* **Node.js** as the application server
* **Redis** for caching
* **PostgreSQL** as the database

When the application is opened in a browser, it shows a **visual architecture diagram** and dynamically retrieves data from the backend services.

---

# Architecture

The request flow in this project:

```
User
 │
 ▼
Nginx Reverse Proxy
 │
 ▼
Node.js Application Server
 │
 ├── Redis Cache
 │
 └── PostgreSQL Database
```

### Request Flow

1. The user accesses the application through the browser.
2. **Nginx** receives the request and forwards it to the Node.js backend.
3. **Node.js** processes the request.
4. The application checks **Redis** for cached data.
5. If the data is not cached, it stores and retrieves data from **PostgreSQL**.
6. The result is returned to the user and displayed on the dashboard.

---

# Technologies Used

* Docker
* Docker Compose
* Nginx
* Node.js
* Express.js
* Redis
* PostgreSQL

---

# Project Structure

```
docker-devops-fullstack
│
├── docker-compose.yml
│
├── nginx
│   └── default.conf
│
└── app
    ├── Dockerfile
    ├── package.json
    ├── server.js
    └── index.html
```

### docker-compose.yml

Defines and runs the multi-container application.

### nginx/default.conf

Nginx reverse proxy configuration.

### Dockerfile

Builds the custom Node.js container image.

### server.js

Node.js backend server that interacts with Redis and PostgreSQL.

### index.html

Visual dashboard showing the architecture and visit counter.

---

# Features

* Visual representation of a DevOps architecture
* Reverse proxy using Nginx
* Node.js backend API
* Redis caching layer
* PostgreSQL persistent database
* Multi-container environment using Docker Compose
* Dynamic visit counter stored in Redis/PostgreSQL

---

# Setup Instructions

## 1 Clone the Repository

```
git clone https://github.com/yourusername/docker-devops-fullstack.git
cd docker-devops-fullstack
```

---

## 2 Start the Application

Build and run containers:

```
docker compose up --build
```

Run in background (optional):

```
docker compose up -d
```

---

## 3 Verify Containers

Check running containers:

```
docker ps
```

Expected services:

* nginx
* node application
* redis
* postgres

---

# Access the Application

Open in browser:

```
http://localhost:8080
```

The page will display:

```
Nginx → Node.js → Redis → PostgreSQL
```

along with a **dynamic visit counter**.

---

# Docker Concepts Demonstrated

### Reverse Proxy

Nginx routes incoming traffic to the Node.js backend container.

### Multi-Container Architecture

The application is composed of four separate services:

* Nginx
* Node.js
* Redis
* PostgreSQL

### Container Networking

Docker Compose automatically creates a network where services communicate using their service names.

Example:

```
redis://redis:6379
postgres://postgres:5432
```

### Persistent Storage

PostgreSQL uses a Docker volume to store database data:

```
postgres-data:/var/lib/postgresql/data
```

This ensures data persists even if containers are restarted.

### Caching Layer

Redis stores cached values to improve application performance.

---

# Useful Docker Commands

Start containers

```
docker compose up
```

Run containers in background

```
docker compose up -d
```

Stop containers

```
docker compose down
```

View logs

```
docker compose logs
```

List running containers

```
docker ps
```

---

# DevOps Concepts Demonstrated

* Containerized application deployment
* Multi-container microservice architecture
* Reverse proxy configuration
* Caching with Redis
* Database container management
* Infrastructure defined with Docker Compose

---

# Future Improvements

Possible improvements for this project:

* Add container **health checks**
* Use **environment variables (.env)**
* Add **CI/CD pipeline using Jenkins**
* Add **monitoring with Prometheus and Grafana**
* Deploy to **AWS using ECS or Kubernetes**

---

# Author

Chaitanya
Linux | Docker | DevOps

