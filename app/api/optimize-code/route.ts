import { type NextRequest, NextResponse } from "next/server"
import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { code, optimizationType } = await request.json()

    const prompts = {
      performance:
        "Optimize this React code for performance. Add lazy loading, memoization, and other performance best practices.",
      accessibility:
        "Improve the accessibility of this React code. Add proper ARIA labels, keyboard navigation, and screen reader support.",
      responsive:
        "Make this React code fully responsive across all device sizes. Ensure it looks great on mobile, tablet, and desktop.",
      seo: "Optimize this React code for SEO. Add proper meta tags, structured data, and semantic HTML.",
      cleanup:
        "Clean up and refactor this React code. Remove redundancy, improve readability, and follow best practices.",
    }

    const prompt = `${prompts[optimizationType as keyof typeof prompts]}

Original code:
\`\`\`tsx
${code}
\`\`\`

Return the optimized code with explanatory comments for the improvements made.`

    const result = await generateText({
      model: openai("gpt-4o"),
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
    })

    return NextResponse.json({
      success: true,
      optimizedCode: result.text,
    })
  } catch (error) {
    console.error("Error optimizing code:", error)
    return NextResponse.json({ error: "Failed to optimize code" }, { status: 500 })
  }
}
