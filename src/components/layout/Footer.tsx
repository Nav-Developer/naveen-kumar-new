import Link from "next/link";
import { Box, Typography } from "@mui/material";

const footerLinks = [
  { label: "Templates", href: "/templates" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        px: 2,
        textAlign: "center",
        color: "var(--muted)",
        bgcolor: "var(--bg)",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div className="mx-auto mb-3 flex max-w-5xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
        {footerLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-muted transition hover:text-fg hover:underline"
          >
            {item.label}
          </Link>
        ))}
      </div>
      <Typography variant="body2">
        © {new Date().getFullYear()} Naveen Kumar. All rights reserved.
      </Typography>
    </Box>
  );
}
