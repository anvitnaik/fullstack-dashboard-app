# Roxiler FSD Assignment

A full stack web app built with React, Node.js/Express, and MySQL. Users can register, login, and manage their items (CRUD).

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js, Express
- **Database:** MySQL
- **Auth:** JWT + bcrypt

## Prerequisites

- Node.js (v16+)
- MySQL server running locally
- npm

## Setup

### 1. Database

Open MySQL and run the schema file to create the database and tables:

```sql
source schema.sql
```

Or just copy-paste the contents of `schema.sql` into your MySQL client.

### 2. Backend

```bash
cd backend
cp ../.env.example .env
```

Edit the `.env` file with your actual MySQL credentials and a JWT secret:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=roxiler_db
JWT_SECRET=somesecretkey123
```

Then install dependencies and start:

```bash
npm install
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/profile` - Get current user (protected)

### Items (all protected)
- `GET /api/items` - Get all items for logged in user
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

## Notes

- Make sure MySQL is running before starting the backend
- The `.env` file is not included in the repo for security reasons. Create it from `.env.example`
- Frontend expects backend to be running on port 5000
