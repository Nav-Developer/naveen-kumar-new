import Chatbot from "@/components/chatbot/ChatBot";
import HeroMotion from "@/components/sections/HeroMotion";
import JourneyCrowd from "@/components/ui/journey-crowd";
import AboutPage from "@/components/ui/AboutPage";
import { BlogsSection } from "@/components/ui/BlogsSection";
import ClientsSection from "@/components/ui/ClientSection";
import ExperiencePage from "@/components/ui/ExperiencePage";
import LibraryPage from "@/components/ui/LibraryPage";
import ProductPage from "@/components/ui/ProductPage";
import { ProjectPage } from "@/components/ui/ProjectPage";
import ServicesPage from "@/components/ui/ServicesPage";
import SkillsPage from "@/components/ui/SkillsPage";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildLibraryJsonLd,
  buildProductsJsonLd,
  buildServicesCatalogJsonLd,
  buildTemplatesJsonLd,
} from "@/lib/seo";

// import StoryScroll from "@/components/sections/StoryScroll";

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          buildServicesCatalogJsonLd(),
          ...buildLibraryJsonLd(),
          ...buildProductsJsonLd(),
          ...buildTemplatesJsonLd(),
        ]}
      />

      <HeroMotion />

      <section id="journey">
        <JourneyCrowd />
      </section>

      <section id="about">
        <AboutPage />
      </section>

      <section id="skills">
        <SkillsPage />
      </section>

      <section id="experience">
        <ExperiencePage />
      </section>

      <section id="products">
        <ProductPage />
      </section>

      <section id="library">
        <LibraryPage />
      </section>

      <section id="projects">
        <ProjectPage />
      </section>

      <ClientsSection />

      <section id="services">
        <ServicesPage />
      </section>

      <section id="blogs">
        <BlogsSection showAll={false} />
      </section>

      <Chatbot />
    </>
  );
}
