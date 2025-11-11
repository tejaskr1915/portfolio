
Personal Portfolio with Admin (HTML/CSS/JS + Java Spring Boot + MySQL)
=====================================================================

This starter contains:
- Frontend: plain HTML/CSS/JS served from Spring Boot static resources
  (src/main/resources/static)
- Backend: Java Spring Boot application with REST endpoints:
  - GET /api/projects
  - GET /api/projects/{id}
  - POST /api/projects (protected via a simple token issued on login)
  - DELETE /api/projects/{id} (protected)
  - POST /api/auth/login (admin login)
  - POST /api/contact (saves contact messages)
- MySQL schema file: sql/schema.sql with a sample admin (admin/admin123)
- Instructions: how to run locally using Maven

Security note: For learning convenience the sample stores admin password as plain text in the SQL. **Always** use bcrypt hashing in production.

Quick start (development):
1. Create MySQL database and run sql/schema.sql
2. Edit backend/src/main/resources/application.properties for DB credentials
3. From backend folder run: mvn spring-boot:run
4. Open http://localhost:8080/index.html (Spring serves static files)

If you want, I can add Docker Compose (MySQL + app) or implement bcrypt-based login.
