# Assignment 2 — Personal Portfolio Management System

**Student:** Zharkyn Akhmetov  
**Group:** SE-2510

## Objective

Build a profile REST API with Express, MVC, validation and JSON error handling.

## Step 1. Project setup

Initialized with `npm init -y` and `npm install express`.

Run in the project folder:

```bash
npm install
npm start
```

![Project setup](screenshots/01-setup.png)

## Step 2. Express server

`server.js` listens on port 3000. `app.js` parses JSON and mounts the profile routes.

![Server startup](screenshots/02-server.png)

## Step 3. MVC architecture and modular routing

```text
portfolio-api/
├── app.js
├── server.js
├── package.json
├── package-lock.json
├── models/profileModel.js
├── controllers/profileController.js
├── routes/profileRoutes.js
├── middleware/validateProfile.js
├── tests/api.test.js
├── Portfolio_API.postman_collection.json
├── screenshots/
├── evidence/
└── README.md
```

- Model: profile data in memory.
- Controller: request logic and JSON responses.
- Routes: five API endpoints.
- Middleware: validates POST and PUT.

![MVC and modular routes](screenshots/03-mvc.png)

## Step 4. Profile management endpoints

| Method | Endpoint | Description | Success |
| --- | --- | --- | --- |
| GET | /api/profiles | Retrieve all profiles | 200 |
| GET | /api/profiles/:id | Retrieve one profile | 200 |
| POST | /api/profiles | Create a profile | 201 |
| PUT | /api/profiles/:id | Update a profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

Profiles have an ID, name, email, title, biography and optional skills. Data resets when the server restarts.

Example body for POST or PUT:

```json
{
  "name": "Alex Morgan",
  "email": "alex@example.com",
  "title": "Developer",
  "biography": "Building APIs.",
  "skills": ["JavaScript"]
}
```

PUT requires all four text fields.

## Step 5. Middleware and error handling

Validation returns 400 for invalid data. Missing profiles and routes return 404. The error handler returns 400 for malformed JSON and 500 for server errors.

![Validation and error handling](screenshots/04-middleware.png)

## Step 6. API testing

The following requests were tested in Postman Desktop. The collection and Newman results are in `Portfolio_API.postman_collection.json` and `evidence/`.

### 01 - Get all profiles

**200 OK**

![01 - Get all profiles](screenshots/test-01.png)

### 02 - Create profile

**201 Created**

![02 - Create profile](screenshots/test-02.png)

### 03 - Get one profile

**200 OK**

![03 - Get one profile](screenshots/test-03.png)

### 04 - Update profile

**200 OK**

![04 - Update profile](screenshots/test-04.png)

### 05 - Delete profile

**200 OK**

![05 - Delete profile](screenshots/test-05.png)

### 06 - Missing profile

**404 Not Found**

![06 - Missing profile](screenshots/test-06.png)

### 07 - Missing required fields

**400 Bad Request**

![07 - Missing required fields](screenshots/test-07.png)

### 08 - Invalid update

**400 Bad Request**

![08 - Invalid update](screenshots/test-08.png)

### 09 - Unknown route

**404 Not Found**

![09 - Unknown route](screenshots/test-09.png)

### 10 - Malformed JSON

**400 Bad Request**

![10 - Malformed JSON](screenshots/test-10.png)

## Step 7. Automated server-error test

`npm test` passed all three test groups, including the 500 error handler.

![Automated test output](screenshots/05-automated-tests.png)

## Summary

The API supports profile CRUD with MVC structure and consistent JSON errors.



