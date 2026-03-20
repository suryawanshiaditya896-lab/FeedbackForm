# Feedback Form Application

A complete feedback form application built with HTML, CSS, JavaScript, and Java (Spring Boot).

## Project Structure

```
Feedback Form/
├── index.html                      # Main HTML page
├── styles.css                      # External CSS styling
├── script.js                       # Frontend JavaScript
├── FeedbackFormApplication.java    # Spring Boot backend
├── pom.xml                         # Maven configuration
├── application.properties          # Spring Boot configuration
└── README.md                       # This file
```

## Technologies Used

### Frontend
- **HTML5**: Semantic markup for the form structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Form validation, data collection, and API communication

### Backend
- **Java 17**: Core language
- **Spring Boot 3.0**: Application framework
- **Spring Data JPA**: Database access layer
- **H2 Database**: In-memory database (can be switched to MySQL)
- **Maven**: Build and dependency management

## Features

### Frontend Features
- ✅ Form validation (client-side)
- ✅ Email validation with regex
- ✅ Rating system (1-5 stars)
- ✅ Multiple checkbox selection
- ✅ Success/error messaging
- ✅ Loading spinner
- ✅ Responsive design
- ✅ Modern UI with gradients and animations

### Backend Features
- ✅ REST API endpoints
- ✅ Form data validation (server-side)
- ✅ Database persistence
- ✅ CORS support for cross-origin requests
- ✅ Error handling and logging
- ✅ Admin endpoints to view all feedback

## How to Run

### Frontend (HTML, CSS, JavaScript)
1. Open `index.html` in a web browser
2. The form will work in standalone mode (validation only, no backend required)
3. For backend integration, ensure the Java server is running

### Backend (Java/Spring Boot)

#### Prerequisites
- Java 17 or higher installed
- Maven 3.6+ installed
- MySQL (optional, H2 is used by default)

#### Steps
1. Navigate to the project directory:
   ```bash
   cd "Feedback Form"
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

4. The application will start on `http://localhost:8080`

5. Access the form at `http://localhost:8080/index.html`

6. H2 Database Console available at `http://localhost:8080/h2-console`

## API Endpoints

### Submit Feedback
- **Endpoint**: `POST /api/feedback`
- **Content-Type**: `application/json`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "subject": "product",
    "rating": 5,
    "message": "Great product!",
    "improvements": ["speed", "usability"],
    "timestamp": "2026-03-20T10:30:00Z"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Feedback submitted successfully",
    "data": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "status": "RECEIVED",
      "timestamp": "2026-03-20T10:30:00"
    },
    "timestamp": "2026-03-20T10:30:00"
  }
  ```

### Get All Feedback
- **Endpoint**: `GET /api/feedback`
- **Response**: Array of feedback objects

### Get Feedback by ID
- **Endpoint**: `GET /api/feedback/{id}`
- **Response**: Specific feedback object

## Configuration

### Database
- Default: H2 In-memory database
- To use MySQL, uncomment the MySQL configuration in `application.properties` and comment out H2

### Server Port
- Default port: 8080
- Change in `application.properties`: `server.port=8080`

### CORS
- Currently allows all origins
- Modify in `application.properties` to restrict access

## Database Schema

### feedback Table
- `id` (Long, Primary Key, Auto-increment)
- `name` (String, Not Null)
- `email` (String, Not Null)
- `phone` (String, Optional)
- `subject` (String, Not Null)
- `rating` (Integer, 1-5)
- `message` (Text, Not Null)
- `improvements` (Text, Optional)
- `timestamp` (DateTime, Not Null)
- `status` (String, Default: "RECEIVED")

## Form Fields

1. **Full Name** - Required, text input
2. **Email Address** - Required, must be valid email
3. **Phone Number** - Optional, tel input
4. **Subject** - Required, dropdown selection
5. **Rating** - Required, radio buttons (1-5)
6. **Feedback Message** - Required, textarea
7. **Improvements** - Optional, checkboxes

## Error Handling

### Frontend Validation
- Name: Must not be empty
- Email: Must be valid email format
- Subject: Must be selected
- Rating: Must be selected
- Message: Must not be empty

### Backend Validation
- All required fields are validated
- Email format is verified
- Rating range (1-5) is checked
- Database errors are caught and logged

## Future Enhancements

- [ ] Email notifications
- [ ] File attachments
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] User authentication
- [ ] Rate limiting
- [ ] Export feedback to CSV/PDF
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) features
- [ ] Database migration with Flyway

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please contact the development team.
