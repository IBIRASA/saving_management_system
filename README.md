# Saving Management System

Simple savings-management app (React + Vite frontend, Node/Express backend).  
This README explains how to set up, run and debug the project on Windows.

## Project overview
- Frontend: Vite + React + TypeScript — user registration, login, deposit, withdraw, dashboard.
- Backend: Node + Express — simple JSON file persistence, JWT auth, deposit/withdraw endpoints.

## Repository structure
- frontend/ — React app
  - src/ — components, pages, api client, AuthContext
  - index.css, App.tsx, pages (Login/Register/Dashboard)
- backend/ — Express API
  - src/index.js — main server
  - src/db.js — simple JSON persistence
  - src/utils.js — password hashing helpers
  - src/middleware.js — auth middleware
  - db.json — data file
- README.md — this file

## Prerequisites
- Node.js (v16+ recommended)
- npm
- Windows 

## Backend — setup & run (Windows)
### Navigate to backend directory 
  ```
  cd backend
   ```
### Install dependecies
  ```
 npm install
   ```
### Start the backend server
  ```
 npm run dev
   ```
## Frontend — setup & run (Windows)
### Navigate to the frontend directory
  ```
cd frontend
   ```
### Install frontend dependencies
 ```
npm install
   ```
### Run the React app
 ```
npm run dev
   ```
##  Figma link 
https://www.figma.com/design/jGFiyQJq8gzUTUWDn02br1/saving-management-system?node-id=0-1&t=t3BEVkRTuzIL6D8O-1

##  Deployed links
Frontend : https://save-money-app.netlify.app/
Backend : https://saving-management-system.onrender.com
## Next steps / ideas
- Add admin UI to manage users.
- Use a proper DB (SQLite / Postgres).
- Use bcrypt/argon2 for password hashing.
- Add unit tests and input validation.

