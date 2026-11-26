"use client";

import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import MotionBackground from "@/components/ui/MotionBackground";
import SectionHeading from "./SectionHeader";

import { skills } from "@/data/skills";

const MotionBox = motion.create(Box);

export default function SkillsPage() {
  return (
    <MotionBackground className="min-h-screen">
      <Container maxWidth="lg" sx={{ py: { xs: 12, md: 14 } }}>
        <SectionHeading
          eyebrow={skills.eyebrow}
          heading={skills.heading}
          subheading={skills.subheading}
        />

        {/* Categories */}
        <Box sx={{ maxWidth: 1000, mx: "auto", display: "grid", gap: 2.5 }}>
          {skills.categories.map((cat) => (
            <MotionBox
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "220px 1fr" },
                alignItems: "center",
                gap: 2.5,
                p: { xs: 2.5, md: 3.5 },
                borderRadius: 4,
                border: "1px solid var(--line)",
                bgcolor: "var(--surface)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              {/* Label */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: "var(--fg)",
                    boxShadow: "0 0 10px var(--fg)",
                  }}
                />
                <Typography
                  component="h3"
                  variant="caption"
                  sx={{
                    letterSpacing: 3,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    color: "var(--fg)",
                  }}
                >
                  {cat.label}
                </Typography>
              </Box>

              {/* Pills */}
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.25 }}>
                {cat.skills.map((name) => (
                  <Box
                    key={name}
                    sx={{
                      px: 2,
                      py: 1,
                      borderRadius: 2.5,
                      fontSize: 14,
                      fontWeight: 500,
                      cursor: "default",
                      color: "var(--fg)",
                      border: "1px solid var(--line)",
                      bgcolor: "var(--surface-2)",
                      transition:
                        "transform .2s, border-color .2s, box-shadow .2s",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        borderColor: "var(--fg)",
                        boxShadow: "var(--btn-glow)",
                      },
                    }}
                  >
                    {name}
                  </Box>
                ))}
              </Box>
            </MotionBox>
          ))}
        </Box>
      </Container>
    </MotionBackground>
  );
}
