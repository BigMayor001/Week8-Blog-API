# Week9-Blog-API

A secure Blog API built with Node.js, Express, and MongoDB. Users can sign up, log in with JWT authentication, and manage their own articles with validation and ownership protection.

## Features

- User Signup & Login with JWT Authentication
- Protected Routes (401 without token, 403 with wrong user)
- Create, Read, Update, Delete Articles (CRUD)
- Search Articles by keyword
- Input Validation with Joi
- Ownership Check - users can only edit/delete their own articles

## Tech Stack

- Node.js + Express.js
- MongoDB + Mongoose
- JWT (jsonwebtoken) + bcryptjs
- Joi for validation
- dotenv, nodemon

## Project Structure

Week9-Blog-API/
├── controllers/
│   ├── auth.controller.js
│   └── article.controller.js
├── routes/
│   ├── auth.route.js
│   └── article.route.js
├── models/
│   ├── user.model.js
│   └── article.model.js
├── middlewares/
│   └── requireAuth.js
├── validations/
│   └── post.validation.js
├── config/
│   └── db.js
├── .env
├── app.js / server.js
└── package.json

## Installation

1. Clone the repo:
```bash
git clone https://github.com/BigMayor001/Week9-Blog-API.git
cd Week9-Blog-API
