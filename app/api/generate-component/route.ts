import { type NextRequest, NextResponse } from "next/server"
import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { componentType, description, imageData } = await request.json()

    const prompt = `Generate a React component for a ${componentType} based on this description: ${description}

Requirements:
- Use TypeScript and modern React patterns
- Style with Tailwind CSS
- Make it responsive and accessible
- Include proper props interface
- Add hover states and animations where appropriate
- Follow best practices for performance

${imageData ? "Base the design on the provided image data." : ""}

Return only the complete React component code, ready to use.`

    const result = await generateText({
      model: openai("gpt-4o"),
      messages: [
        {
          role: "user",
          content: imageData
            ? [
                { type: "text", text: prompt },
                { type: "image", image: imageData },
              ]
            : prompt,
        },
      ],
      temperature: 0.2,
    })

    return NextResponse.json({
      success: true,
      code: result.text,
    })
  } catch (error) {
    console.error("Error generating component:", error)
    return NextResponse.json({ error: "Failed to generate component" }, { status: 500 })
  }
}
