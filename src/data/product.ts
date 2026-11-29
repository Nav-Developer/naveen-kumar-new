const NAVIRA_URL = "https://www.navirainvites.com";

// Set to true only after Razorpay shows www.navirainvites.com as Approved.
const RAZORPAY_APPROVED: boolean = false;

export type ProductItem = {
  id: string;
  name: string;
  tagline: string;
  desc: string;
  price: string;
  del?: string;
  priceNote: string;
  features: string[];
  security: string[];
  url: string;
  whatsapp: string;
};

export type ProductsData = {
  eyebrow: string;
  heading: string;
  subtitle: string;
  items: ProductItem[];
};

export const products: ProductsData = {
  eyebrow: "Products",
  heading: "Built by me, ready for you",
  subtitle: "Create and share your own digital invitation in minutes.",
  items: [
    {
      id: "navira-invites",
      name: "Navira Invites",
      tagline: "Digital Wedding Studio",
      desc: "Design your own royal wedding invitation. Pick a theme, add your details, pay and share your personal link.",
      price: "₹199",
      del: "₹499",
      priceNote: "per invitation",
      features: [
        "Temple Royal and other luxury themes",
        "Couple names, dates and wedding photos",
        "Google Maps directions",
        "WhatsApp RSVP",
        "Personal support for custom edits",
      ],
      security: [
        "🔒 HTTPS secured with SSL/TLS (via Vercel)",
        "💳 Online payments through Razorpay Checkout",
        "✅ Server-side payment signature verification",
        ...(RAZORPAY_APPROVED
          ? ["✅ Website approved for live payments on Razorpay"]
          : []),
      ],
      url: NAVIRA_URL,
      whatsapp:
        "https://wa.me/919342973773?text=" +
        encodeURIComponent("Hi Naveen, I want a Navira invitation."),
    },
  ],
};
