# VocalVista — Real-time Voice Sentiment (Starter)

VocalVista is a lightweight starter project for **real-time voice sentiment analysis**:
- The **browser** uses the Web Speech API to transcribe speech into text.
- A **Flask** backend analyzes sentiment using **VADER** (no heavy ML downloads).

> This is a starter you can customize and push to your own GitHub repo.

---

## Features
- Live microphone transcription (start/stop).
- Instant sentiment scores (positive/negative/neutral + compound).
- Clean, responsive UI.

## Tech
- Frontend: HTML, CSS, vanilla JS (Web Speech API)
- Backend: Python 3, Flask, VADER (vaderSentiment)

## Setup & Run

### 1) Create and activate a virtual environment (recommended)
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate
```

### 2) Install dependencies
```bash
pip install -r requirements.txt
```

### 3) Run the server
```bash
python app.py
```
Server runs at: `http://127.0.0.1:5000`

### 4) Open the app
Open `http://127.0.0.1:5000` in your browser. Click **Start** to allow mic permission.

> Note: Web Speech API is best in Chromium-based browsers. If your browser lacks support, you can type into the text box and press **Analyze**.

## Project Structure
```
VocalVista/
├── app.py
├── requirements.txt
├── README.md
└── static/
    ├── index.html
    ├── app.js
    └── styles.css
```

## Deploy / Publish
1. Create a new GitHub repo named `VocalVista`.
2. Copy these files, commit, and push.
3. (Optional) Deploy the Flask app on Render/Railway/Heroku, or containerize with Docker.

## License
MIT (feel free to adapt for your final-year project).
