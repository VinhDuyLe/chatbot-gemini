# Gemini Chat Project

This repository contains a full-stack AI chatbot application powered by Google Gemini, featuring a React frontend and a Spring Boot backend.

## Project Structure

- **gemini-chat-frontend/**: React + Vite frontend for user interaction.
- **gemini.chatbot/**: Spring Boot backend providing AI chat services.

---

## 1. Frontend: `gemini-chat-frontend`

### Features
- Modern React UI (Vite, functional components)
- Chat interface for sending/receiving messages
- API integration with backend

### Getting Started

```bash
cd gemini-chat-frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

---

## 2. Backend: `gemini.chatbot`

### Features
- Spring Boot REST API
- Handles chat requests and responses
- Integrates with Gemini AI (or mock service)

### Getting Started

```bash
cd gemini.chatbot
./mvnw spring-boot:run
```

The backend will run at `http://localhost:8080` by default.

---

## API Endpoints

- `POST /api/ask` — Send a chat message, receive AI response

---

## Development

- Frontend: Edit React components in `src/`
- Backend: Java code in `src/main/java/com/ai/gemini/chatbot/`

---

## Requirements
- Node.js (for frontend)
- Java 17+ & Maven (for backend)

---

## License

MIT License. See LICENSE file for details.

---

## Credits

- [Google Gemini](https://ai.google/discover/gemini/) (AI model)
- [React](https://react.dev/)
- [Spring Boot](https://spring.io/projects/spring-boot)

---

## Contact

For questions or support, please open an issue or contact the maintainer.
