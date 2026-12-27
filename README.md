# AI Interview Preparation Assistant

## Overview

AI Interview Preparation Assistant is a web-based application designed to help students and job seekers prepare for interviews with the support of Artificial Intelligence.

The application integrates Google's Gemini API to provide AI-powered assistance for interview preparation. It follows a full-stack architecture with a React.js frontend and a Node.js and Express.js backend, providing an interactive user experience.

## Features

- **AI-Powered Assistance:** Integrates Google Gemini API to provide intelligent responses for interview preparation.
- **Interview Preparation:** Helps users practice interview-related questions and strengthen their technical understanding.
- **Interactive Interface:** Provides a simple and user-friendly environment.
- **Frontend and Backend Integration:** Connects the React frontend with backend services through API endpoints.
- **Modular Architecture:** Maintains separate client and server directories for better project organization.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Build Tool | Vite |
| API Communication | REST APIs |
| Development Tools | Visual Studio Code, Git, GitHub |

## Project Structure

```text
AI-Interview-Preparation-Assistant/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
│
├── server/
│   ├── .gitignore
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/123bhumi-web/AI-Interview-Preparation-Assistant.git
```

### 2. Navigate to the Project Directory

```bash
cd AI-Interview-Preparation-Assistant
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open a separate terminal:

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `server` directory and add your required API credentials and configuration.

### 6. Run the Application

Start the backend and frontend in separate terminals using the development scripts configured in their respective `package.json` files.

## AI Integration

The application uses Google's Gemini API to support its AI-powered functionality. The backend communicates with the AI service and provides generated responses to the frontend.

API credentials are managed through environment variables to keep sensitive information separate from the application code.

## Future Enhancements

- Expand interview preparation support across different technical domains.
- Improve the personalization of interview practice.
- Introduce more detailed feedback on user responses.
- Enhance application performance and user experience.
