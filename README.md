<<<<<<< HEAD
# Women Support and Awareness Portal
A MERN app where visitors browse and search women's rights, schemes, helplines and organizations, and an admin manages them.

## Features
Visitor: home page, category filter, title search, details page.
Admin: login/logout, add, edit, delete, table view.

## Technologies
MongoDB Atlas, Mongoose, Express, React, React Router, Vite, Node.js, JWT, bcrypt.

## Run in VS Code
Needs Node.js, and either MongoDB installed locally or a MongoDB Atlas link pasted into `server/.env` as MONGO_URI.
1. File > Open Folder > `women-support-portal`.
2. Terminal > Run Task > `1 Setup (run once)`.
3. Run Task > `2 Add sample data (run once)`.
4. Run Task > `3 Run app`, then open http://localhost:5173
Demo admin: admin@example.com / Admin@12345 (change it in `server/.env` before seeding if deploying).

## Setup (Node 18.19 or later)
1. `cd server`, check `.env` (create it from `.env.example` if missing).
2. `npm install`, then `npm run seed` (creates the admin and 8 resources), then `npm start`.
3. In a second terminal: `cd client`, `npm install`, `npm run dev`.
4. Open http://localhost:5173

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL, ADMIN_EMAIL, ADMIN_PASSWORD
Client: VITE_API_URLcd "C:\Users\gadev\Downloads\women-support-portal (4)\women-support-portal"

## API endpoints
| Method | URL | Access |
|---|---|---|
| POST | /api/auth/login | Public |
| GET | /api/resources?search=&category= | Public |
| GET | /api/resources/:id | Public |
| POST | /api/resources | Admin |
| PUT | /api/resources/:id | Admin |
| DELETE | /api/resources/:id | Admin |

Admin requests need the header `Authorization: Bearer <token>`.
Category values: Rights, Scheme, Helpline, Organization.

## Test admin login
Email: (fill in)  Password: (a demo-only password)

## Deployment
- Database: MongoDB Atlas (allow your host under Network Access).
- Backend (Render): root `server`, build `npm install`, start `npm start`, add the server variables.
- Frontend (Netlify): base `client`, build `npm run build`, publish `dist`, set VITE_API_URL to `https://YOUR-BACKEND/api`.
- Then set CLIENT_URL on Render to your Netlify URL (no trailing slash).

## AI usage (write your real experience)
| Task | Prompt | What I checked or changed |
|---|---|---|
| Code generation | "Create Express CRUD APIs for resources with admin-only JWT protection" | |
| Debugging | "Why is my React fetch blocked by CORS?" | |
| Documentation | "Write a README for my MERN project" | |

## Fact check
Verify each number, scheme and link on its official site before submitting. Date checked: (fill in)

## Screenshots
Home, Resources List, Resource Details, Admin Dashboard, Add Resource

## Postman testing
Import `postman/collection.json`, set the `email` and `password` collection variables to match `server/.env`, then run requests 1 to 8 in order.

## Submission checklist
- [ ] Push `client` and `server` to GitHub (no `.env` or `node_modules`)
- [ ] Deploy with MongoDB Atlas, then add the live link and GitHub link here
- [ ] Test every endpoint in Postman
- [ ] Add 4 to 6 screenshots
- [ ] Fill in the test admin login and AI usage table
- [ ] Verify every helpline, scheme and link on official sites
- [ ] If deployment is not possible, record a short video of the app running locally
=======
# women-support-portal.
>>>>>>> a20eafdefd9690f791ea854cf8ad8f059b2fa103
