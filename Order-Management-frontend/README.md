
---

## **Frontend (React + TypeScript + Tailwind CSS)**

```markdown
# Order Management Frontend

## Overview
This is the frontend for the Order Management system. It is built using React, TypeScript, and Tailwind CSS.
It communicates with the backend via REST APIs using Axios and supports JWT authentication.

## Features
- User registration and login
- Order listing, creation, and filtering
- JWT authentication using cookies (`withCredentials: true`)
- Form validation and error handling
- Responsive UI with Tailwind CSS
- Icons using lucide-react
- State management via React Context

## Tech Stack
- React + TypeScript
- Tailwind CSS
- Axios
- React Router v6
- lucide-react icons
- React Context for auth state
- React Query / SWR (optional caching for API calls)

## Getting Started

### Prerequisites
- Node.js >= 20.19.6
- Backend API running at `http://localhost:3000` (or change baseURL in .env file)

### Installation
1. Clone the repository
2. run:
```bash
npm install
```
3. Environment Variables Setup:
   1. create a new file named .env.
   2. Open .env.example and copy all its contents into the new .env file.
   3. Update the values in .env according to your environment:
     BE_BASE_URL="http://localhost:3000/api" <!-- the backend base url  -->
4. run:
   ```bash
   npm run dev
   ```

