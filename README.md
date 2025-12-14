# AI Startup Idea Validator

A Full-Stack MERN application that uses Artificial Intelligence to validate startup ideas. Users can submit a startup concept, and the system generates a detailed analysis including market viability, competitor landscape, and profitability scoring.

## 🚀 Features

*   **Instant AI Validation**: Powered by OpenAI (GPT-3.5/4) to analyze ideas in real-time.
*   **Comprehensive Reports**: Generates structured data including:
    *   Problem & Solution Analysis
    *   Target Audience & Market Overview
    *   Competitor Analysis (Top 3 competitors)
    *   Recommended Tech Stack
    *   Risk Assessment (Low/Medium/High)
    *   Profitability Score (0-100)
*   **Dashboard**: View all previously validated ideas in a grid layout.
*   **Premium UI**: Modern, responsive interface keying into a "dark mode" aesthetic with glassmorphism effects.
*   **Interactive Design**: Animated loading states, hover effects, and clean typography.

## 🛠️ Tech Stack

### Frontend
*   **React (Vite)**: Fast, modern frontend tooling.
*   **Tailwind CSS**: Utility-first styling for specific, premium designs.
*   **Lucide React**: Beautiful, consistent icons.
*   **Axios**: For handling API requests.

### Backend
*   **Node.js & Express**: Robust REST API architecture.
*   **MongoDB & Mongoose**: Flexible schema for storing ideas and complex JSON AI responses.
*   **OpenAI API**: The core intelligence engine.
*   **Nodemon**: For smooth development experience.

## ⚙️ Installation & Setup

### Prerequisites
*   Node.js installed on your machine.
*   MongoDB running locally or a cloud URI.
*   An OpenAI API Key.

### 1. Clone the Repository
```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Backend Setup
Navigate to the backend folder and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory (or copy `.env.example`):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/schmooze
OPENAI_API_KEY=your_openai_api_key_here
```

Start the server:
```bash
npm run dev
```
*Server runs on http://localhost:5000*

### 3. Frontend Setup
Open a new terminal, navigate to the frontend folder, and install dependencies:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```
*Frontend runs on http://localhost:5173*

## 🔌 API Endpoints

### Ideas
*   `POST /api/ideas`: Submit a new idea for analysis.
    *   Body: `{ "title": "String", "description": "String" }`
*   `GET /api/ideas`: Retrieve all validated ideas.
*   `GET /api/ideas/:id`: Retrieve a specific idea's detailed report.

## 📝 Assignment Notes
This project was built to satisfy the "Schmooze Media Technical Screening Task". It fulfills all requirements:
*   MERN Stack implementation.
*   AI Integration returning structured JSON.
*   Dashboard and Detail views.
*   Deployment-ready architecture.

## 🛡️ License
MIT
