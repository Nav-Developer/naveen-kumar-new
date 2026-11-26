import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import ThemeRegistry from "@/theme/ThemeRegistry";
// import IntroSplash from "@/components/animations/IntroSplash";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
// import StickyCTA from "@/components/layout/StickyCTA";
import { Analytics } from "@vercel/analytics/next";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naveenkumar.site"),
  title: "Naveen Kumar | Freelance Full Stack Developer in Coimbatore, India",
  description:
    "Freelance full stack developer in Coimbatore. React, NestJS, MongoDB, landing pages, portfolio websites, digital invitations and video editing.",
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* applies the saved theme before paint, so there is no flash */}
        <InitColorSchemeScript attribute="class" defaultMode="dark" />
        <ThemeRegistry>
          {/* <IntroSplash /> */}
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Analytics />
          {/* <StickyCTA /> */}
        </ThemeRegistry>
      </body>
    </html>
  );
}
