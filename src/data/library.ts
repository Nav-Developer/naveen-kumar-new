export type LibraryPackageManager = "npm" | "pnpm" | "yarn";

export type LibraryItem = {
  id: string;
  name: string;
  packageName: string;
  tagline: string;
  version: string;
  license: string;
  desc: string;
  installCommands: Record<LibraryPackageManager, string>;
  quickStart: string;
  features: string[];
  highlights: string[];
  tags: string[];
  liveUrl: string;
  npmUrl: string;
  githubUrl: string;
  inUseNote?: string;
};

export type LibrariesData = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: LibraryItem[];
};

export const libraries: LibrariesData = {
  eyebrow: "Library",
  heading: "Open-source packages I've built",
  subtitle:
    "Drop-in React libraries crafted for developer ergonomics, clean theming, and production speed.",
  items: [
    {
      id: "nk-chatbot",
      name: "nk-chatbot",
      packageName: "nk-chatbot",
      tagline: "Drop-in React Chatbot Widget",
      version: "v0.1.1",
      license: "MIT",
      desc: "A drop-in, customizable React chatbot widget for any website. Lightweight, themeable, and zero runtime dependencies — with predefined local replies, a built-in HTTP API adapter, draggable placement, and a headless useChat hook.",
      installCommands: {
        npm: "npm install nk-chatbot",
        pnpm: "pnpm add nk-chatbot",
        yarn: "yarn add nk-chatbot",
      },
      quickStart: `import { ChatbotWidget } from "nk-chatbot";
import "nk-chatbot/style.css";

export function App() {
  return (
    <ChatbotWidget
      title="Help Assistant"
      quickReplies={["Pricing", "Contact"]}
      onSend={async (msg) => getReply(msg)}
    />
  );
}`,
      features: [
        "Floating launcher & animated chat window with quick-reply chips and typing indicator",
        "Corner-pinned or draggable placement (movable) with automatic viewport clamping",
        "Predefined local rules, built-in HTTP API adapter, or custom async onSend handler",
        "Headless useChat hook & composable UI components for custom interfaces",
        "CSS-variable theming (--cc-*) with light/dark support and React 18 & 19 compatibility",
      ],
      highlights: [
        "📦 Zero runtime dependencies",
        "⚛️ React 18 & 19 ready",
        "🎨 CSS-variable theming",
        "🪝 Headless useChat hook",
        "🖱️ Interactive live playground",
      ],
      tags: ["React", "TypeScript", "Widget", "Headless Hook", "CSS Variables"],
      liveUrl: "https://custom-chatbot-mocha.vercel.app",
      npmUrl: "https://www.npmjs.com/package/nk-chatbot",
      githubUrl: "https://github.com/nksoftwaretechie-prog/custom-chatbot",
      inUseNote: "Powering the live chat assistant in the bottom-right corner of this site.",
    },
  ],
};
