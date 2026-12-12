"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useColorScheme } from "@mui/material/styles";
import EnquiryDialog from "./EnquiryDialog";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/data/constant";

type NavLink = {
  label: string;
  href: string;
  /** If set, this link scrolls to <section id="..."> on the home page */
  section?: string;
};

const links: NavLink[] = [
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Products", href: "/#products", section: "products" },
  { label: "Library", href: "/#library", section: "library" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Services", href: "/#services", section: "services" },
  { label: "Blogs", href: "/#blogs", section: "blogs" },

  // { label: "Contact", href: "/contact" },
];

const sectionIds = links.flatMap((l) => (l.section ? [l.section] : []));

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("");
  const { setMode } = useColorScheme();
  const open = menuPath === pathname;

  const setOpen = (next: boolean | ((previous: boolean) => boolean)) => {
    setMenuPath((prev) => {
      const currentlyOpen = prev === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setMode(isDark ? "light" : "dark");
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // back at the hero → nothing highlighted
      if (window.scrollY < 120) setActiveSection("");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section currently crossing the middle of the screen.
  useEffect(() => {
    if (!isHome) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && window.scrollY >= 120) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const isActive = (link: NavLink) =>
    link.section
      ? isHome && activeSection === link.section
      : pathname === link.href;

  // On the home page, section links scroll smoothly instead of navigating.
  const handleClick = (e: React.MouseEvent, link: NavLink) => {
    setOpen(false);
    if (!isHome || !link.section) return; // normal route navigation

    const el = document.getElementById(link.section);
    if (!el) return;

    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${link.section}`);
    setActiveSection(link.section);
  };

  const handleLogo = (e: React.MouseEvent) => {
    setOpen(false);
    if (!isHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
    setActiveSection("");
  };

  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className={`fixed left-1/2 top-3 z-50 -translate-x-1/2 transition-[width] duration-500 ${
        scrolled ? "w-[min(1140px,95vw)]" : "w-[min(1240px,95vw)]"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`flex items-center justify-between gap-3 rounded-full border py-2 pl-2 pr-2 transition-colors ${
          scrolled ? "glass-strong" : "border-transparent"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={handleLogo}
          aria-label="Naveen Kumar home"
          className="flex min-w-0 items-center gap-3"
        >
          <span className="btn-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
            NK
          </span>
          <span className="hidden whitespace-nowrap leading-tight sm:block">
            <span className="block text-sm font-bold text-fg">
              Naveen Kumar
            </span>
            <span className="block text-xs text-muted">
              Full Stack Engineer
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="glass hidden items-center gap-1 rounded-full p-1 text-sm lg:flex">
          {links.map((link) => {
            const active = isActive(link);

            return (
              <li key={link.label} className="relative">
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-surface-2"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}

                <Link
                  href={link.href}
                  onClick={(e) => handleClick(e, link)}
                  aria-current={active ? "page" : undefined}
                  className={`relative block whitespace-nowrap rounded-full px-2.5 py-2 font-medium transition-colors hover:text-fg xl:px-3 ${
                    active ? "text-fg" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Switch between light and dark theme"
            onClick={toggleTheme}
            className="glass flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fg"
          >
            {/* moon in light mode */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4 dark:hidden"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
            {/* sun in dark mode */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="hidden h-4 w-4 dark:block"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setEnquiryOpen(true);
            }}
            className="btn-primary cursor-pointer whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-85"
          >
            Let&apos;s Talk
          </button>

          <EnquiryDialog
            open={enquiryOpen}
            onClose={() => setEnquiryOpen(false)}
            title="Let's Talk"
            subtitle="Tell me about your project. Let's make it happen."
            enquiryLabel="General Enquiry"
            defaultSubject=""
            defaultMessage=""
            whatsappNumber={WHATSAPP_NUMBER}
            email={CONTACT_EMAIL}
            recipientName="Naveen"
          />

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((previous) => !previous)}
            className="glass flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-full lg:hidden"
          >
            <span
              className={`h-0.5 w-4 bg-fg transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-4 bg-fg transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-4 bg-fg transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="glass-strong mt-2 flex flex-col rounded-3xl p-2 lg:hidden"
          >
            {links.map((link) => {
              const active = isActive(link);

              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={(e) => handleClick(e, link)}
                    className={`block rounded-2xl px-4 py-3 font-medium transition-colors hover:bg-surface-2 hover:text-fg ${
                      active ? "bg-surface-2 text-fg" : "text-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export { Nav as Navbar };
export default Nav;
