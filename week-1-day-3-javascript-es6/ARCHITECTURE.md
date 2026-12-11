# Architecture – Student Dashboard

## 1. Project Architecture

The Student Dashboard follows a simple frontend architecture using HTML, CSS, and JavaScript.

## 2. Application Components

### HTML (index.html)

- Defines the dashboard structure.
- Provides student statistics, search input, and filter controls.
- Connects the CSS and JavaScript files.

### CSS (styles.css)

- Controls colors, spacing, typography, and layout.
- Uses CSS Grid for student cards and statistics.
- Uses media queries for responsive design.

### JavaScript (script.js)

- Stores student records in an array.
- Uses ES6+ syntax and array methods.
- Calculates student statistics.
- Creates student cards dynamically.
- Handles search and filtering through event listeners.

## 3. Data Flow

```text
Student Dataset
       |
       v
JavaScript Processing
       |
       +---- filter() ----> Search and result filtering
       |
       +---- map() -------> Generate student cards
       |
       +---- reduce() ----> Calculate total marks
       |
       v
Update Dashboard
       |
       v
HTML Elements
```

## 4. Main JavaScript Functions

| Function              | Responsibility                  |
| --------------------- | ------------------------------- |
| getResult()           | Determines pass or fail         |
| createStudentCard()   | Generates student card HTML     |
| displayStudents()     | Displays student records        |
| updateStatistics()    | Calculates dashboard statistics |
| filterStudents()      | Handles search and filtering    |
| initializeDashboard() | Initializes the dashboard       |

## 5. Data Storage

Student information is maintained in a JavaScript array within script.js. No external database or API is used.

## 6. Security and Validation

- Student data is maintained locally in the application.
- Search input is trimmed and converted to lowercase.
- No passwords, credentials, or sensitive information are stored.

## 7. Future Improvements

- Add new student records through a form.
- Connect the application to a database.
- Add student performance charts.
- Implement persistent data storage.
