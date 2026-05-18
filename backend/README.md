# Vocabulary Learning App - Backend

Python Flask backend for the vocabulary learning application.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
- Windows: `venv\Scripts\activate`
- Linux/Mac: `source venv/bin/activate`

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### POST /api/vocabulary/parse
Parse CSV content and load vocabulary
- Body: `{ "csvContent": "...", "delimiter": ";" }`
- Response: `{ "success": true, "vocabulary": [...], "count": 10 }`

### GET /api/vocabulary
Get current loaded vocabulary
- Response: `{ "vocabulary": [...], "count": 10 }`

### POST /api/session/start
Start a new learning session
- Body: `{ "mode": "writing", "repetitions": 2, "sessionId": "user123" }`
- Response: `{ "success": true, "sessionId": "user123", "question": {...}, "progress": {...} }`

### POST /api/session/:sessionId/answer
Submit answer for current question
- Body: `{ "answer": "user answer" }`
- Response: `{ "success": true, "result": {...}, "nextQuestion": {...}, "progress": {...}, "isComplete": false }`

### GET /api/session/:sessionId/progress
Get session progress
- Response: `{ "success": true, "progress": {...} }`

### GET /api/health
Health check endpoint
- Response: `{ "status": "healthy", "vocabulary_count": 10, "active_sessions": 1 }`
