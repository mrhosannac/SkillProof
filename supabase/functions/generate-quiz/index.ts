import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { skills, specialty, level } = await req.json();

    if (!skills?.length || !specialty || !level) {
      return new Response(JSON.stringify({ error: "Missing skills, specialty, or level" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let questionCount: number;
    let difficultyPrompt: string;

    switch (level) {
      case "Beginner":
        questionCount = 10;
        difficultyPrompt = `BEGINNER level: Test foundational definitions and basic concepts only. Use simple, clear language. Questions should ask "What is...", "Which of the following...", "What does X mean...". Options should be clearly distinct from each other.`;
        break;
      case "Intermediate":
        questionCount = 15;
        difficultyPrompt = `INTERMEDIATE level: Test applied knowledge and real-world scenarios. Include scenario-based questions like "A colleague asks you to..." or "You encounter a situation where...". Questions should test practical understanding, not just definitions.`;
        break;
      case "Expert / Senior":
        questionCount = 25;
        difficultyPrompt = `EXPERT/SENIOR level: Test advanced, complex, and strategic knowledge. Include multi-step reasoning questions, best practices, edge cases, and decision-making scenarios. Questions should challenge deep expertise like "Given a complex scenario with multiple constraints, what is the optimal approach and why?"`;
        break;
      default:
        questionCount = 10;
        difficultyPrompt = `BEGINNER level: Test foundational definitions and basic concepts.`;
    }

    const prompt = `You are a professional skills assessment quiz generator. Generate exactly ${questionCount} multiple-choice questions.

CRITICAL RULES:
1. Questions MUST be about these specific skills ONLY: ${skills.join(", ")}
2. The user's specialty is: ${specialty}
3. ${difficultyPrompt}
4. Distribute questions evenly across all skills. Tag each question with which skill it tests.
5. Every question must have exactly 4 options. Only ONE is correct. Wrong options must be plausible — never obviously wrong or joke answers.
6. Use real-world professional language appropriate to the field. If the skills are healthcare-related, use clinical/patient/diagnostic language. If law-related, use legal terminology. If business-related, use business terminology. If education-related, use pedagogy terminology. Match the domain.
7. Never repeat questions. Each must be unique.
8. Never default to tech/programming questions for non-tech skills.

Return ONLY a valid JSON array with this exact structure (no markdown, no explanation):
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "skill": "skill name"
  }
]`;

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": LOVABLE_API_KEY,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: "google/gemini-3.8-flash",
        messages: [
          { role: "system", content: "You are a professional quiz generator. Return ONLY valid JSON arrays. No markdown, no code fences, no explanations." },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 8000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API error:", errorText);
      throw new Error(`AI API returned ${response.status}`);
    }

    const data = await response.json();
    let content = data.choices?.[0]?.message?.content || "";

    // Clean markdown fences if present
    content = content.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();

    const questions = JSON.parse(content);

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("Invalid questions format");
    }

    // Validate structure
    const validated = questions.filter(
      (q: any) =>
        q.question &&
        Array.isArray(q.options) &&
        q.options.length === 4 &&
        typeof q.correctIndex === "number" &&
        q.correctIndex >= 0 &&
        q.correctIndex <= 3
    );

    return new Response(JSON.stringify({ questions: validated }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error generating quiz:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate quiz. Please try again." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
