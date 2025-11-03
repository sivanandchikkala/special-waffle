# Java Core Microservice (Skeleton)

This is a minimal Spring Boot microservice skeleton for the Smart City project.

How to build locally:
```
cd java-core
mvn -B -DskipTests package
docker build -t smartcity/java-core:local .
```
Run (if using docker-compose): it will be exposed at port 8080.
