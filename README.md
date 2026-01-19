# Express PostgreSQL CRUD API

A simple and efficient REST API built with Node.js, Express, and PostgreSQL for managing user data with full CRUD operations.

## Features

**Complete CRUD Operations**: Create, Read, Update, Delete users  
**PostgreSQL Database**: Reliable data persistence  
**Input Validation**: Joi-based request validation  
**Error Handling**: Centralized error handling middleware  
**CORS Support**:  Cross-origin requests enabled  
**Environment Configuration**: Secure configuration with dotenv  
**Development Ready**: Nodemon for hot-reload during development  

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js 5.2.1
- **Database:** PostgreSQL
- **Validation:** Joi
- **Additional:** CORS, dotenv, pg

## Project Structure

```
express-postgres-crud-api/
├── src/
│   ├── config/
│   │   └── db.js              # PostgreSQL connection configuration
│   ├── controllers/
│   │   └── userControllers.js # Business logic for user operations
│   ├── data/
│   │   ├── createUserTable.js # Table initialization
│   │   └── data.sql           # SQL schema definitions
│   ├── middlewares/
│   │   ├── errorHandler.js    # Global error handling
│   │   └── inputValidator.js  # Joi request validation
│   ├── models/
│   │   └── userModel.js       # User data model
│   ├── routes/
│   │   └── userRoutes.js      # API route definitions
│   └── index.js               # Application entry point
├── package.json
└── .env                       # Environment variables (not included)
```

## API Architecture

```mermaid
graph TB
    Client["Client Request"]
    
    Client -->|HTTP Request| Server["Express Server<br/>Port 3001"]
    
    Server -->|Route Matching| Router["User Routes<br/>/api/user<br/>/api/users"]
    
    Router -->|Validation| Validator["Input Validator<br/>Middleware<br/>Joi Schema"]
    
    Validator -->|Valid Request| Controller["User Controller<br/>CRUD Operations"]
    
    Controller -->|Query| Model["User Model<br/>Database Query Builder"]
    
    Model -->|Execute Query| DB["PostgreSQL Database<br/>Users Table"]
    
    DB -->|Query Result| Model
    
    Model -->|Response Data| Controller
    
    Controller -->|Response Object| ErrorHandler["Error Handler<br/>Middleware"]
    
    ErrorHandler -->|HTTP Response| Client
    
    style Client fill:#e1f5ff
    style Server fill:#fff3e0
    style Router fill:#f3e5f5
    style Validator fill:#fce4ec
    style Controller fill:#e8f5e9
    style Model fill:#f1f8e9
    style DB fill:#eeeeee
    style ErrorHandler fill:#ffe0b2
```

## API Endpoints

### Base URL
```
http://localhost:3001/api
```

### Endpoints

| Method  |   Endpoint  |    Description    |
|-------- |-------------|------------------ |
| `POST`  | `/user`     | Create a new user |
| `GET`   | `/users`    | Get all users     |
| `GET`   | `/user/:id` | Get user by ID    |
| `PUT`   | `/user/:id` | Update user by ID |
| `DELETE`| `/user/:id` | Delete user by ID |

## Installation

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/express-postgres-crud-api.git
   cd express-postgres-crud-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```env
     PORT=
     USER=""
     HOST=""
     DATABASE=""
     DBPORT=
     PASSWORD=""
   ```

4. **Run database setup**
   ```bash
   npm run dev
   ```

## Usage

### Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3001` with hot-reload enabled.

### Example Requests

**Create User**
```bash
curl -X POST http://localhost:3001/api/user \
  -H "Content-Type: application/json" \
  -d '{"name":"abc","email":"abc@example.com"}'
```

**Get All Users**
```bash
curl http://localhost:3001/api/users
```

**Get User by ID**
```bash
curl http://localhost:3001/api/user/1
```

**Update User**
```bash
curl -X PUT http://localhost:3001/api/user/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"abcd"}'
```

**Delete User**
```bash
curl -X DELETE http://localhost:3001/api/user/1
```


