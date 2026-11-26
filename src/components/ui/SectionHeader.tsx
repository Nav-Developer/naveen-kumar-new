import { Box, Chip, Typography } from "@mui/material";

type Props = {
  eyebrow: string;
  heading: string;
  subheading?: string;
};

/** Shared title block, so every section looks the same. */
export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
}: Props) {
  return (
    <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
      <Chip
        label={eyebrow.toUpperCase()}
        variant="outlined"
        sx={{
          mb: 3,
          letterSpacing: 3,
          fontSize: 12,
          fontWeight: 600,
          color: "var(--muted)",
          bgcolor: "var(--surface)",
          borderColor: "var(--line)",
        }}
      />
      <Typography
        variant="h2"
        sx={{
          fontWeight: 800,
          fontSize: { xs: "2.25rem", md: "3.25rem" },
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          color: "var(--fg)",
        }}
      >
        {heading}
      </Typography>
      {subheading && (
        <Typography
          sx={{
            mt: 2,
            mx: "auto",
            maxWidth: 640,
            fontSize: { xs: 16, md: 18 },
            color: "var(--muted)",
          }}
        >
          {subheading}
        </Typography>
      )}
    </Box>
  );
}
