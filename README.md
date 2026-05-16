# Fullstack Task Dashboard

A premium Task Dashboard built with React (Vite), Tailwind CSS, and Node.js/Express.

## Features
- **Kanban Board**: Drag-and-drop style layout (static columns) with task cards.
- **Smart Search**: Filter tasks by name, priority, and status simultaneously.
- **Task Management**: Create, view, and update tasks via a beautiful modal.
- **Daily Activity Graph**: 24-hour multi-line chart with independent Y-axes and PDF export.
- **Responsive Sidebar**: Collapsible sidebar with smooth transitions.
- **Premium UI**: Modern aesthetics with Inter & Outfit typography, glassmorphism, and subtle animations.

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide React, Framer Motion.
- **Backend**: Node.js, Express, CORS.
- **Persistence**: JSON-based mock storage.

## Setup Instructions

### 1. Backend Setup
```bash
cd server
npm install
npm start
```
The server will run on [http://localhost:5000](http://localhost:5000).

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The frontend will run on [http://localhost:3000](http://localhost:3000).

## API Endpoints
- `GET /api/tasks`: Fetch tasks with filtering and pagination.
- `POST /api/tasks`: Create a new task.
- `PUT /api/tasks/:id`: Update an existing task.
- `DELETE /api/tasks/:id`: Delete a task.
- `GET /api/graph-data`: Fetch 24-hour graph data.
