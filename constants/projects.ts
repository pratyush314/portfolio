export type Project = {
  name: string;
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  solution: string;
  poster: string;
  live?: string;
  repo?: string;
  video?: {
    src: string;
    button: string;
    description: string;
    captions?: string;
  };
};

export const projects: Project[] = [
  {
    name: "Local AI",
    summary:
      "A coding assistant that runs locally and remembers project decisions.",
    role: "Personal project · In development",
    stack: ["Next.js", "NestJS", "SQLite", "llama.cpp"],
    problem:
      "I wanted to ask questions about a codebase without having to paste the same files into every conversation. My assistant runs Qwen3 8B locally through llama.cpp and gives each project its own workspace.",
    solution:
      "I index files with SQLite full-text search and retrieve relevant code alongside saved decisions and constraints. A token budget limits how much history, memory and source code goes into each prompt.",
    poster: "/orbit.svg",
    repo: "https://github.com/pratyush314/local-ai",
    video: {
      src: "/local-ai.mp4",
      button: "Play walkthrough",
      description: "Illustrated architecture",
    },
  },
  {
    name: "careAI",
    summary:
      "Clinical transcription and structured records for doctors in India and the UAE.",
    role: "Asynx Devs · Client work",
    stack: ["Angular", "NestJS", "FastAPI", "PostHog"],
    problem:
      "On a live medical records platform serving over 1,000 patients, I worked on turning consultations into structured clinical data. Some transcripts came back in English even when the conversation was in Hindi or Tamil.",
    solution:
      "I revised the instructions to preserve the spoken language and aligned the extraction prompts with the expected form schemas. I also added logging to the AI services and fixed issues with report printing and dynamic forms.",
    poster: "/pulse.svg",
  },
  {
    name: "TradingTantra",
    summary: "Live market charts and an option chain for simulated trading.",
    role: "Its Unicorn Tech · Internship",
    stack: ["React", "Node.js", "MongoDB", "WebSockets"],
    problem:
      "I built a trading platform that handled over 1,000 simulated trades per day. Traders could follow live candlestick charts and see option prices change without refreshing the page.",
    solution:
      "I streamed option-chain updates over WebSockets and optimized MongoDB aggregation pipelines and indexes for high-volume market data.",
    live: "https://tradingtantra.in",
    poster: "/market.svg",
  },
];
