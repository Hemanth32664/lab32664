Employee Management System (Node.js + React) - Docker + Kubernetes
---------------------------------------------------------------
What you get:
- backend/ : Express backend using lowdb (JSON) with REST APIs
- frontend/: React single-page app
- Dockerfiles for frontend and backend
- docker-compose.yml for local testing
- k8s/ : Kubernetes manifests (deployments + services + configmap)

Quick local run (with Docker Compose)
1. Build and run:
   docker-compose up --build
2. Backend: http://localhost:5000
   Frontend: http://localhost:3000

Build images (for pushing to registry)
1. Backend:
   docker build -t your-dockerhub-username/emp-backend:latest ./backend
   docker push your-dockerhub-username/emp-backend:latest
2. Frontend:
   docker build -t your-dockerhub-username/emp-frontend:latest ./frontend
   docker push your-dockerhub-username/emp-frontend:latest

Kubernetes deploy (example)
1. Edit k8s/*-deployment.yaml and replace image names with your pushed images.
2. Apply:
   kubectl apply -f k8s/configmap-db.yaml
   kubectl apply -f k8s/backend-deployment.yaml
   kubectl apply -f k8s/backend-service.yaml
   kubectl apply -f k8s/frontend-deployment.yaml
   kubectl apply -f k8s/frontend-service.yaml
3. Get frontend external IP:
   kubectl get svc emp-frontend

Notes and next steps
- lowdb stores data in a JSON file. For production use, switch to PostgreSQL/MySQL.
- Consider using PersistentVolumes instead of ConfigMap for DB persistence.
- Add ingress and TLS for production.
