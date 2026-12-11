export type TechItem = { key: string; title: string; href?: string; categories: string[] };
const link = (key: string, title: string, category: string): TechItem => ({ key, title, categories: [category] });
export const TECH_STACK: TechItem[] = [
  link("typescript", "TypeScript", "Languages"), link("javascript", "JavaScript", "Languages"), link("python", "Python", "Languages"),
  link("react", "React", "Frontend"), link("nextjs", "Next.js", "Frontend"), link("tailwindcss", "Tailwind CSS", "Frontend"), link("shadcn", "shadcn/ui", "Frontend"),
  link("nodejs", "Node.js", "Backend"), link("express", "Express.js", "Backend"), link("fastapi", "FastAPI", "Backend"),
  link("postgresql", "PostgreSQL", "Databases & ORMs"), link("mongodb", "MongoDB", "Databases & ORMs"), link("redis", "Redis", "Databases & ORMs"), link("supabase", "Supabase", "Databases & ORMs"), link("neon", "Neon", "Databases & ORMs"), link("prisma", "Prisma", "Databases & ORMs"), link("drizzle", "Drizzle ORM", "Databases & ORMs"), link("firebase", "Firebase", "Databases & ORMs"),
  link("docker", "Docker", "Cloud & DevOps"), link("docker", "Docker Compose", "Cloud & DevOps"), link("vercel", "Vercel", "Cloud & DevOps"), link("gcp", "GCP", "Cloud & DevOps"), link("pubsub", "Pub/Sub", "Cloud & DevOps"), link("turborepo", "Turborepo", "Cloud & DevOps"),
  link("websocket", "WebSockets", "Real-time & Integrations"), link("mapbox", "Mapbox", "Real-time & Integrations"), link("razorpay", "Razorpay", "Real-time & Integrations"), link("clerk", "Clerk", "Real-time & Integrations"), link("zerodha", "Zerodha API", "Real-time & Integrations"),
  link("gemini", "Gemini", "AI"), link("openai", "OpenAI", "AI"), link("ollama", "Ollama", "AI"), link("llm", "LLM integration", "AI"), link("rag", "RAG", "AI"), link("stockfish", "Stockfish", "AI"), link("bolna", "Bolna", "AI"), link("sarvam", "Sarvam", "AI"),
  link("git", "Git", "Tools"), link("figma", "Figma", "Tools"), link("postman", "Postman", "Tools"), link("mcp", "MCP servers", "Tools"), link("codex", "Codex", "Tools"), link("claude", "Claude Code", "Tools"),
];
