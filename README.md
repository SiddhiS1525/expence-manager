# 💰 Expense Manager — MERN Stack Application

This project is created as part of the **Frontend Developer Intern Assignment** for **PrimeTrade.ai**.  
It includes complete Authentication, Dashboard, and Expense CRUD functionality with a modern UI.

---

## 🚀 Features

### 🔐 Authentication
- Signup
- Login
- JWT-based authentication
- Protected routes

### 📝 Expense Management (CRUD)
- Add Expense  
- Edit Expense  
- Delete Expense  
- View All Expenses  
- Search & Filter  

### 👤 User Profile
- Fetch user details  
- Update profile  

### 📊 Dashboard
- Total Expense Summary  
- Monthly Expense Summary  

### 🎨 Modern UI/UX
- Bootstrap 5 UI  
- Custom global CSS  
- Responsive design  

---

## 🛠 Tech Stack

### **Frontend**
- React.js
- React Router DOM
- Bootstrap 5
- Axios
- Custom CSS

### **Backend**
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt Password Hashing
- CORS

---

## 📁 Folder Structure
project/
├── backend/
│ ├── server.js
│ ├── routes/
│ ├── controllers/
│ ├── models/
│ ├── middleware/
│ └── config/
│
└── frontend/
├── src/
├── pages/
├── components/
├── styles/global.css
├── App.jsx
└── main.jsx

---

## 🔧 Installation & Setup

### 🟣 Backend Setup

```bash
cd backend
npm install
Create .env file:
MONGO_URI=your_mongo_connection
JWT_SECRET=your_secret_key
PORT=5000
Run Backend:
node server.js
cd frontend
npm install
npm run dev
The app will run at:
http://localhost:5173
Deployment
Frontend → Vercel

Build:

npm run build


Output:

dist/

Backend → Render

Start Command:

node server.js


Add environment variables in Render dashboard





