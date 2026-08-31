# SOLUTIONHUB AI — Full-Stack Societal Problem-to-Solution Ecosystem

An AI-powered societal problem-to-solution collaboration platform connecting citizens, students, universities, faculty mentors, and industry partners to identify problems, discover existing solutions, build projects, and track real-world social impact.

---

## ⚡ Quick Start — Run Everything With ONE Command

Run the following command from the project root directory:

```bash
npm start
```
*(or run `./start_all.bat` on Windows)*

This single command concurrently launches all 3 services:
1. 🟡 **Python ML Classifier Service**: `http://127.0.0.1:8000`
2. 🔵 **Express TypeScript Backend API**: `http://localhost:5000/api`
3. 🟢 **React + Bootstrap 5 Frontend**: `http://localhost:5173`

---

## 🛠️ Setup & Database Seeding

### 1. Install Dependencies & Seed Data
```bash
# Seed 3 Universities, 41 Users, 15 Challenges, and 10 Projects
npm run seed
```

### 2. Custom ML Training & Evaluation (Optional)
```bash
# Train ML model on 911 societal challenge dataset
python ai/training/train_classifier.py

# Evaluate ML model (Accuracy, Precision, Recall, F1 Score)
python ai/training/evaluate.py
```

---

## 🔑 Demo Login Accounts

Use these credentials or click the **"Demo Roles"** dropdown in the navigation bar:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Student Lead** | `student@solutionhub.ai` | `student123` |
| **Faculty Mentor** | `faculty@solutionhub.ai` | `faculty123` |
| **University Admin** | `uniadmin@iitm.ac.in` | `admin123` |
| **Industry Partner** | `industry@solutionhub.ai` | `industry123` |
| **System Admin** | `admin@solutionhub.ai` | `admin123` |
| **Citizen** | `citizen@solutionhub.ai` | `student123` |

---

## 🏗️ Architecture

```text
               1. User Submits Problem
                 React + Bootstrap 5
                          │
                          │ 2. POST /api/reports
                          ▼
                 Node.js + Express Backend
                          │
                   ChallengeIQ Engine
                          │
     ┌────────────────────┼────────────────────┐
     ▼                    ▼                    ▼
Python ML API     Embedding Engine        LLM Engine
 (Port 8000)      (Cosine Similarity)  (Reasoning Engine)
     │                    │                    │
     ▼                    ▼                    ▼
Category +        Duplicate Check &     Root Cause &
Confidence         Project Match         Interventions
     │                    │                    │
     └────────────────────┼────────────────────┘
                          │ 3. Store AI Output
                          ▼
                  MongoDB Database
                          │ 4. Render UI Cards
                          ▼
                 React Dashboard / UI
```
