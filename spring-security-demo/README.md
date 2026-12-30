# Spring Security Demo

A Spring Boot REST API demonstrating application security best practices:
JWT authentication, BCrypt password hashing, role-based authorization (RBAC),
stateless sessions, CORS, input validation, and secrets via environment variables.

## Project Structure

```
spring-security-demo/
 ├── pom.xml
 └── src/main/java/com/security/demo/
      ├── DemoApplication.java        # main class + demo user seeding
      ├── config/SecurityConfig.java  # security filter chain, CORS, beans
      ├── controller/UserController.java
      ├── filter/JwtAuthFilter.java   # validates JWT on each request
      ├── model/User.java, AuthRequest.java, AuthResponse.java
      ├── repository/UserRepository.java
      ├── service/UserService.java    # UserDetailsService + registration
      └── util/JwtUtil.java           # token generate/parse/validate
 └── src/main/resources/application.properties
```

## Requirements

- Java 17+
- Maven 3.8+ (or use the included `mvnw` wrapper if you add one)

## Run

```bash
cd spring-security-demo
mvn spring-boot:run
```

The app starts on **http://localhost:8080** and seeds two demo users on boot:

| username | password  | role  |
|----------|-----------|-------|
| demo     | password  | USER  |
| admin    | admin123  | ADMIN |

## Try it out

**1. Public endpoint (no auth needed)**
```bash
curl http://localhost:8080/api/public/hello
```

**2. Login to get a JWT**
```bash
curl -X POST http://localhost:8080/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"demo","password":"password"}'
```
Response:
```json
{ "token": "eyJhbGciOiJIUzI1NiJ9..." }
```

**3. Call a USER-protected endpoint**
```bash
TOKEN="paste-token-here"
curl http://localhost:8080/api/user/hello \
  -H "Authorization: Bearer $TOKEN"
```

**4. Call an ADMIN-only endpoint (log in as admin/admin123 first)**
```bash
curl http://localhost:8080/api/admin/hello \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```
Using the `demo` user's token here returns `403 Forbidden` (role-based access control working as intended).

**5. Register a new user**
```bash
curl -X POST "http://localhost:8080/api/register?role=USER" \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"S3cureP@ss!"}'
```

**6. H2 console (dev only)**
Visit http://localhost:8080/h2-console — JDBC URL `jdbc:h2:mem:securitydemo`, user `sa`, blank password.

## Security notes

- Passwords are hashed with `BCryptPasswordEncoder` before being stored — never in plain text.
- JWTs are signed with HMAC-SHA256; the signing key is read from the `JWT_SECRET` env var
  (falls back to a dev default — **override this in any real deployment**).
- Sessions are stateless (`SessionCreationPolicy.STATELESS`); no server-side session state, auth is per-request via the bearer token.
- CSRF protection is disabled because this is a token-based API with no cookie-based session to forge.
- Endpoint authorization is role-based: `/api/admin/**` requires `ROLE_ADMIN`, `/api/user/**` requires `ROLE_USER` or `ROLE_ADMIN`, `/api/public/**` is open.
- Input validation via `@NotBlank`/`@Valid` on request DTOs.
- For production: set `JWT_SECRET` to a long random value via environment variable, swap H2 for a real database, and run `mvn org.owasp:dependency-check-maven:check` to scan dependencies.

## Run dependency scan (OWASP)

```bash
mvn org.owasp:dependency-check-maven:check
```
