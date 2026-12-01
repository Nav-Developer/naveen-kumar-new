import assets from "@/assets";

export const blogs = {
  eyebrow: "BLOG",
  heading: "Latest from my Medium",
  subheading:
    "Notes on web development, building products and things I learn along the way.",
  mediumProfile: "https://medium.com/@naveendeveloper07",
  items: [
    {
      id: "blog-1",
      title:
        "Gmail → AI Agent → Telegram/Whatsapp : My First n8n Automation, Step by Step",
      description:
        "Building my first n8n automation by connecting Gmail with an AI Agent to process emails and send smart notifications through Telegram or WhatsApp. A beginner-friendly, step-by-step guide to creating an AI-powered workflow with minimal coding.",
      url: "https://medium.com/@naveendeveloper07/gmail-ai-agent-telegram-whatsapp-my-first-n8n-automation-step-by-step-ada23f119fe5",
      date: "2026-11-06",
      readTime: "11 min read",
      tags: ["n8n", "gmail n8n automation", "workflow automation"],
      image: assets.images.blog1,
    },
    {
      id: "blog-2",
      title:
        "I Built a React Chatbot Widget and Published It to npm: Here’s Everything I Learned",
      description:
        "From a half-built idea to npm install nk-chatbot, explained for beginners — covering architecture, component API design, CSS-variable theming, local-first vs api-first modes, testing locally, and publishing to npm.",
      url: "https://medium.com/@naveendeveloper07/i-built-a-react-chatbot-widget-and-published-it-to-npm-heres-everything-i-learned-0866b61f56cf",
      date: "2026-12-01",
      readTime: "13 min read",
      tags: ["React", "npm", "nk-chatbot", "TypeScript"],
      image: assets.images.blog2,
    },
  ],
};
