import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: "Text is required" });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are a sentiment analysis AI. Analyze the given text and respond ONLY with a valid JSON object in this exact format:
{
  "sentiment": "POSITIVE" or "NEGATIVE" or "NEUTRAL",
  "confidence": <number between 0 and 100>,
  "emotion": "<primary emotion like joy, anger, sadness, fear, surprise, disgust, anticipation, trust>",
  "keyPhrases": ["<phrase1>", "<phrase2>", "<phrase3>"],
  "summary": "<one sentence summary of the sentiment analysis>"
}
Do not include any text outside the JSON.`,
        },
        {
          role: "user",
          content: `Analyze this text: "${text}"`,
        },
      ],
      temperature: 0.3,
      max_tokens: 300,
    });

    const responseText = completion.choices[0]?.message?.content || "{}";
    
    // Clean response and parse JSON
    const cleanedResponse = responseText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleanedResponse);

    return res.status(200).json(parsed);
  } catch (error) {
    console.error("Groq API error:", error);
    return res.status(500).json({ error: "Analysis failed. Please try again." });
  }
}
