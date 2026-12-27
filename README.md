# Layoutrix

Upload a design and get website code back, with a live preview and a ZIP download.

**Live:** [v0-custom-website-generator-eight.vercel.app](https://v0-custom-website-generator-eight.vercel.app)

## Features

- Generate a website or a single component from a design
- Customise colours and sections
- Code optimisation route
- Export as a ZIP file

## Built with

Next.js 15, React 19, TypeScript, Tailwind CSS, AI SDK with Google Gemini and OpenAI

## Getting started

```bash
git clone https://github.com/kunal-shetty/website-generator.git
cd website-generator
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

| Path | Contents |
| --- | --- |
| `app/upload` | Design upload |
| `app/customize` | Component customisation |
| `app/preview` | Generated site preview |
| `app/api` | Generation and optimisation routes |

## API keys

The AI SDK reads provider keys from the environment. Add these to `.env.local`:

```env
GOOGLE_GENERATIVE_AI_API_KEY=
OPENAI_API_KEY=
```
