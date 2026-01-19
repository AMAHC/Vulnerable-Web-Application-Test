# Vulnerable Web Application

An intentionally vulnerable web application for educational purposes. This project is designed for security learning and practice.

## Tech Stack

- **Web Server**: Apache Tomcat 8.5
- **Backend**: Java Spring Framework (non-Boot)
- **Frontend**: HTML/CSS/JavaScript (Static Files)
- **Database**: MySQL 8.0
- **ORM**: MyBatis
- **API**: REST API
- **Build Tool**: Maven

## Vulnerabilities Included

This application intentionally contains the following security vulnerabilities for educational purposes:

- **SQL Injection** - Database queries vulnerable to injection attacks
- **XSS (Cross-Site Scripting)** - User input not properly sanitized
- **File Upload Vulnerabilities** - Insecure file upload functionality
- **LFI (Local File Inclusion)** - Improper file path validation
- **ATO (Account Takeover)** - Weak authentication and session management

## Project Structure

```
vulnerable-webapp/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/vulnerable/webapp/
│   │   │       ├── controller/     # REST API Controllers
│   │   │       ├── service/        # Business Logic
│   │   │       ├── mapper/         # MyBatis Mappers
│   │   │       └── model/          # Domain Models
│   │   ├── resources/
│   │   │   ├── mappers/            # MyBatis XML Mappers
│   │   │   ├── mybatis-config.xml
│   │   │   ├── database.properties
│   │   │   └── logback.xml
│   │   └── webapp/
│   │       ├── WEB-INF/
│   │       │   ├── spring/
│   │       │   │   ├── root-context.xml
│   │       │   │   └── servlet-context.xml
│   │       │   └── web.xml
│   │       ├── index.html          # Main HTML
│   │       └── static/             # CSS, JS, Images
│   └── test/
├── Dockerfile
├── docker-compose.yml
├── init-db.sql
└── pom.xml
```

## Running with Docker

### Build and Run

1. Maven build:
```bash
mvn clean package
```

2. Run with Docker Compose:
```bash
docker-compose up -d
```

3. Access:
```
http://localhost:9878
```

### Stop Containers

```bash
docker-compose down
```


## Warning

⚠️ **WARNING**: This application intentionally contains security vulnerabilities for educational purposes.

- **DO NOT** deploy to production environment
- **ONLY** run in isolated environment
- **DO NOT** expose to public network



## License

MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

**For Educational Purposes Only**
