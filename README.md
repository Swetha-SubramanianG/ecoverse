# EcoVerse

AI powered gamified environmental learning platform for Smart India Hackathon.

## What Is Included

- React + Vite frontend with Tailwind CSS, Framer Motion, React Router, React Hook Form, React Query, Chart.js, and Lucide icons.
- Role-aware dashboards for Student, Teacher, School Administrator, NGO Coordinator, Government Officer, and Parent.
- Learning modules, real-world challenge proof upload UI, subject-based quiz system, AI tutor UI, analytics, leaderboards, rewards/admin workspace, dark mode, responsive layout, glassmorphism, and animated cards.
- Express backend with JWT-ready auth, role middleware, Zod validation, rate limiting, Helmet, Socket.io notifications, Cloudinary config, MongoDB/Mongoose schemas, and REST API modules.
- MongoDB schemas for users, schools, challenges, quizzes, badges, rewards, activities, events, certificates, leaderboards, NGOs, and reports.

## Where The Backend Is

Backend source code is in:

`outputs/ecoverse/server`

Important backend files:

- `server/src/server.js` starts Express + Socket.io.
- `server/src/app.js` configures CORS, Helmet, rate limiting, JSON parsing, and routes.
- `server/src/routes/quizRoutes.js` exposes quiz APIs.
- `server/src/controllers/quizController.js` handles subject quiz creation, listing, detail, and scoring.
- `server/src/data/demoStore.js` provides a working in-memory quiz store when MongoDB Atlas is not connected.
- `server/src/models/Quiz.js` is the MongoDB/Mongoose quiz schema for production.

## Run Locally

```bash
cd outputs/ecoverse
npm run install:all
npm run dev
```

Frontend: `http://127.0.0.1:5173`

Backend: `http://127.0.0.1:8080/api/health`

For your local MongoDB Compass setup, `server/.env` already uses:

```text
MONGO_URI=mongodb://localhost:27017/ecoverse
```

Make sure MongoDB is running locally before starting the backend.

## Demo Flow

Open `http://127.0.0.1:5173/login`, choose a role, and sign in with the shown demo credentials. Every demo account uses password `password123`.

| Role | Email |
| --- | --- |
| Student | `student@ecoverse.in` |
| Teacher | `teacher@ecoverse.in` |
| School Administrator | `school@ecoverse.in` |
| NGO Coordinator | `ngo@ecoverse.in` |
| Government Officer | `gov@ecoverse.in` |
| Parent | `parent@ecoverse.in` |

After login, each role enters a different dashboard workspace:

- Student: XP, missions, badges, carbon saved, learning progress, quiz rewards.
- Teacher: quiz creation, challenge approval, reports, leaderboards.
- School Administrator: school rankings, department statistics, event and award controls.
- NGO Coordinator: campaigns, volunteers, plantation events, waste drives.
- Government Officer: district/state analytics, school comparison, carbon reports.
- Parent: child progress, home eco tasks, certificates, wellbeing insights.

## Subject Quiz Flow

1. Login as Teacher with `teacher@ecoverse.in` / `password123`.
2. Open `Quiz`.
3. Use `Teacher Quiz Creator` to enter title, subject, module, class level, questions, options, correct answers, and explanations.
4. Submit the form. The quiz is created through `POST /api/quizzes` on the backend.
5. Login as Student with `student@ecoverse.in` / `password123`.
6. Open `Quiz`, filter by subject, select the teacher-created quiz, answer it, and submit.
7. The backend scores it through `POST /api/quizzes/:id/submit` and returns score, percentage, correct answers, and XP awarded.

## API Map

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service health |
| POST | `/api/auth/register` | Create user |
| POST | `/api/auth/login` | Login and receive tokens |
| GET | `/api/auth/me` | Token identity |
| GET | `/api/challenges` | List active challenges |
| POST | `/api/challenges` | Create challenge for teacher/admin/NGO/government |
| POST | `/api/challenges/activities` | Student proof submission |
| PATCH | `/api/challenges/activities/:id/review` | Approve or reject proof |
| GET | `/api/quizzes?subject=Geography` | List subject quizzes without answers |
| POST | `/api/quizzes` | Teacher creates subject quiz |
| GET | `/api/quizzes/:id` | Get quiz details without answers for students |
| POST | `/api/quizzes/:id/submit` | Submit quiz and award XP |
| GET | `/api/analytics/summary` | Aggregated sustainability metrics |
| GET | `/api/analytics/leaderboard` | Student leaderboard |
| POST | `/api/ai/tutor` | AI tutor response contract |
| POST | `/api/ai/quiz-generator` | AI quiz generation contract |

## Deployment

- Frontend: deploy `client` to Vercel and set `VITE_API_URL` to the Render API URL.
- Backend: deploy `server` to Render and set `CLIENT_URL`, `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and Cloudinary variables.
- Database: create MongoDB Atlas database named `ecoverse`.

## Architecture Notes

The app separates role-aware presentation from backend authorization. The frontend can demo instantly with local seeded data, while the backend provides protected API contracts for real users, proof verification, challenge awards, analytics, Socket.io updates, and AI integrations. The AI endpoints currently return deterministic responses so the project runs without paid API keys; they are intentionally isolated in `server/src/controllers/aiController.js` for replacement with an LLM provider.
