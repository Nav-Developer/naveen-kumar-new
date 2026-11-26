"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

type TimelineItem = {
  title: string;
  year: string;
  text?: string;
  description?: string;
  summary?: string;
  details?: string;
  longText?: string;
  extra?: string;
};

export default function TimelineList({ items }: { items: TimelineItem[] }) {
  const [expanded, setExpanded] = useState<number | false>(0);

  return (
    <Box sx={{ minWidth: 0 }}>
      {items.map((item, i) => {
        const shortText = item.text || item.description || item.summary || "";
        const longText = item.details || item.longText || item.extra || "";

        return (
          <Accordion
            key={item.title}
            expanded={expanded === i}
            onChange={(_, isOpen) => setExpanded(isOpen ? i : false)}
            sx={{
              mb: 2,
              borderRadius: 3,
              overflow: "hidden",
              bgcolor: "var(--surface)",
              color: "var(--fg)",
              border: "1px solid var(--line)",
              boxShadow: "none",
              "&:before": { display: "none" },
              "&.Mui-expanded": {
                border: "1px solid var(--line)",
                boxShadow: "var(--card-shadow)",
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "var(--fg)" }} />}
              sx={{ px: 3, py: 1 }}
            >
              <Box sx={{ width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Typography sx={{ fontWeight: 700, color: "var(--fg)" }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ color: "var(--muted)", fontSize: 14 }}>
                    {item.year}
                  </Typography>
                </Box>

                <Typography sx={{ mt: 1, color: "var(--fg)", fontSize: 15 }}>
                  {shortText}
                </Typography>
              </Box>
            </AccordionSummary>

            {longText && (
              <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                <Typography sx={{ color: "var(--muted)", fontSize: 15 }}>
                  {longText}
                </Typography>
              </AccordionDetails>
            )}
          </Accordion>
        );
      })}
    </Box>
  );
}
