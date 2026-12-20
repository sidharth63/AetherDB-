<div align="center">

# 🚀 AetherDB

### AI-Powered SQLite Database Workspace

**Upload • Explore • Query • Analyze • Chat**

Built with ❤️ by **Team Echelon**

---

*A modern full-stack database workspace that simplifies SQLite database management with an intuitive UI, powerful SQL tools, and an extensible AI-powered assistant.*

</div>

---

## ⚡ Project at a glance

<div align="center">

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=flat-square&logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)

**A single workspace for database exploration and SQL workflows.**

</div>

| Area | Current project documentation |
|---|---|
| Database workspace | SQLite upload, schema inspection, table browsing and metadata |
| SQL playground | Query execution, results and error handling |
| Authentication | JWT authentication and protected routes |
| AI copilot | Modular agent/tool architecture documented; advanced LLM conversation features still in progress |
| Team | Team Echelon |

### Architecture

```mermaid
flowchart LR
    U[User] --> FE[React workspace]
    FE --> API[FastAPI services]
    API --> AUTH[JWT authentication]
    API --> DB[SQLite database operations]
    API --> SCHEMA[Schema extraction]
    API --> SQL[SQL validation and execution]
    FE --> COP[AI Copilot interface]
    COP --> AG[Agent and tool router]
    AG --> SCHEMA
    AG --> SQL
    AG --> INS[Data explanation and chart tools]
```

> **Implementation status:** The README documents working authentication, SQLite upload, schema exploration and SQL execution. The AI Copilot's underlying architecture is documented; natural-language-to-SQL and several advanced features remain listed as work in progress.

[**Explore the repository →**](https://github.com/sidharth63/AetherDB-)

---

# 📖 About

AetherDB is a modern full-stack web application designed to simplify SQLite database management through an elegant web interface.

Instead of switching between multiple database tools, AetherDB provides a unified workspace where users can upload SQLite databases, inspect schemas, browse tables, execute SQL queries, and interact with an AI-powered database assistant.

The project was built as part of our learning journey in modern full-stack development using React and FastAPI while following clean architecture, modular design, and scalable development practices.

---

# 👥 Team Echelon

| Name | Role |
|------|------|
| **Rompicharla Siddharth** | Full Stack Development |
| **Madhusri Mahalakshmi** | Frontend Development |
| **N. Mahesh** | Backend Development |
| **R. Alagu Shree** | Testing & Documentation |

---

# ✨ Features

## 🔐 Authentication

- Secure Login Interface
- JWT Authentication
- Protected Routes
- Session Management
- Logout Functionality

---

## 📂 Database Workspace

- 📤 Upload SQLite Databases
- 🗄️ Schema Explorer
- 📑 Browse Tables & Columns
- 🔗 Relationship Inspection
- 📊 Database Metadata Viewer

---

## 💻 SQL Playground

- Execute SQL Queries
- View Query Results
- Error Handling
- Safe Database Interaction

---

## 🤖 AI Copilot (Architecture Implemented)

- AI Chat Interface
- Agent-Based Backend Design
- Tool Routing Architecture
- Database Schema Understanding
- SQL Generation Pipeline
- Query Execution Tool
- Data Explanation Module
- Chart Generation Module
- Flowchart Generation Module

> **Note:** Core AI architecture is implemented. LLM integration and advanced conversational capabilities are currently being completed.

---

## 🎨 Modern User Interface

- Responsive Dashboard
- Sidebar Navigation
- Dark Theme UI
- Smooth User Experience
- Modular React Components

---

# 🚧 Features In Progress

- 🧠 AI Natural Language to SQL
- 📊 Analytics Dashboard
- 📜 Query History
- 📈 Interactive Charts
- 🔄 Streaming AI Responses
- 📁 Multi Database Workspace
- ☁ Cloud Database Support

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Framer Motion

---

## Backend

- FastAPI
- SQLite
- SQLAlchemy
- Pydantic
- Uvicorn
- JWT Authentication

---

## AI Architecture

- Agent-Based Design
- Modular Tool Router
- Schema Extraction
- SQL Validation
- Query Execution Engine
- Chart Builder
- Flowchart Generator

---

# 📂 Project Structure

```text
AetherDB
│
├── backend
│   ├── app
│   │   ├── agents
│   │   ├── api
│   │   ├── core
│   │   ├── models
│   │   ├── repositories
│   │   ├── services
│   │   ├── storage
│   │   ├── tools
│   │   ├── utils
│   │   └── schemas
│   │
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   ├── services
│   │   └── utils
│
└── README.md
```

---

# 🚀 Current Capabilities

✔ Secure User Authentication

✔ Upload SQLite Databases

✔ Explore Database Schema

✔ Browse Tables

✔ Execute SQL Queries

✔ AI Copilot Interface

✔ Backend AI Agent Architecture

✔ Tool-Based Query Processing

✔ Modern Dashboard

✔ REST API Integration

---

# 🧠 AI Architecture

The AI Assistant follows a modular Agent + Tool architecture.

```
User
   │
   ▼
AI Copilot
   │
   ▼
Agent
   │
   ├── Schema Tool
   ├── SQL Generator
   ├── Query Executor
   ├── Data Explainer
   ├── Chart Generator
   └── Flowchart Generator
```

This modular approach makes the assistant scalable and allows future tools to be integrated with minimal changes.

---

# 📚 What We Learned

Throughout this project we gained practical experience in:

- Full Stack Development
- FastAPI REST APIs
- React Application Development
- Authentication using JWT
- SQLite Database Management
- AI Agent Architecture
- Tool-Based Backend Design
- API Integration using Axios
- Responsive UI Development
- Component-Based Architecture
- Git & GitHub Collaboration
- Clean Project Architecture
- Debugging Frontend & Backend Systems

---

# 💡 Challenges We Faced

Building AetherDB taught us much more than writing code.

Some of the major challenges included:

- Designing scalable project architecture
- Connecting React with FastAPI
- Managing uploaded SQLite databases
- Dynamic schema extraction
- SQL validation and execution
- Authentication flow
- Designing reusable UI components
- Building modular AI architecture
- Git merge conflicts and version control
- Maintaining clean folder organization

Every challenge helped us become better developers and strengthened our understanding of real-world software development.

---

# 🌱 Future Roadmap

Our future goals include:

- 🤖 Complete AI Database Assistant
- 💬 Natural Language to SQL
- 📊 Intelligent Analytics Dashboard
- 📈 Auto Chart Generation
- 📜 Query History
- 📁 Multi Workspace Support
- ☁ Cloud Database Integration
- 🔄 Streaming AI Responses
- 🧠 Smarter Database Insights

---

# ❤️ Our Journey

AetherDB started as a simple idea—to create a better way to interact with SQLite databases while learning modern software engineering.

Over time, the project evolved from a basic database viewer into a complete full-stack workspace featuring authentication, schema exploration, SQL execution, modular backend architecture, and the foundation for an AI-powered database assistant.

This journey involved countless hours of designing interfaces, restructuring project architecture, debugging APIs, solving merge conflicts, improving code quality, and continuously refining the user experience.

Although a few advanced AI capabilities are still under active development, the project already reflects our commitment to building scalable software while learning industry-standard technologies and development practices.

Every feature represents not only code we wrote, but also the knowledge, teamwork, and persistence we gained throughout this journey.

---

<div align="center">

## ❤️ Thank You for Visiting AetherDB

**Built with dedication by Team Echelon**

⭐ If you found this project interesting, consider giving it a star.

</div>
