import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { code } = await req.json();

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
    "HTTP-Referer": "http://localhost:3000", // Required by OpenRouter
    "X-Title": "Code-Doc AI", // Optional but professional
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
   "model": "openrouter/auto", // Stable Free Model
    "messages": [
      {
        "role": "system",
        "content": "Analyze code and return ONLY JSON with keys: explanation, complexity, bugs."
      },
      {
        "role": "user",
        "content": code
      }
    ],
    "response_format": { "type": "json_object" } 
  })
});

    const data = await response.json();

    if (!data.choices || data.error) {
      console.error("Model Error:", data);
      return NextResponse.json({ 
        explanation: "Model Error", 
        complexity: "N/A", 
        bugs: [data.error?.message || "Model unavailable"] 
      }, { status: 500 });
    }

    let aiContent = data.choices[0].message.content;
    
    // Cleaning GLM's output in case it adds markdown backticks
    const cleanedJson = aiContent.replace(/```json|```/g, "").trim();
    
    return NextResponse.json(JSON.parse(cleanedJson));

  } catch (error) {
    console.error("OpenRouter Error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}