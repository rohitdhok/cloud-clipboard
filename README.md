# Cloud Clipboard

A lightweight, cloud-based text-sharing application that allows users to transfer text between devices using a short, unique access code.

Create a clipboard, receive a code, and retrieve your text from another device — without creating an account.

## Live Demo

- **Frontend:** [https://cloudclipboard-pi.vercel.app]
- **Backend API:** [https://cloud-clipboard-api-yvs6.onrender.com/api]

## Features

- **Instant Text Sharing:** Share text between devices using a unique access code.
- **Cloud Storage:** Store clipboard content in Firebase Firestore.
- **Short Access Codes:** Generate unique, six-character hexadecimal codes.
- **Automatic Expiration:** Clipboard entries expire after 10 minutes.
- **Cross-Device Access:** Retrieve shared content from any device using its access code.
- **No Account Required:** Share and retrieve text without user registration.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express |
| Database | Firebase Firestore |
| Firebase Integration | Firebase Admin SDK |
| Deployment | Vercel, Render |

## Architecture

```text
User
  |
  v
React Frontend (Vercel)
  |
  v
Express REST API (Render)
  |
  v
Firebase Firestore
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/clipboard` | Create a new clipboard |
| GET | `/api/clipboard/:code` | Retrieve clipboard content |
| GET | `/api/health` | Check API health |

### Create Clipboard

**Request**

```http
POST /api/clipboard
Content-Type: application/json
```

```json
{
  "text": "Hello from Cloud Clipboard!"
}
```

**Response**

```json
{
  "success": true,
  "code": "A1B2C3"
}
```

### Retrieve Clipboard

**Request**

```http
GET /api/clipboard/A1B2C3
```

**Response**

```json
{
  "message": "success",
  "text": "Hello from Cloud Clipboard!"
}
```

## Project Structure

```text
cloud-clipboard/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── credentials/
│   ├── src/
│   │   ├── config/
│   │   │   └── firebase.js
│   │   ├── controllers/
│   │   │   ├── clipboard.controllers.js
│   │   │   └── health.controller.js
│   │   ├── routes/
│   │   │   ├── clipboard.routes.js
│   │   │   └── health.routes.js
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Local Setup

### Prerequisites

- Node.js
- npm
- Firebase project with Firestore enabled

### 1. Clone the repository

```bash
git clone https://github.com/rohitdhok/cloud-clipboard.git
cd cloud-clipboard
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `credentials` directory and place your Firebase service account JSON inside it:

```text
server/credentials/serviceAccountKey.json
```

### 3. Start the backend

```bash
npm run dev
```

The backend runs on port `3000` by default.

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Port provided by the hosting platform |
| `SERVER_PORT` | Local backend port |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Firebase service account JSON as a string |

The backend supports loading Firebase credentials from a local JSON file during development or an environment variable during deployment.

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

## Expiration

Each clipboard entry has a 10-minute validity period.

Expired entries are rejected when accessed. The backend also deletes an expired entry when it detects that the entry has expired.

## Security Notes

- Firebase service account credentials must never be committed to version control.
- Configure sensitive credentials through environment variables in production.
- Clipboard access is based on possession of the generated access code.

---

**Built as a cloud computing project to explore REST APIs, cloud databases, and application deployment.**