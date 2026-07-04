# Bulk Email Sender - Frontend Migration (Next.js)

## Overview

This project migrates the original vanilla HTML/CSS/JavaScript frontend to Next.js while keeping the existing Hono backend and SQLite database unchanged.

## Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- React Quill

### Backend
- Hono (Unchanged)
- SQLite (Unchanged)
- Nodemailer (Unchanged)

## Features

- Login Page
- Compose Email Page
- SMTP Configuration Page
- Email Reports Page
- Rich Text Editor (Quill)
- Responsive Design
- Reusable Components
- Clean Folder Structure

## Project Structure

```text
src/
├── app/
├── components/
├── lib/
└── types/
```

## Run Frontend

```bash
npm install
npm run dev -- -p 3001
```

Frontend URL:

```text
http://localhost:3001
```

## Notes

- Backend logic was not modified.
- Database schema was not changed.
- The migration focuses only on frontend modernization and architecture improvements.