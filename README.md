# KolaForge 🔨

> AI-powered freelance toolkit — built for the [Kolaborate Build Challenge 2026](https://kolaborate.io)

KolaForge combines four intelligent tools to help freelancers win more work, scope projects accurately, close skill gaps, and forecast their earnings — all in one platform.

## Tools

| Tool | Description |
|------|-------------|
| ✍️ **Proposal Writer** | Paste a job description, get a tailored professional proposal |
| 🔍 **Brief Analyzer** | Turn a rough client idea into tasks, timeline & budget estimate |
| 📊 **Skill-Gap Identifier** | Compare your profile against a job posting, see what's missing |
| 💰 **Earnings Forecaster** | Realistic income projections based on your skills & market |

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **AI**: OpenAI GPT-4o-mini

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/Immy-delish/kolaforge.git
cd kolaforge
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```
OPENAI_API_KEY=your_openai_api_key_here
```

Get your API key at [platform.openai.com/api-keys](https://platform.openai.com/api-keys).

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── page.tsx                    # Landing page
├── layout.tsx                  # Root layout + nav
├── proposal-writer/page.tsx    # Proposal Writer tool
├── brief-analyzer/page.tsx     # Brief Analyzer tool
├── skill-gap/page.tsx          # Skill-Gap Identifier tool
├── earnings-forecast/page.tsx  # Earnings Forecaster tool
└── api/
    ├── proposal-writer/route.ts
    ├── brief-analyzer/route.ts
    ├── skill-gap/route.ts
    └── earnings-forecast/route.ts
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT
