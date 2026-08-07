# Prerequisites

Make sure the following software is installed:

| Software | Version |
|----------|----------|
| Java | 17 |
| Maven | 3.9.15 |
| Node.js | 18.x |
| MySQL | 8.x |
| Git | Latest |

---

# Backend Setup

## Clone Repository

```bash
git clone <repository-url>
cd ohunter-backend
```

## Configure Database

Open

```
src/main/resources/application.properties
```

Replace with your own configuration:

```properties
# ==========================
# Database Configuration
# ==========================

spring.datasource.url=jdbc:mysql://localhost:3306/ohunter
spring.datasource.username=YOUR_DATABASE_USERNAME
spring.datasource.password=YOUR_DATABASE_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# ==========================
# Email Configuration
# ==========================

spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=YOUR_EMAIL@gmail.com
spring.mail.password=YOUR_GOOGLE_APP_PASSWORD

spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

> Replace:
>
> - `YOUR_DATABASE_USERNAME`
> - `YOUR_DATABASE_PASSWORD`
> - `YOUR_EMAIL@gmail.com`
> - `YOUR_GOOGLE_APP_PASSWORD`

with your own credentials.

---

## Build Project

```bash
mvn clean install
```

## Run Backend

```bash
mvn spring-boot:run
```

Backend URL

```
http://localhost:8080
```

---

# Frontend Setup

```bash
cd ohunter-frontend
```

## Install Dependencies

```bash
npm install
```

## Install React Icons

```bash
npm install react-icons
```

## Start React Project

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# Verify Installed Versions

## Java

```bash
java -version
```

Expected

```
Java 17
```

---

## Maven

```bash
mvn -version
```

Expected

```
Apache Maven 3.9.15
```

---

## Node.js

```bash
node -v
```

Expected

```
v18.x.x
```

---

## npm

```bash
npm -v
```

---

## MySQL

```bash
mysql --version
```

Expected

```
MySQL 8.x
```

---

# Tech Stack

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication
- Maven 3.9.15
- MySQL 8
- React.js
- React Router DOM
- React Icons
- Axios
- CSS3
- HTML5
- JavaScript (ES6)
