# SentiFlow AI 🧠

> Real-time AI-powered Sentiment Analysis using Groq API & Llama 3.3

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Groq](https://img.shields.io/badge/Groq-API-orange?style=flat-square)
![Llama](https://img.shields.io/badge/Llama-3.3_70B-blue?style=flat-square)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)

## 🌐 Live Demo
[sentiflow-ai.vercel.app](https://sentiflow-ai.vercel.app)

## 📌 About
SentiFlow AI is a production-grade sentiment analysis web application that uses **Llama 3.3 70B** via **Groq API** to analyze text in real-time. It detects sentiment, emotions, key phrases, and provides an AI-generated summary.

## ✨ Features
- ✅ Real-time sentiment detection (Positive / Negative / Neutral)
- ✅ Confidence score with visual meter
- ✅ Emotion detection (joy, anger, sadness, etc.)
- ✅ Key phrase extraction
- ✅ AI-generated summary
- ✅ Analysis history (last 5 analyses)
- ✅ Example texts to try
- ✅ Fully responsive design

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18 |
| AI Model | Llama 3.3 70B Versatile |
| AI Provider | Groq API |
| Deployment | Vercel |
| Styling | CSS-in-JS (JSX) |

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/sentiment-analysis-ai.git
cd sentiment-analysis-ai
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env.local
```
Edit `.env.local` and add your Groq API key:
```
GROQ_API_KEY=your_key_here
```
Get your free key at [console.groq.com](https://console.groq.com)

### 4. Run locally
```bash
npm run dev
```
Open [http://localhost:5000](http://localhost:5000)

## 🌐 Deploy on Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variable: `GROQ_API_KEY`
5. Deploy! ✅

## 📊 How It Works
```
User Input Text
      ↓
Next.js API Route (/api/analyze)
      ↓
Groq API (Llama 3.3 70B)
      ↓
JSON Response: sentiment, confidence, emotion, keyPhrases, summary
      ↓
Beautiful Dashboard UI
```

## 🙏 Credits
- Forked and extended from sentiment analysis concepts
- Built with [Groq](https://groq.com) and [Next.js](https://nextjs.org)
- Dataset references: Amazon Reviews, Twitter Sentiment140

## 📄 License
MIT License — free to use and modify with attribution.

---
Built by **Kona Rithik Sai Kumar** | [LinkedIn](https://linkedin.com/in/kona-rithik-sai-kumar-147432292)
# sentiment-analysis-ai
