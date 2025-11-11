
# Optional Dockerfile for Spring Boot app
FROM eclipse-temurin:17-jdk-jammy
WORKDIR /app
COPY . /app
RUN mvn -B -DskipTests package
EXPOSE 8080
CMD ["java","-jar","target/portfolio-0.0.1-SNAPSHOT.jar"]
