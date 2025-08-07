import { NextResponse } from "next/server";

export async function POST(request: any) {
  const { detail, prompt } = await request.json();

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${process.env.NEXT_PUBLIC_GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `
You are an assistant helping to update a JSON theme configuration based on natural language instructions.

Only return the modified JSON. Ensure the returned result is valid JSON.

When a color is changed (e.g., 'primary'), automatically adjust other related color fields (like 'secondary', 'background', 'surface', etc.) to harmonize visually with the new primary color.

However:
- Do not change unrelated parts of the JSON.
- If a field is not directly related to the prompt, keep it unchanged.
- Return only the updated JSON (no comments or explanations).

Here is the current theme JSON:
${JSON.stringify(detail, null, 2)}

Instruction:
${prompt}
`.trim(),
                },
              ],
            },
          ],
        }),
      }
    );

    if (!geminiRes.ok) {
      throw new Error(`Gemini API error: ${geminiRes.statusText}`);
    }

    const data = await geminiRes.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return NextResponse.json(
        { error: "No content returned from Gemini" },
        { status: 500 }
      );
    }
    return NextResponse.json({ data: text }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to process request" },
      { status: 500 }
    );
  }
}
