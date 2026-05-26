# Finchtalk Course Explorer

## Project Overview

Finchtalk Course Explorer is a simple LMS-based Course Search Application developed using React and Spring Boot.

The application allows users to search for courses using keywords and view matching course details.

This project demonstrates frontend-backend integration, REST API development, JSON response handling, and React UI implementation.

---

# Technologies Used

## Frontend
- React JS
- JavaScript
- HTML
- CSS

## Backend
- Spring Boot
- Java
- REST API

---

# Features

- Search courses using keywords
- REST API integration
- Display course details dynamically
- Handle invalid search results
- Responsive and clean UI
- Static course data implementation

---

# Sample Courses

- React Fundamentals
- Java Spring Boot Basics
- Python for AI
- DevOps with Docker

---

# API Endpoint

GET API:

http://localhost:8080/api/courses/search?keyword=react

---

# Sample JSON Response

```json
{
  "courseName": "React Fundamentals",
  "category": "Frontend Development",
  "level": "Beginner",
  "duration": "4 Weeks",
  "description": "Learn React basics, components, props, and state.",
  "recommendedFor": "Students and frontend beginners"
}