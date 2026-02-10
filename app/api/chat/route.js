import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    console.log("Gemini Key Loaded:", process.env.GEMINI_API_KEY);

    const { message } = await req.json();
    console.log("User message:", message);

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const result = await model.generateContent(message);
    const reply = result.response.text();
    console.log("reply from gemini:",reply);

    return Response.json({ reply });

  } catch (error) {
    console.error("🔥 FULL GEMINI ERROR:", error);
    return Response.json(
      { reply: "Server error — check terminal logs." },
      { status: 500 }
    );
  }
}
