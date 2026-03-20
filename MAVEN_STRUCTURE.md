# Maven Project Structure Setup

If you want to follow the standard Maven project structure, create these directories:

```
Feedback Form/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── feedback/
│   │   │           └── FeedbackFormApplication.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── styles.css
│   │           └── script.js
│   │
│   └── test/
│       └── java/
│           └── com/
│               └── feedback/
│                   └── FeedbackFormApplicationTests.java
│
├── pom.xml
├── README.md
├── QUICKSTART.md
└── .gitignore
```

## How to Set Up Proper Maven Structure

### Using IDE (IntelliJ IDEA / Eclipse)
1. File → New → Project → Maven
2. Select "maven-archetype-quickstart"
3. Set Group ID: `com.feedback`
4. Set Artifact ID: `feedback-form`
5. Project is created with proper structure

### Using Maven Command Line
```bash
mvn archetype:generate \
  -DgroupId=com.feedback \
  -DartifactId=feedback-form \
  -DarchetypeArtifactId=maven-archetype-quickstart \
  -DinteractiveMode=false
```

### Manual Setup
1. Create the directories manually as shown above
2. Move `FeedbackFormApplication.java` to `src/main/java/com/feedback/`
3. Move `application.properties` to `src/main/resources/`
4. Move HTML/CSS/JS files to `src/main/resources/static/`
5. Keep `pom.xml` in root directory

## For Spring Boot Specifically

If you want Spring Boot static files to be served automatically:

```
src/main/resources/
├── static/
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── templates/
│   └── (Thymeleaf templates if needed)
└── application.properties
```

Spring Boot will automatically serve:
- `index.html` at `http://localhost:8080/`
- CSS, JS, images at `http://localhost:8080/` (same structure)

## Current File Locations

Your current files are at:
- `c:\Feedback Form\index.html` → Move to: `src/main/resources/static/index.html`
- `c:\Feedback Form\styles.css` → Move to: `src/main/resources/static/styles.css`
- `c:\Feedback Form\script.js` → Move to: `src/main/resources/static/script.js`
- `c:\Feedback Form\FeedbackFormApplication.java` → Move to: `src/main/java/com/feedback/FeedbackFormApplication.java`
- `c:\Feedback Form\application.properties` → Move to: `src/main/resources/application.properties`

## Verify Structure

Once set up, run:
```bash
mvn clean install
mvn spring-boot:run
```

Then access at: `http://localhost:8080/`

The folder structure becomes cleaner and follows Maven best practices!
