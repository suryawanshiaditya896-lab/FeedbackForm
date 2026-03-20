# Quick Start Guide

## Overview
This feedback form application consists of three layers:
1. **Frontend**: HTML, CSS, JavaScript (browser-based UI)
2. **Backend**: Java Spring Boot REST API
3. **Database**: H2 (in-memory) or MySQL

## Getting Started in 5 Minutes

### Option 1: Frontend Only (No Backend)
Simply open the `index.html` file in any modern web browser:
- Works immediately without any setup
- Form validation happens in the browser
- Data logged to browser console
- Perfect for testing the UI/UX

```bash
# Just open in browser:
file:///c:/Feedback Form/index.html
```

### Option 2: Full Stack (Frontend + Backend)

#### 1. Ensure Prerequisites
```bash
# Check Java version (should be 17+)
java -version

# Check Maven version (should be 3.6+)
mvn -version
```

#### 2. Build the Project
```bash
cd "c:\Feedback Form"
mvn clean install
```

#### 3. Run the Server
```bash
mvn spring-boot:run
```

#### 4. Access the Application
```
Frontend: http://localhost:8080/index.html
API: http://localhost:8080/api/feedback
Database Console: http://localhost:8080/h2-console
```

## Project Structure

```
Feedback Form/
├── Frontend Files
│   ├── index.html          (Main form page)
│   ├── styles.css          (Styling)
│   └── script.js           (Client-side logic)
│
├── Backend Files
│   ├── FeedbackFormApplication.java
│   ├── pom.xml             (Maven dependencies)
│   └── application.properties
│
├── Documentation
│   ├── README.md
│   └── QUICKSTART.md (this file)
│
└── .gitignore
```

## Development

### Frontend Development
- Edit `styles.css` for UI changes
- Edit `script.js` for form validation/behavior
- Edit `index.html` for form structure
- Changes are reflected immediately when page is refreshed

### Backend Development
- Edit `FeedbackFormApplication.java` for API logic
- Rebuild with: `mvn clean install`
- Restart server: `mvn spring-boot:run`

### Testing the API

#### Test Submission
```bash
curl -X POST http://localhost:8080/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "123-456-7890",
    "subject": "product",
    "rating": 5,
    "message": "Great application!",
    "improvements": ["speed"],
    "timestamp": "2026-03-20T10:30:00Z"
  }'
```

#### Get All Feedback
```bash
curl http://localhost:8080/api/feedback
```

#### Get Specific Feedback
```bash
curl http://localhost:8080/api/feedback/1
```

## Form Fields Reference

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| Full Name | Text | Yes | Must not be empty |
| Email | Email | Yes | Valid email format |
| Phone | Phone | No | Accepts any format |
| Subject | Select | Yes | Must select option |
| Rating | Radio | Yes | 1-5 scale |
| Message | Textarea | Yes | Must not be empty |
| Improvements | Checkbox | No | Multiple selection |

## Common Issues & Solutions

### Issue: Port 8080 Already in Use
```bash
# Use a different port:
mvn spring-boot:run -Dspring-boot.run.arguments='--server.port=8081'
```

### Issue: Maven Not Found
- Ensure Maven is installed: `mvn --version`
- Add Maven to PATH environment variable
- Or use Maven wrapper: `./mvnw clean install`

### Issue: Java Version Too Old
```bash
# Update to Java 17+
# Download from: https://www.oracle.com/java/technologies/downloads/
java -version  # should show 17 or higher
```

### Issue: CORS Errors
- The backend is configured to accept all origins
- If still having issues, check `application.properties`
- Ensure frontend is accessing `/api/feedback` endpoint

## Database Options

### Default: H2 In-Memory
- No setup required
- Data persists during runtime only
- Access console at: `http://localhost:8080/h2-console`
- Credentials: username=sa, password=blank

### Alternative: MySQL
1. Install MySQL
2. Create database: `CREATE DATABASE feedback_db;`
3. Uncomment MySQL config in `application.properties`
4. Comment out H2 config
5. Restart application

## Next Steps

1. ✅ Test the frontend form
2. ✅ Run the backend server
3. ✅ Submit feedback through the API
4. ✅ View stored feedback via GET endpoint
5. ✅ Customize styling in `styles.css`
6. ✅ Add your own validation rules in `script.js`
7. ✅ Integrate with email service
8. ✅ Add admin dashboard
9. ✅ Deploy to cloud platform

## Deployment

### Deploy Frontend (Static)
- Upload `index.html`, `styles.css`, `script.js` to any web server
- Update API endpoint in `script.js` to production server
- Works with: Apache, Nginx, AWS S3, Netlify, Vercel, etc.

### Deploy Backend (Java)
- Build JAR: `mvn package`
- Deploy JAR to server with Java installed
- Use platform like: Heroku, AWS Elastic Beanstalk, Google Cloud, Azure

## Support & Resources

- Spring Boot Docs: https://spring.io/projects/spring-boot
- Java Docs: https://docs.oracle.com/javase/
- REST API Best Practices: https://restfulapi.net/
- HTML/CSS/JS Documentation: https://developer.mozilla.org/

---
Happy coding! 🚀
