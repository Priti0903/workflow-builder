# 🚀 AI Workflow Builder

## 📌 Overview

**AI Workflow Builder** is a full-stack AI-powered workflow orchestration platform that allows users to create, save, and execute custom AI pipelines using Google Gemini LLM.

This project demonstrates real-world backend architecture, cloud database integration, and third-party LLM integration in a clean, modular, and production-ready structure.

---

### 🖼️ Application Preview

![Workflow Atelier UI](./assets/img.png)

## ✨ Key Features

- 🧠 Create custom AI workflows  
- 💾 Save workflows in MongoDB Atlas (cloud database)  
- ▶️ Execute workflows on input text  
- 🤖 Process text using Google Gemini API  
- ❤️ Monitor backend, database, and LLM health  
- 🔐 Secure environment variable handling  

---

## 🛠 Tech Stack

### 🔹 Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router

### 🔹 Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Google Gemini API
- dotenv

```
Frontend (React)
↓
Backend API (Express)
↓
MongoDB Atlas (Cloud Database)
↓
Google Gemini LLM API
```

## 📁 Project Structure

```
workflow-builder/
│
├── backend/
│ ├── src/
│ │ ├── routes/
│ │ │ ├── workflow.routes.js
│ │ │ ├── run.routes.js
│ │ │ └── health.routes.js
│ │ └── server.js
│ ├── .env.example
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── components/
│ │ └── main.jsx
│ └── package.json
│
└── README.md
```
## 🔐 Environment Variables
---
Create a `.env` file inside the **backend** folder.

Use `.env.example` as reference:

MONGO_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key

---

## 🚀 How To Run The Project

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Priti0903/workflow-builder.git
cd workflow-builder

```
### 2️⃣ Backend Setup
```
cd backend
npm install

```
Create .env inside backend/:
```
MONGO_URI=your_mongodb_atlas_connection_string
GEMINI_API_KEY=your_gemini_api_key

```
Start Backend
```
npm start

```
Backend Runs on
```
http://localhost:5000

```

### 3️⃣ Frontend Setup

Open a new terminal:
```
cd frontend
npm install
npm run dev
```
Frontend runs on:
```
http://localhost:5173
```

### ❤️ Health Check Endpoint

To verify system status:
```
http://localhost:5000/api/health
```
Expected response:
```
{
  "backend": true,
  "mongo": true,
  "llm": true
}
```
This confirms:
---

✅ Backend server is operational

✅ MongoDB Atlas is connected

✅ Gemini LLM is reachable

---

### 📡 Workflow Automation API

A backend system that allows users to create and execute AI-powered workflows using Gemini API and MongoDB Atlas.

---

### 🚀 API Endpoints

### 🔹 Workflows

### GET /api/workflows
- Fetch all saved workflows  
- Returns list of workflows stored in MongoDB  

### POST /api/workflows
- Create a new workflow  
- Stores workflow configuration in MongoDB Atlas  

---

### 🔹 Execute Workflow

### POST /api/run
- Executes selected workflow  
- Accepts user input  
- Constructs structured prompt  
- Sends request to Gemini API  
- Returns processed response to frontend  

---

### 🔹 Health Check

### GET /api/health
- Verifies backend server status  
- Used to check if API is running properly  

---

### 🔄 How Workflow Execution Works

1. User creates a workflow (e.g., Summarize Text).  
2. Workflow is stored in MongoDB Atlas.  
3. User selects a workflow and provides input text.  
4. Backend constructs a structured prompt.  
5. Gemini API processes the request.  
6. Response is returned to the frontend.  

---

### 🛡 Security Practices

- .env files are ignored using .gitignore  
- API keys are not committed  
- Environment variables are separated from source code  
- MongoDB credentials are stored securely  

---

### 👩‍💻 Author

Priti Vishwakarma  


