# Full Stack Student Management System

A complete CRUD application with React.js frontend, Node.js/Express.js backend, and MySQL database.

## Features
- Create, Read, Update, Delete students
- Search students by name or email
- Clean and simple interface

## Setup Instructions

### Backend Setup
1. Install MySQL and create database:
   ```bash
   mysql -u root -p < backend/database.sql
   ```

2. Update database credentials in `backend/server.js` if needed

3. Install and start backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend runs on http://localhost:5000

### Frontend Setup
1. Install and start frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend runs on http://localhost:3000

## Tech Stack
- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MySQL
