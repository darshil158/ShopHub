
# ShopHub

## Step-by-Step Setup & Installation

### 1. Clone the Repository from GitHub

### 2. Install Dependencies
Run:- 
```
npm i
```

### 3. Create the `.env` File
Create a .env file in the backend/ and add the following variables:=
```
PORT=5000
MONGO_URI=mongodb+srv://userid:password@cluster0.hwkxlio.mongodb.net/
JWT_SECRET=mern-ecommerce-super-secret-key-change-in-production-2026
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Store Admin
ADMIN_EMAIL=test@gmail.com
ADMIN_PASSWORD=test123!
```
and Create a .env file in the frontend/ and add the following variables:=
```
VITE_API_URL=http://localhost:5001/api
```

### 4. Start MongoDB

### 5. Run the Server
Start the Express server in backend/ :-
```
npm start
```
You should see:-
```
> start
> node server.js

◇ injected env (7) from .env
MongoDB Connected: ac-loiai5d-shard-00-01.s3vajil.mongodb.net
Server running on port 5001
```


and Start the Frontend server in frontend/ :-
```
npm run dev
```
You should see:-
```
> frontend@0.0.0 dev
> vite

  VITE v8.3.5  ready in 5223 ms
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```


## Features :- 

1. User registration
2. Password hashing with bcrypt
3. Login authentication
4. JWT token generation
5. Middleware for protected routes
6. Accessing logged-in user profile
