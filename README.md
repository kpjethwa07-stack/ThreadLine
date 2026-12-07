# ThreadLine

**A Full-Stack Project Management and Issue Tracking Platform with an AI-Powered Assistant.**

ThreadLine helps teams organize projects, manage issues, track development activity, and collaborate through a centralized workspace. It also features **ThreadLine AI**, an integrated AI assistant powered by Groq with application-aware knowledge retrieval.

[Live Demo](https://threadline-flow.vercel.app/) · [GitHub Repository](https://github.com/kpjethwa07-stack/ThreadLine)

---

## Features

### Project Management
- Create and manage projects.
- Organize development work within projects.
- View project-related information in a centralized dashboard.

### Issue Tracking
- Create and manage project issues.
- Set and update issue priorities.
- Track issue status and assignments.
- Maintain activity records for project work.

### Authentication and Security
- User registration and login.
- JWT-based authentication.
- Password hashing with bcrypt.
- Protected backend routes.

### ThreadLine AI
- Integrated AI assistant powered by Groq.
- Natural-language conversations.
- Application-aware responses using a custom context retrieval system.
- Retrieves relevant information from verified ThreadLine documentation.
- Supports general programming and technical questions.
- Markdown-formatted AI responses, including code blocks, lists and tables.

**Current AI limitation:** Context retrieval uses static application documentation and keyword-based matching. It does not yet retrieve live project or issue data, or execute issue-management actions.

---

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Routing | React Router |
| HTTP Client | Axios |
| UI Icons | Lucide React |
| Markdown Rendering | React Markdown, remark-gfm |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| AI Integration | Groq API |
| AI Context Retrieval | Custom keyword-based retrieval |
| Testing | Node.js test runner |
| Deployment | Vercel |
| Database Hosting | MongoDB Atlas |
| Version Control | Git, GitHub |

---

## AI Architecture

ThreadLine AI uses a retrieval-based approach to provide more accurate answers about the application.

```text
             User Message
                  |
                  v
          AI Chat Endpoint
                  |
                  v
        Context Retrieval Module
                  |
                  v
       ThreadLine Knowledge Base
                  |
                  v
       Relevant Context Selection
                  |
                  v
          System Prompt Builder
                  |
                  v
             Groq API
                  |
                  v
        AI-Generated Response
                  |
                  v
           Chat Interface
```

### Context Retrieval

The backend maintains a structured knowledge base containing verified information about ThreadLine's actual frontend functionality.

When a user asks a question:

1. The retrieval module analyzes the message.
2. It searches the knowledge base for relevant information.
3. Relevant context is selected.
4. The system prompt builder combines the context with the AI instructions.
5. Groq generates a response using the supplied context.

This helps ThreadLine AI provide application-specific guidance instead of relying entirely on generic answers.

The initial implementation uses lightweight keyword-based retrieval rather than a vector database or external embedding service.

---

## Project Structure

```text
ThreadLine/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   └── vercel.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── knowledge/
│   │   ├── services/
│   │   └── server.js
│   ├── test/
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/kpjethwa07-stack/ThreadLine.git
cd ThreadLine
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Keep all credentials private. Never commit your `.env` file.

### 3. Start the backend

```bash
npm run dev
```

The backend runs on port `5000` by default.

### 4. Configure and start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development configuration defaults to the ThreadLine AI-enabled Preview backend. The production build defaults to the Production backend.

To override the API base URL, optionally create a `.env.local` file inside `frontend`:

```env
VITE_API_BASE_URL=https://your-backend-url/api
```

Restart Vite after changing environment variables.

**Note:** The AI endpoint must be deployed to the backend environment being used by the frontend.

---

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT signing and verification |
| `NODE_ENV` | Application environment |
| `GROQ_API_KEY` | Groq API authentication key |
| `GROQ_MODEL` | Optional Groq model override |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Optional backend API base URL |

Never expose backend secrets through frontend environment variables.

---

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Vercel |
| Database | MongoDB Atlas |
| AI Provider | Groq |

- **Frontend:** [threadline-flow.vercel.app](https://threadline-flow.vercel.app/)
- **Backend Health Check:** [ThreadLine API](https://issue-flow-hc3p.vercel.app/api/health)

---

## Future Improvements

- Semantic search and embedding-based retrieval.
- Live workspace context retrieval.
- AI-assisted issue and project operations.
- More advanced conversation context management.
- Improved AI evaluation and response reliability.

---

## Skills Demonstrated

- Full-Stack Web Development
- React Component Development
- REST API Development
- Authentication and Authorization
- MongoDB Database Integration
- AI API Integration
- Retrieval-Augmented Generation Fundamentals
- Prompt Engineering
- Context Retrieval
- Frontend UI/UX Development
- Responsive Web Design
- Git and GitHub
- Cloud Deployment and Environment Configuration

---

## Author

**Kaushal Jethwa**

- [GitHub](https://github.com/kpjethwa07-stack)
- [LinkedIn](https://www.linkedin.com/in/kaushal-jethwa-386928378/)

---

## License

This project is developed for educational, portfolio and learning purposes.
