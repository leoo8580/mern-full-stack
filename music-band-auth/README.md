# Prince Jericho Band Auth System

A full-stack authentication and user management system built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## Features

- User authentication (Login/Register)
- Role-based authorization (Admin/User)
- User management CRUD operations
- Secure password handling
- JWT-based authentication
- Responsive dashboard interface

## Tech Stack

- **Frontend:**
  - React.js
  - React Router
  - Axios
  - Bootstrap
  - JWT Decode

- **Backend:**
  - Node.js
  - Express.js
  - MongoDB with Mongoose
  - JWT for authentication
  - Bcrypt for password hashing

## Getting Started

1. Clone the repository
```bash
git clone [repository-url]
```

2. Install dependencies for both frontend and backend
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Set up environment variables
   - Create `.env` file in the backend directory with:
     ```
     PORT=5001
     MONGO_URI=your_mongodb_uri
     JWT_SECRET=your_jwt_secret
     TOKEN_EXPIRY=24h
     CORS_ORIGIN=http://localhost:3000
     ```
   - Create `.env` file in the frontend directory with:
     ```
     REACT_APP_API_BASE_URL=http://localhost:5001
     ```

4. Run the application
```bash
# Run backend (from backend directory)
npm run dev

# Run frontend (from frontend directory)
npm start
```

## Available Scripts

In the backend directory:
- `npm run dev`: Runs the server in development mode
- `npm start`: Runs the server in production mode

In the frontend directory:
- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.