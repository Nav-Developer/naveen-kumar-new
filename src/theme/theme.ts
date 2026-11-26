import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  // MUI puts class="light" / class="dark" on <html>, Tailwind reads the same class
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#fafaf9", // page base
          light: "#ffffff",
          dark: "#f1f1ef",
          contrastText: "#121213",
        },
        secondary: {
          main: "#121213", // accent
          light: "#55555c",
          dark: "#000000",
          contrastText: "#ffffff",
        },
        background: { default: "#fafaf9", paper: "#ffffff" },
        text: { primary: "#121213", secondary: "#55555c" },
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#08080a",
          light: "#19191d",
          dark: "#000000",
          contrastText: "#f5f5f4",
        },
        secondary: {
          main: "#f5f5f4",
          light: "#ffffff",
          dark: "#a1a1a8",
          contrastText: "#08080a",
        },
        background: { default: "#08080a", paper: "#111114" },
        text: { primary: "#f5f5f4", secondary: "#a1a1a8" },
      },
    },
  },
  typography: { fontFamily: "var(--font-jakarta), sans-serif" },
});

export default theme;
