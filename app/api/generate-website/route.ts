import { type NextRequest, NextResponse } from "next/server"
import { openai } from "@ai-sdk/openai"
import { generateObject } from "ai"
import { z } from "zod"

const websiteSchema = z.object({
  components: z.array(
    z.object({
      type: z.string(),
      content: z.string(),
      styles: z.string(),
      position: z.object({
        x: z.number(),
        y: z.number(),
        width: z.number(),
        height: z.number(),
      }),
    }),
  ),
  layout: z.object({
    type: z.enum(["landing", "dashboard", "portfolio", "blog", "ecommerce"]),
    sections: z.array(z.string()),
    colorScheme: z.object({
      primary: z.string(),
      secondary: z.string(),
      background: z.string(),
      text: z.string(),
    }),
  }),
  code: z.object({
    html: z.string(),
    css: z.string(),
    react: z.string(),
  }),
})

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer()
    const base64 = Buffer.from(bytes).toString("base64")
    const mimeType = file.type
    const dataUrl = `data:${mimeType};base64,${base64}`

    // Analyze the image and generate website structure
    const result = await generateObject({
      model: openai("gpt-4o"),
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Analyze this design image and generate a complete website structure. 
              
              Please identify:
              1. All UI components (headers, buttons, cards, forms, etc.)
              2. Layout structure and sections
              3. Color scheme and typography
              4. Content hierarchy and positioning
              
              Generate production-ready React code with Tailwind CSS that recreates this design exactly. 
              Make it responsive and modern. Include all necessary components and styling.
              
              The code should be clean, well-structured, and ready to deploy.`,
            },
            {
              type: "image",
              image: dataUrl,
            },
          ],
        },
      ],
      schema: websiteSchema,
      temperature: 0.3,
    })

    return NextResponse.json({
      success: true,
      data: result.object,
    })
  } catch (error) {
    console.error("Error generating website:", error)
    return NextResponse.json({ error: "Failed to generate website. Please try again." }, { status: 500 })
  }
}
