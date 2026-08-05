# Course Management API

A RESTful API for managing courses and users built with **Express.js**, **MongoDB Atlas**, and **Mongoose**.

This project allows managing instructors, students, and courses with full CRUD operations, validation, searching, filtering, sorting, and pagination.

---

## Features

### Users

* Create users
* Get all users
* Get user by ID
* Update users
* Delete users
* Email uniqueness validation
* Email format validation
* Role validation (`Instructor` / `Student`)

### Courses

* Create courses
* Get all courses
* Get course by ID
* Update courses
* Delete courses
* Assign instructors to courses
* Only users with the `Instructor` role can create courses

### Advanced Features

* MongoDB Atlas connection
* Mongoose schemas
* Schema validation
* Search courses by title
* Filter courses by price range
* Sort courses
* Pagination
* ObjectId validation
* Error handling

---

## Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* dotenv
* Validator.js
* Nodemon

---

## Project Structure

```
CourseManagementAPI/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── userController.js
│   └── courseController.js
│
├── models/
│   ├── User.js
│   └── Course.js
│
├── routes/
│   ├── userRoutes.js
│   └── courseRoutes.js
│
├── services/
│   ├── userService.js
│   └── courseService.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <https://github.com/amirnesru/course-management-api>
```

Move into the project directory:

```bash
cd CourseManagementAPI
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

MONGODB_URI=your_mongodb_atlas_connection_string
```

---

## Running the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run on:

```
http://localhost:5000
```

---

# API Endpoints

## Users

### Create User

```
POST /api/users
```

Example:

```json
{
  "name": "Amir",
  "email": "amir@gmail.com",
  "role": "Instructor"
}
```

---

### Get All Users

```
GET /api/users
```

---

### Get User By ID

```
GET /api/users/:id
```

---

### Update User

```
PATCH /api/users/:id
```

---

### Delete User

```
DELETE /api/users/:id
```

---

# Courses

### Create Course

```
POST /api/courses
```

Example:

```json
{
  "title": "Node.js Backend",
  "description": "Learn Express and MongoDB",
  "price": 150,
  "instructor": "USER_OBJECT_ID"
}
```

---

### Get All Courses

```
GET /api/courses
```

---

## Course Query Features

### Search

```
GET /api/courses?search=node
```

Searches courses by title.

---

### Price Filter

```
GET /api/courses?minPrice=100&maxPrice=200
```

---

### Sorting

Ascending price:

```
GET /api/courses?sort=price
```

Descending price:

```
GET /api/courses?sort=-price
```

---

### Pagination

```
GET /api/courses?page=1&limit=5
```

Example response:

```json
{
  "totalCourses": 10,
  "currentPage": 1,
  "totalPages": 2,
  "limit": 5,
  "data": []
}
```

---

## Validation Rules

### User

* Name is required
* Name minimum length is 3 characters
* Email is required
* Email must be unique
* Email format must be valid
* Role must be `Instructor` or `Student`

### Course

* Title is required
* Title minimum length is 3 characters
* Description is required
* Price must be greater than or equal to 0
* Instructor must exist
* Instructor must have the role `Instructor`

---

## Future Improvements

* Authentication with JWT
* User login system
* Role-based authorization
* Course enrollment system
* File upload for course images
* Deployment with cloud hosting

---

## Author

Amir Nesru
