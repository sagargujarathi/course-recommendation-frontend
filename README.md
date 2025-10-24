# Student Course Recommendation – Web App

A clean React + Vite + TypeScript frontend for the Student Course Recommendation system.

Built with Bun for dev and dependency management.

## Features

- Auth: signup and login
- Predict: estimate a student’s grade for a course
- Recommend: top courses by roll number, with analysis and trends
- Health indicator in the navbar, showing API status and base URL

## Prerequisites

- [Bun](https://bun.sh/) 1.2+
- Backend API available with these endpoints:
  - POST /signup
  - POST /login
  - POST /predict
  - POST /recommend
  - GET /health

## Setup

1. Configure environment

Copy `.env.example` to `.env` and set your API base URL:

```
VITE_API_URL=http://localhost:8000
```

2. Install dependencies

```powershell
bun install
```

3. Run the dev server

```powershell
bun dev
```

4. Build for production

```powershell
bun run build
```

5. Preview the production build

```powershell
bun run preview
```

## Notes

- Auth is tracked via a simple `localStorage` flag for demo purposes.
- All API calls use `VITE_API_URL` if set; when empty, requests are sent to the same origin.
  reactDom.configs.recommended,
