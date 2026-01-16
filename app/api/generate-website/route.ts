import { type NextRequest, NextResponse } from "next/server"
import { generateText, generateObject } from "ai"
import { google } from "@ai-sdk/google"
import { z } from "zod"

// Schema for image analysis output
const imageAnalysisSchema = z.object({
  elements: z.array(
    z.object({
      type: z.enum([
        "header",
        "navigation",
        "hero",
        "button",
        "card",
        "image",
        "text",
        "form",
        "input",
        "footer",
        "section",
        "list",
        "grid",
        "sidebar",
        "modal",
        "badge",
        "icon",
        "divider",
        "other",
      ]),
      description: z.string(),
      content: z.string().optional(),
      position: z.object({
        top: z.string(),
        left: z.string(),
        width: z.string(),
        height: z.string(),
      }),
      styles: z.object({
        backgroundColor: z.string().optional(),
        textColor: z.string().optional(),
        fontSize: z.string().optional(),
        fontWeight: z.string().optional(),
        borderRadius: z.string().optional(),
        padding: z.string().optional(),
        margin: z.string().optional(),
        border: z.string().optional(),
        shadow: z.string().optional(),
      }),
      children: z.array(z.string()).optional(),
    }),
  ),
  layout: z.object({
    type: z.enum(["landing", "dashboard", "portfolio", "blog", "ecommerce", "saas", "corporate", "personal"]),
    structure: z.enum(["single-column", "two-column", "three-column", "grid", "masonry", "full-width"]),
    sections: z.array(z.string()),
  }),
  colorScheme: z.object({
    primary: z.string(),
    secondary: z.string(),
    accent: z.string(),
    background: z.string(),
    text: z.string(),
    muted: z.string(),
  }),
  typography: z.object({
    headingFont: z.string(),
    bodyFont: z.string(),
    baseFontSize: z.string(),
  }),
})

// Schema for final website output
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
    const mimeType = file.type || "image/png"
    const dataUrl = `data:${mimeType};base64,${base64}`

    // ============================================
    // STEP 1: Analyze the image and extract UI elements
    // ============================================
    const analysisResult = await generateObject({
      model: google("gemini-2.0-flash-001"),
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `You are an expert UI/UX analyst. Analyze this design image with extreme precision and extract ALL UI elements.

Your task is to identify:
1. EVERY UI component visible (headers, buttons, cards, forms, images, text blocks, navigation, footers, etc.)
2. The exact positioning of each element (use percentages for responsive design)
3. All visual styles (colors as hex codes, font sizes, spacing, borders, shadows, border-radius)
4. The overall layout structure and hierarchy
5. The color scheme being used
6. Typography choices

Be extremely thorough. Do not miss any element. For text content, extract the actual text if visible.
For colors, provide exact hex codes that match the design.
For positioning, estimate percentages relative to the viewport.

This analysis will be used to generate pixel-perfect code, so accuracy is critical.`,
            },
            {
              type: "image",
              image: dataUrl,
            },
          ],
        },
      ],
      schema: imageAnalysisSchema,
      temperature: 0.2,
    })

    const analysis = analysisResult.object

    // ============================================
    // STEP 2: Generate pixel-perfect React code from the analysis
    // ============================================
    const codeGenerationResult = await generateText({
      model: google("gemini-2.0-flash-001"),
      messages: [
        {
          role: "user",
          content: `You are an expert React and Tailwind CSS developer. Based on the following UI analysis, generate pixel-perfect React code.

UI ANALYSIS:
${JSON.stringify(analysis, null, 2)}

REQUIREMENTS:
1. Generate a complete React functional component using TypeScript
2. Use Tailwind CSS for ALL styling - no inline styles or CSS modules
3. Make the layout FULLY RESPONSIVE (mobile-first approach)
4. Use semantic HTML elements (header, main, section, nav, footer, etc.)
5. Include proper accessibility attributes (aria-labels, alt text, roles)
6. Use the EXACT colors from the analysis (convert to Tailwind classes or use arbitrary values)
7. Match the EXACT spacing, sizing, and positioning from the analysis
8. Include hover states and transitions where appropriate
9. Use modern React patterns (hooks if needed)
10. Component should be self-contained and ready to use

COLOR MAPPING:
- Primary: ${analysis.colorScheme.primary}
- Secondary: ${analysis.colorScheme.secondary}
- Accent: ${analysis.colorScheme.accent}
- Background: ${analysis.colorScheme.background}
- Text: ${analysis.colorScheme.text}

STRUCTURE YOUR CODE AS:
\`\`\`tsx
export default function GeneratedPage() {
  return (
    // Your pixel-perfect implementation here
  )
}
\`\`\`

Generate ONLY the React component code. No explanations. The code must compile without errors.`,
        },
      ],
      temperature: 0.3,
    })

    // Extract the React code from the response
    let reactCode = codeGenerationResult.text
    const codeMatch = reactCode.match(/```(?:tsx?|jsx?|react)?\s*([\s\S]*?)```/)
    if (codeMatch) {
      reactCode = codeMatch[1].trim()
    }

    // ============================================
    // STEP 3: Generate HTML/CSS and optimize the final output
    // ============================================
    const optimizationResult = await generateText({
      model: google("gemini-2.0-flash-001"),
      messages: [
        {
          role: "user",
          content: `Based on this React component, generate the equivalent HTML and CSS code.

REACT COMPONENT:
${reactCode}

Generate:
1. Clean, semantic HTML that represents the same structure
2. CSS that achieves the same visual result (you can use Tailwind-like utility classes or custom CSS)

Format your response EXACTLY as:
---HTML---
(your html code here)
---CSS---
(your css code here)
---END---

Generate only the code, no explanations.`,
        },
      ],
      temperature: 0.2,
    })

    // Parse HTML and CSS from the response
    const optimizationText = optimizationResult.text
    let htmlCode = ""
    let cssCode = ""

    const htmlMatch = optimizationText.match(/---HTML---\s*([\s\S]*?)---CSS---/)
    const cssMatch = optimizationText.match(/---CSS---\s*([\s\S]*?)---END---/)

    if (htmlMatch) {
      htmlCode = htmlMatch[1].trim()
    }
    if (cssMatch) {
      cssCode = cssMatch[1].trim()
    }

    // Fallback if parsing fails
    if (!htmlCode) {
      htmlCode = `<div class="min-h-screen bg-[${analysis.colorScheme.background}]">
  <main class="container mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold text-[${analysis.colorScheme.text}]">Generated Website</h1>
    <p class="mt-4 text-[${analysis.colorScheme.text}]">Your design has been converted to code.</p>
  </main>
</div>`
    }

    if (!cssCode) {
      cssCode = `/* Generated styles */
:root {
  --color-primary: ${analysis.colorScheme.primary};
  --color-secondary: ${analysis.colorScheme.secondary};
  --color-accent: ${analysis.colorScheme.accent};
  --color-background: ${analysis.colorScheme.background};
  --color-text: ${analysis.colorScheme.text};
}

body {
  font-family: ${analysis.typography.bodyFont}, system-ui, sans-serif;
  background-color: var(--color-background);
  color: var(--color-text);
}`
    }

    // Build the response object
    const components = analysis.elements.map((element, index) => ({
      type: element.type,
      content: element.content || element.description,
      styles: JSON.stringify(element.styles),
      position: {
        x: Number.parseInt(element.position.left) || index * 10,
        y: Number.parseInt(element.position.top) || index * 10,
        width: Number.parseInt(element.position.width) || 100,
        height: Number.parseInt(element.position.height) || 50,
      },
    }))

    const layoutType = analysis.layout.type as "landing" | "dashboard" | "portfolio" | "blog" | "ecommerce"

    return NextResponse.json({
      success: true,
      data: {
        components,
        layout: {
          type: layoutType,
          sections: analysis.layout.sections,
          colorScheme: {
            primary: analysis.colorScheme.primary,
            secondary: analysis.colorScheme.secondary,
            background: analysis.colorScheme.background,
            text: analysis.colorScheme.text,
          },
        },
        code: {
          html: htmlCode,
          css: cssCode,
          react: reactCode,
        },
      },
    })
  } catch (error) {
    console.error("Error generating website:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
    return NextResponse.json(
      {
        error: "Failed to generate website. Please try again.",
        details: errorMessage,
      },
      { status: 500 },
    )
  }
}
