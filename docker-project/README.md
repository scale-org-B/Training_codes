# Full-Stack Docker Project (Node.js + Postgres + Nginx)

This project demonstrates a complete Docker workflow: custom image build,
multi-container orchestration with Compose, persistent storage, and
container networking.

## Project Structure
```
docker-project/
 ├── app/
 │    ├── Dockerfile
 │    ├── server.js
 │    └── package.json
 ├── nginx/
 │    └── nginx.conf
 └── docker-compose.yml
```

## How to Run

1. Unzip the project and open a terminal inside the `docker-project` folder.

2. Build and start all services:
   ```
   docker compose up -d --build
   ```

3. Check that all three containers are running:
   ```
   docker ps
   ```
   You should see `nodeapp`, `postgresdb`, and `nginxproxy`.

4. Test in your browser:
   Open http://localhost:8080
   You should see: `Hello from Node.js! DB time: <timestamp>`

5. View logs for any service:
   ```
   docker logs nodeapp
   docker logs postgresdb
   docker logs nginxproxy
   ```

6. Stop and remove the containers:
   ```
   docker compose down
   ```
   (Add `-v` at the end, e.g. `docker compose down -v`, if you also want to
   delete the `db_data` volume and wipe the Postgres data.)

## What This Demonstrates
- **Images** – Node.js app image built locally; Postgres and Nginx images pulled from Docker Hub.
- **Compose** – Multi-container orchestration defined in `docker-compose.yml`.
- **Registry** – The `nodeapp` image can be tagged and pushed to Docker Hub (see below).
- **Engine** – Docker Engine runs and manages all three containers.
- **Storage** – Postgres data persists in the `db_data` named volume, surviving container restarts.
- **Networking** – The custom `mynet` bridge network lets `app`, `db`, and `nginx` reach each other by service name.

## Optional: Push the App Image to Docker Hub
```
docker tag docker-project-app <your-dockerhub-username>/nodeapp:latest
docker login
docker push <your-dockerhub-username>/nodeapp:latest
```
(Replace `docker-project-app` with the actual image name/tag Compose gave it —
check with `docker images` if unsure.)
