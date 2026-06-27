# Blog Platform with Comments

## 📌 Project Overview

This is a full-stack Blog Platform that allows users to register, log in, create blog posts, edit or delete their own posts, and interact with other users through comments.

The project is built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

---

## 🚀 Features

### User Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes

### Blog Management

* Create Blog Posts
* View All Blog Posts
* Edit Existing Posts
* Delete Posts

### Comments

* Add Comments to Blog Posts
* View Comments
* User Interaction

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt

---

## 📂 Project Structure

```
Blogplatform/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── controllers/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/shandeeptha/Blogplatform-FullStack.git
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend` folder.

Example:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## ▶️ Run the Application

### Start Backend

```bash
cd backend
npm start
```

### Start Frontend

```bash
cd frontend
npm start
```

The frontend will run on:

```
http://localhost:3000
```

The backend will run on:

```
http://localhost:5000
```

---

## 📡 REST API Endpoints

### Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

### Blog Posts

* GET `/api/blogs`
* POST `/api/blogs`
* PUT `/api/blogs/:id`
* DELETE `/api/blogs/:id`

### Comments

* GET `/api/comments/:blogId`
* POST `/api/comments`

---

## 📸 Screenshots

Add screenshots of:

* Login Page
* Register Page
* Home Page
* Create Blog Page
* Comments Section

---

## 👨‍💻 Author

**Shandeeptha**

GitHub Repository:
https://github.com/shandeeptha/Blogplatform-FullStack

---

## 📄 License

This project is created for educational and learning purposes.
