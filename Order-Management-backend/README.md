# Order Management Backend

## Overview
This is the backend for the Order Management system. It is built using Node.js, Express, and TypeScript. 
It provides APIs for user authentication (JWT), order management, and role-based access control.

## Features
- User registration and login (JWT-based)
- Role-based access (Admin, Employee, Customer)
- Order (Get / Create) operations
- Query parameters for pagination and filtering
- Secure HTTP-only cookies for JWT authentication
- Data validation using class-validator

## Tech Stack
- Node.js & Express
- TypeScript
- MySQL Database

## Getting Started

### Prerequisites
- Node.js >= 20.19.6
- MySQL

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
      PORT=3000
      DB_HOST=localhost
      DB_PORT=your_db_port
      DB_USER=your_db_user
      DB_PASSWORD=your_db_password
      DB_NAME=order_management
      JWT_SECRET=your_jwt_secret
      JWT_EXPIRES_IN="1h"
      REFRESH_TOKEN_EXPIRES_IN="24h"
      REACT_BASE_URL="http://localhost:5173" or change it to to your base react url
1. run:
   ```bash
   npm run start
   ```
