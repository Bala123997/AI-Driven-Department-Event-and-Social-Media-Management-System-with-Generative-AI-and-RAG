# AI-Driven-Department-Event-and-Social-Media-Management-System-with-Generative-AI-and-RAG
An AI-powered web application designed to help an academic department
manage events and social media content through a centralized platform.
The system combines event-management workflows, AI-assisted content
generation, semantic similarity checking, and Retrieval-Augmented
Generation (RAG).
Project repository:
GitHub

Table of Contents
- Overview
- Objectives
- Key Features
- Technology Stack
- System Architecture
- Project Structure
- Prerequisites
- Installation and Setup
- Environment Configuration
- Running the Application
- Useful Commands
- Testing
- Security Notes
- Team Members
- Future Enhancements
Overview
Academic departments regularly organize events, workshops, seminars,
technical activities, and other student-focused programs. Managing event
information, preparing announcements, coordinating approvals, and
maintaining social media content can involve multiple disconnected
activities.

This project provides a centralized platform for department event and
social media management. It uses Generative AI to assist with creating
event captions and descriptions. RAG-based retrieval helps the
department assistant answer questions using relevant stored event and
post information. Semantic embeddings and ChromaDB support similarity
checking and retrieval of relevant content.

The application includes a web frontend, a Node.js API backend, a MySQL
database, and a ChromaDB vector database.
Objectives
- Centralize department event and social media content management.
- Simplify the preparation of event announcements and captions.
- Use Generative AI to assist with caption and description generation.
- Retrieve relevant information using semantic search and RAG.
- Identify potentially similar or duplicate event content.
- Support event registration and related notification workflows.
- Provide a maintainable application structure with separate frontend,
  backend, and data services.
Key Features
Event and Social Media Management
- Manage department event and post information through the
  application.
- Support event content workflows and status handling.
- Provide a centralized interface for department-related
  announcements.
Generative AI Content Assistance
- Generate event captions from event information.
- Generate event descriptions with AI assistance.
- Reduce the manual effort involved in preparing social media content.
Retrieval-Augmented Generation (RAG)
- Accept questions through the department assistant.
- Retrieve relevant event or post information using semantic
  similarity.
- Build context from retrieved records before generating an answer.
Semantic Similarity and Duplicate Detection
- Generate embeddings for event or post content.
- Compare new content with existing approved or scheduled posts.
- Return relevant matches and similarity information.
Vector Search with ChromaDB
- Store and retrieve vector representations of relevant content.
- Synchronize approved event or post information with the vector
  database.
Database and Integration Support
- Use MySQL for application data.
- Provide notification-related backend services.
- Include Google Calendar integration support for event registration
  synchronization when configured.
Feature availability may depend on local database setup, environment
variables, and the required AI or third-party services.

Technology Stack
  Layer                               Technologies
  Frontend                            React, TypeScript, TanStack Start,
TanStack Router

  UI and Styling                      Tailwind CSS, Radix UI, Lucide
React

  Frontend Tooling                    Vite

  Backend                             Node.js, JavaScript

  Database                            MySQL

  Vector Database                     ChromaDB

  AI and Retrieval                    Generative AI services, embeddings,
semantic similarity, RAG

  Integrations                        Google APIs / Google Calendar,
Nodemailer
Testing                             Node.js test runner
System Architecture
The application is organized into the following main layers:
1. Frontend: Provides the user interface for interacting with
   department event and social media features.
2. Backend API: Handles application requests, event-related
   workflows, AI services, notifications, and integrations.
3. MySQL Database: Stores application records such as users, posts,
   events, registrations, and notifications.
4. AI and RAG Services: Generate content, create embeddings,
   retrieve relevant information, and prepare context-aware responses.
5. ChromaDB: Supports vector storage and semantic retrieval for
   relevant content.
                 Users
                   |
                   v
             Web Frontend
          (React / TypeScript)
                   |
                   v
              Node.js API
                   |
        +----------+-----------+
        |          |           |
        v          v           v
      MySQL    AI / RAG     Integrations
     Database  Services     (Google APIs,
        |          |         Notifications)
        |          |
        |          v
        |       Embeddings
        |          |
        |          v
        +------> ChromaDB
              Vector Search
Project Structure
The application is located inside the
Social media platform for departments directory.
Repository/
└── Social media platform for departments/
    ├── api/
    │   ├── server.js
    │   └── services/
    ├── database/
    ├── docs/
    ├── public/
    │   └── prototype/
    ├── scripts/
    ├── src/
    ├── tests/
    ├── .env.example
    ├── package.json
    ├── start-all.js
    ├── start-chroma.ps1
    └── START_APP.bat
  Directory / File                    Purpose
  api/                              Node.js API server and backend
service modules

  api/services/                     AI caption, notification, ChromaDB,
similarity, and RAG services

  database/                         Database-related scripts and
resources

  docs/                             Project and RAG documentation

  public/                           Public frontend assets and
prototype files

  scripts/                          Embedding, synchronization, and
evaluation utilities

  src/                              Frontend application source code

  tests/                            Automated tests

  .env.example                      Example environment configuration
start-all.js                      Starts the API and frontend
development server; on Windows it
also attempts to start ChromaDB
Prerequisites
Install the following before running the project:
- Node.js (use a version compatible with the
  dependencies in package.json)
- npm (included with Node.js)
- MySQL Server
- ChromaDB for vector storage and
  retrieval
- The AI service or model required by your local configuration
- Google API credentials if Google Calendar integration is required
Installation and Setup
1. Clone the repository
git clone https://github.com/Bala123997/AI-Driven-Department-Event-and-Social-Media-Management-System-with-Generative-AI-and-RAG.git
2. Open the application directory
cd AI-Driven-Department-Event-and-Social-Media-Management-System-with-Generative-AI-and-RAG
cd "Social media platform for departments"
3. Install dependencies
npm install
4. Configure the environment
Create a local .env file using .env.example as the reference.

On Windows PowerShell:
Copy-Item .env.example .env
Open .env and enter the configuration values required for your local
setup. Do not publish real API keys, passwords, OAuth secrets, or
encryption keys.
5. Configure MySQL
1. Start your MySQL server.
2. Create the database specified by your DB_NAME environment
   variable.
3. Configure the database host, port, username, and password in .env.
4. Apply the SQL setup scripts supplied in the database/ directory,
   if required by your project setup.
5. Ensure the application database user has the permissions needed by
   the application.
The backend uses MySQL and expects the configured database and required
tables to be available.
6. Configure ChromaDB and AI services
Start or configure ChromaDB according to the project's local setup. On
Windows, the start-all.js script attempts to launch ChromaDB using
start-chroma.ps1 if the ChromaDB heartbeat endpoint is not already
available.

Configure the required AI model or service and its environment variables
according to the project's .env.example and service configuration.
Environment Configuration
The backend reads environment variables from .env using dotenv.

Configuration may include:
- MySQL connection settings (DB_HOST, DB_PORT, DB_USER,
  DB_PASSWORD, DB_NAME)
- API server port (API_PORT)
- Google OAuth credentials and redirect settings, if Google Calendar
  integration is used
- Application encryption configuration
- AI model or service configuration
- ChromaDB connection settings, if customized
Use the actual variable names and descriptions in the supplied
.env.example and source configuration. Never replace real credentials
with public values in this README.
Running the Application
Recommended: Start the application on Windows
From the Social media platform for departments directory, run:
npm run start
This invokes start-all.js, which starts the Node.js API and Vite
frontend development server. On Windows, it also attempts to start
ChromaDB if it is not already running.

Alternatively, use the provided Windows startup script:
.\START_APP.bat
Start services separately
Run the API server:
npm run api
Run the frontend development server in a separate terminal:
npm run dev
The frontend development server normally uses:
http://localhost:5173
The API server defaults to:
http://localhost:3001
The API port can be changed using API_PORT.
Useful Commands
Run these commands from the Social media platform for departments
directory.
  Command                             Description
  npm install                       Install project dependencies

  npm run start                     Start the combined local
application

  npm run dev                       Start the frontend development
server

  npm run api                       Start the backend API server

  npm run build                     Build the frontend application

  npm run preview                   Preview the production build

  npm run test                      Run the configured notification
module test

  npm run lint                      Run ESLint

  npm run chroma:sync               Synchronize the ChromaDB index

  npm run rag:evaluate              Run the RAG evaluation script

  npm run embeddings:backfill       Generate embeddings for existing
posts
npm run db:seed-users             Run the user seeding script
Testing
Run the configured automated test command:
npm test
The repository also contains test files under tests/ and evaluation
utilities under scripts/.

For RAG evaluation:
npm run rag:evaluate
For ChromaDB synchronization:
npm run chroma:sync
Security Notes
- Never commit .env files containing real credentials.
- Keep API keys, database passwords, OAuth secrets, and encryption
  keys private.
- Use .env.example only for placeholder values and configuration
  documentation.
- Restrict database access to trusted users and services.
- Review third-party API permissions before enabling integrations.
- If a credential was accidentally pushed to a public repository,
  rotate or revoke it; deleting it from the latest file does not
  remove it from Git history.
Team Members
  Student Name                Registration Number
  BATTULA BALA SUBRAMANYAM    99240040844
BARRE MAHESH KUMAR          99240040841
BATTULA DEVI SRI VINAY      99240040831
BAREDDY PAVAN KUMAR REDDY   99240040839
Future Enhancements
Potential areas for further development include:
- Additional social media platform integrations.
- Improved event analytics and reporting.
- More advanced AI-assisted content recommendations.
- Enhanced role-based access control and audit reporting.
- Expanded automated testing and deployment workflows.
