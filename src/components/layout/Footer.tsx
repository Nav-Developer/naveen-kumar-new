import { Box, Typography } from "@mui/material";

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
      <Typography variant="body2">
        © {new Date().getFullYear()} Naveen Kumar. All rights reserved.
      </Typography>
    </Box>
  );
}
