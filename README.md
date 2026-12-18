# ArenaHub — COMP229 Project Part 1

ArenaHub is an esports tournament management web application built with React, Vite, Node.js, Express and MongoDB.

## Features in this first release
- Public tournament listing and search.
- User registration, login and JWT-protected account access.
- Password hashing with bcrypt.
- User and administrator roles (public registration cannot assign administrator privileges).
- Tournament create, read, update and delete APIs.
- Ownership checks: users can edit/delete their own tournaments; administrators can manage all tournaments.
- MongoDB/Mongoose models, MVC-style controllers and routes.

## Requirements
- Node.js 20 or newer (Node.js 24 is suitable).
- MongoDB Atlas cluster or local MongoDB.

## Setup

### 1. Configure the backend
```powershell
cd server
Copy-Item .env.example .env
```
Edit `server/.env` and set `MONGODB_URI` to your Atlas connection string. Replace `YOUR_USERNAME`, `YOUR_PASSWORD` and `YOUR_CLUSTER` as appropriate. URL-encode special characters in the database password. Set `JWT_SECRET` to a long random secret. Never commit `.env` to GitHub.

In the `server` folder:
```powershell
npm.cmd install
npm.cmd run dev
```
The API runs at `http://localhost:5000`.

### 2. Start the frontend
Open a second terminal:
```powershell
cd client
npm.cmd install
npm.cmd run dev
```
Open `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API health check |
| POST | `/api/auth/register` | Public | Register a regular user |
| POST | `/api/auth/login` | Public | Log in and receive JWT |
| GET | `/api/auth/me` | Authenticated | Current user profile |
| GET | `/api/tournaments` | Public | List/search tournaments |
| GET | `/api/tournaments/:id` | Public | Tournament details |
| POST | `/api/tournaments` | Authenticated | Create tournament |
| PUT | `/api/tournaments/:id` | Owner or admin | Update tournament |
| DELETE | `/api/tournaments/:id` | Owner or admin | Delete tournament |

### Example tournament request
Send `POST http://localhost:5000/api/tournaments` with a Bearer token and JSON body:
```json
{
  "name": "ArenaHub Open",
  "game": "Rocket League",
  "description": "A community tournament.",
  "format": "Double Elimination",
  "maxTeams": 16,
  "startDate": "2027-03-20T18:00:00.000Z",
  "prizePool": 250,
  "status": "Registration Open"
}
```

## Notes before submission
- This is a functional first-release foundation, not a claim that the assignment is fully submitted or that all testing evidence has been collected.
- Create an administrator account by registering normally, then promote that account directly in MongoDB Atlas (Users collection, set `role` to `admin`). Do not expose a public role-selection field.
- Test each endpoint in Postman and capture evidence for the External Design Document.
- Add your actual student name/ID and instructor-approved solo-work arrangement to project documentation. Do not invent team members or signatures.
