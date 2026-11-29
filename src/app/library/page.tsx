import type { Metadata } from "next";
import LibraryPage from "@/components/ui/LibraryPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildLibraryJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Libraries & Open Source — nk-chatbot",
  description:
    "Explore open-source React packages by Naveen Kumar, including nk-chatbot — a lightweight, themeable, zero-dependency React chatbot widget library.",
  path: "/library",
  keywords: [
    "nk-chatbot",
    "React chatbot widget",
    "npm React library",
    "open source React widget",
    "useChat hook",
  ],
});

export default function Page() {
  return (
    <section>
      <JsonLd
        data={[
          ...buildLibraryJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Library", path: "/library" },
          ]),
        ]}
      />
      <LibraryPage />
    </section>
  );
}
