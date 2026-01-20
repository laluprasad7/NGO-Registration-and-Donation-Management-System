# NSS Registration and Donation System

A full-stack application for NGO registration and donation management.

## Tech Stack
- **Frontend**: React, Vite, Tailwind-like custom CSS (Vanilla)
- **Backend**: Node.js, Express
- **Database**: SQLite (via Prisma)
- **Auth**: JWT

## Prerequisites
- Node.js (v18+)
- NPM

## Setup & Run

### 1. Backend
Open a terminal and run:
```bash
cd server
npm install
npx prisma migrate dev --name init
node index.js
```
The server will start on `http://localhost:5000`.

### 2. Frontend
Open a new terminal and run:
```bash
cd client
npm install
npm run dev
```
The frontend will start on `http://localhost:5173`.

## Features
- **User Registration**: Sign up and login
- **Donation Flow**: Initiate mock donations (simulated success/failure)
- **User Dashboard**: View donation history
- **Admin Dashboard**: View system stats, users, and donation records (data export available)

## Admin Credentials
You can register a new user and then manually update their role to 'ADMIN' in the database if needed, or modify the code to allow admin registration.
*Note: For this demo, the first registered user is a normal USER. You may want to check the database or use a seed script to create an admin.*

To seed an admin (optional), you can run a script or just modify the `role` in the database directly using `npx prisma studio`.
