// Basic frontend for speech-to-text + sentiment fetch
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const analyzeBtn = document.getElementById('analyzeBtn');
const transcriptEl = document.getElementById('transcript');
const labelEl = document.getElementById('label');
const scoresEl = document.getElementById('scores');

let recognition = null;
let listening = false;

function initSpeech() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn('Web Speech API not supported in this browser.');
    startBtn.disabled = true;
    stopBtn.disabled = true;
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = true;
  recognition.continuous = true;

  recognition.onresult = (e) => {
    let interimTranscript = '';
    let finalTranscript = transcriptEl.value;
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const result = e.results[i];
      if (result.isFinal) {
        finalTranscript += result[0].transcript + ' ';
        analyze(finalTranscript.trim()); // auto-analyze on final chunks
      } else {
        interimTranscript += result[0].transcript;
      }
    }
    transcriptEl.value = (finalTranscript + interimTranscript).trim();
  };

  recognition.onerror = (e) => {
    console.error('Speech recognition error:', e.error);
  };

  recognition.onend = () => {
    listening = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };
}

async function analyze(text) {
  if (!text || !text.trim()) return;
  try {
    const res = await fetch('/api/sentiment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    if (data.error) {
      labelEl.textContent = 'Error';
      scoresEl.textContent = JSON.stringify(data, null, 2);
      return;
    }
    labelEl.textContent = data.label.toUpperCase();
    scoresEl.textContent = JSON.stringify(data.scores, null, 2);
  } catch (err) {
    console.error(err);
  }
}

startBtn.addEventListener('click', () => {
  if (!recognition) initSpeech();
  if (!recognition) return;
  if (!listening) {
    recognition.start();
    listening = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
  }
});

stopBtn.addEventListener('click', () => {
  if (recognition && listening) {
    recognition.stop();
  }
});

analyzeBtn.addEventListener('click', () => {
  analyze(transcriptEl.value);
});

// Initialize immediately so buttons enable correctly
initSpeech();
