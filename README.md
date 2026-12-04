
# ShopHub

## Step-by-Step Setup & Installation

### 1. Clone the Repository from GitHub

### 2. Install Dependencies
Run:- 
```
npm i
```

### 3. Create the `.env` File
Create a .env file in the jwt-lab/ and add the following variables:=
```
PORT=5000
MONGO_URI=mongodb+srv://userid:password@cluster0.hwkxlio.mongodb.net/
JWT_SECRET=my_super_secret_key_51
```

### 4. Start MongoDB

### 5. Run the Server
Start the Express server:-
```
npm start
```

You should see:-
```
Server started on port 5000
MongoDB connected
```


## Features :- 

1. User registration
2. Password hashing with bcrypt
3. Login authentication
4. JWT token generation
5. Middleware for protected routes
6. Accessing logged-in user profile
