# TaskFlow API

A simple HTTP API built with Node.js using ES Modules.

## Requirements
- Node.js

## Installation

Clone the repository:

```bash
git clone https://github.com/senet03/taskflow-api.git
```

Navigate into the project:

```bash
cd taskflow-api
```

## Run the server

```bash
npm start
```

Server runs at http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| GET | /health | Server health check |
| GET | Unknown routes | JSON 404 response |

## Run fetch tests

```bash
npm run fetch
```

## Technologies
- Node.js
- JavaScript ES Modules
- HTTP module
- Fetch API