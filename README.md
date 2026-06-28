# Task Tracker - MERN Stack Application

A modern, fully-featured Task Tracker web application built with the MERN stack. Designed with clean architecture, reusable components, and production-quality code standards.

## Features

### Core
- **Create / Read / Update / Delete** tasks with instant UI updates
- **Form validation** with clear error messages
- **Restful API** with proper status codes and error handling
- **MongoDB Atlas** integration with Mongoose ODM
- **Responsive UI** built with Tailwind CSS
- **Dark mode** support
- **Toast notifications** for success and error feedback
- **Loading states** and skeleton-ready architecture

### Bonus
- Search tasks by title and description
- Filter by status (Pending, In Progress, Completed)
- Filter by priority (Low, Medium, High)
- Sort by newest/oldest, due date, or priority
- Confirm before delete
- Dashboard cards with live stats (Total, Completed, Pending, High Priority)
- Pagination support
- Reusable component library
- Environment variable configuration
- Context API for state management
- Centralized error handling

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Deployment | Vercel, Render, MongoDB Atlas |

## Project Structure

```
task-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   └── validation.js
│   ├── models/
│   │   └── taskModel.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── utils/
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── ConfirmDeleteModal.jsx
│   │   │   ├── DashboardCards.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskTable.jsx
│   │   ├── context/
│   │   │   ├── TaskContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── hooks/
│   │   │   └── useTasks.js
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Tasks.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Installation

### Prerequisites
- Node.js >= 18
- MongoDB Atlas cluster (or local MongoDB)

### Steps

1. Clone the repository
2. Install dependencies for both backend and frontend:

```bash
# Install root dependencies
npm run install:all

# Or individually
cd backend && npm install
cd ../frontend && npm install
```

3. Configure environment variables:

```bash
# backend/.env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/task-tracker?retryWrites=true&w=majority
NODE_ENV=development

# frontend/.env
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (supports search, filter, sort, pagination) |
| GET | `/api/tasks/stats` | Get dashboard statistics |
| GET | `/api/tasks/:id` | Get single task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Query Parameters (GET /api/tasks)

- `search` - Search by title/description
- `status` - Filter by status
- `priority` - Filter by priority
- `sort` - Sort field (e.g. `-createdAt`, `dueDate`)
- `page` - Page number
- `limit` - Items per page

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set root directory to `frontend`
4. Add environment variable `VITE_API_URL` pointing to Render backend

### Backend (Render)
1. Push code to GitHub
2. Create new Web Service in Render
3. Set root directory to `backend`
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables: `MONGO_URI`, `PORT`, `NODE_ENV`

### Database (MongoDB Atlas)
1. Create a free cluster
2. Add database user
3. Whitelist IPs (or 0.0.0.0/0 for public access)
4. Copy connection string to backend `.env`

## Screenshots

![Dashboard](https://via.placeholder.com/800x450?text=Dashboard+Screenshot)
![Tasks](https://via.placeholder.com/800x450?text=Tasks+List+Screenshot)
![Dark+Mode](https://via.placeholder.com/800x450?text=Dark+Mode+Screenshot)

## License

MIT
