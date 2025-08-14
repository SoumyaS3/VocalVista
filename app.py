from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import os

app = Flask(__name__, static_folder="static")
CORS(app)
analyzer = SentimentIntensityAnalyzer()

@app.get("/")
def index():
    return send_from_directory(app.static_folder, "index.html")

@app.post("/api/sentiment")
def sentiment():
    data = request.get_json(force=True, silent=True) or {}
    text = (data.get("text") or "").strip()
    if not text:
        return jsonify({"error": "No text provided."}), 400

    scores = analyzer.polarity_scores(text)
    compound = scores["compound"]
    if compound >= 0.05:
        label = "positive"
    elif compound <= -0.05:
        label = "negative"
    else:
        label = "neutral"

    return jsonify({
        "text": text,
        "label": label,
        "scores": scores
    })

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
