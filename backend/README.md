# Spring Boot Backend

## Tech Stack
- Java 17
- Spring Boot 3
- MySQL 8.0
- Spring Data JPA

## Run
1. Ensure MySQL 8.0 is running.
2. Update credentials in `src/main/resources/application.yml` if needed.
3. Run:
   - `mvn spring-boot:run`

## Database Initialization
- The URL uses `createDatabaseIfNotExist=true` to auto create `finance_manager`.
- SQL script `src/main/resources/db/init.sql` runs automatically on startup and creates the `transactions` table.

## API
- `POST /api/auth/login`
- `GET /api/transactions`
- `POST /api/transactions`
- `PUT /api/transactions/{id}`
- `DELETE /api/transactions/{id}`
- `GET /api/transactions/summary`

## Default Login
- username: `admin`
- password: `123456`
