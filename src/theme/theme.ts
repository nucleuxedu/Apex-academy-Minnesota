import { createTheme } from "@mui/material/styles";
import { Cinzel, Source_Sans_3 } from "next/font/google";

export const sourceSans = Source_Sans_3({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const cinzel = Cinzel({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const black = "#000000";
const ink = "#07111f";
const navy = "#163160";
const cyan = "#00b8f8";
const ice = "#e8f4fc";
const muted = "#4a6280";
const frost = "#f3f7fb";
const paper = "#ffffff";
const bone = "#c9d7e8";
const wordmark = "#2b3f7a";

const theme = createTheme({
  palette: {
    primary: { main: navy, contrastText: ice },
    secondary: { main: cyan, contrastText: navy },
    background: { default: frost, paper },
    text: { primary: ink, secondary: muted },
    divider: bone,
  },
  typography: {
    fontFamily: sourceSans.style.fontFamily,
    h1: {
      fontFamily: cinzel.style.fontFamily,
      fontWeight: 500,
      fontSize: "clamp(2.1rem, 4vw, 3.2rem)",
      lineHeight: 1.12,
      letterSpacing: "0.04em",
      color: navy,
    },
    h2: {
      fontFamily: cinzel.style.fontFamily,
      fontWeight: 500,
      fontSize: "clamp(1.55rem, 2.5vw, 2.2rem)",
      lineHeight: 1.22,
      letterSpacing: "0.03em",
      color: navy,
    },
    h3: {
      fontFamily: cinzel.style.fontFamily,
      fontWeight: 600,
      fontSize: "1.4rem",
      lineHeight: 1.3,
      letterSpacing: "0.02em",
      color: ink,
    },
    h4: {
      fontFamily: cinzel.style.fontFamily,
      fontWeight: 600,
      fontSize: "1.22rem",
      lineHeight: 1.35,
      letterSpacing: "0.02em",
      color: navy,
    },
    overline: {
      fontFamily: cinzel.style.fontFamily,
      fontWeight: 600,
      fontSize: "0.7rem",
      letterSpacing: "0.28em",
      textTransform: "uppercase",
      color: navy,
    },
    body1: { fontSize: "1.05rem", lineHeight: 1.8, color: ink },
    body2: { fontSize: "0.95rem", lineHeight: 1.7, color: muted },
    button: {
      fontFamily: sourceSans.style.fontFamily,
      textTransform: "none",
      fontWeight: 700,
      letterSpacing: "0.06em",
    },
  },
  shape: { borderRadius: 0 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: "11px 22px",
          transition: "background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease",
        },
        contained: {
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        outlined: {
          borderColor: navy,
          color: navy,
          "&:hover": { borderColor: cyan, backgroundColor: "rgba(0,184,248,0.1)" },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: paper,
          border: `1px solid ${bone}`,
          boxShadow: "none",
          borderRadius: 0,
          transition: "transform 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            borderColor: cyan,
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: { color: navy, fontWeight: 700, textUnderlineOffset: 3 },
      },
    },
    MuiAppBar: {
      styleOverrides: { root: { backgroundImage: "none" } },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: frost,
          backgroundImage:
            "radial-gradient(ellipse at top, rgba(0,184,248,0.12), transparent 55%), linear-gradient(180deg, #f7fbfe 0%, #f3f7fb 100%)",
        },
        a: { color: navy },
        img: { maxWidth: "100%", height: "auto" },
        blockquote: { margin: 0 },
      },
    },
  },
});

export default theme;
export const colors = {
  burgundy: navy,
  oxblood: navy,
  gold: cyan,
  ink: black,
  muted,
  cream: frost,
  parchment: frost,
  paper,
  bone,
  navy,
  black,
  silver: cyan,
  platinum: ice,
  cyan,
  ice,
  wordmark,
};
