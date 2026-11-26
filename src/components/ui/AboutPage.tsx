import { Box, Container, Typography } from "@mui/material";
import MotionBackground from "@/components/ui/MotionBackground";
import SectionHeading from "./SectionHeader";

import { about } from "@/data/about";
import TimelineList from "./TimeLine";
import Image from "next/image";
import assets from "@/assets";

export default function AboutPage() {
  return (
    <MotionBackground className="min-h-screen">
      <Container maxWidth="lg" sx={{ py: { xs: 12, md: 14 } }}>
        <SectionHeading eyebrow={about.eyebrow} heading={about.heading} />

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
            gap: 5,
            alignItems: "start",
          }}
        >
          {/* Left: photo + stats */}
          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 6,
                border: "1px solid var(--line)",
                bgcolor: "var(--surface)",
                boxShadow: "var(--card-shadow)",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  borderRadius: 4.5,
                  overflow: "hidden",
                  aspectRatio: "4 / 5",
                  "& img": {
                    filter: "grayscale(1)",
                    transition: "filter .5s",
                  },
                  "&:hover img": { filter: "grayscale(0)" },
                }}
              >
                <Image
                  src={assets.images.me}
                  alt="Naveen Kumar"
                  fill
                  sizes="(min-width:900px) 40vw, 100vw"
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
                <Typography
                  variant="h6"
                  sx={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    p: 3,
                    pt: 8,
                    fontWeight: 600,
                    // stays white in both themes because it sits on the photo
                    color: "#fff",
                    background:
                      "linear-gradient(transparent, rgba(0,0,0,0.85))",
                  }}
                >
                  {about.imageCaption}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                mt: 3,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 2,
              }}
            >
              {about.stats.map((s, i) => (
                <Box
                  key={s.label}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    border: "1px solid var(--line)",
                    bgcolor: "var(--surface)",
                    gridColumn:
                      i === about.stats.length - 1 && about.stats.length % 2
                        ? "1 / -1"
                        : "auto",
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 800, color: "var(--fg)" }}
                  >
                    {s.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "var(--muted)" }}>
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <TimelineList items={about.timeline} />
        </Box>
      </Container>
    </MotionBackground>
  );
}
