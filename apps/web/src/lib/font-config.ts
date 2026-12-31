import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-700.css";
import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-700.css";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/comic-neue/latin-400.css";
import "@fontsource/comic-neue/latin-700.css";

const inter = { className: "bl-font-inter", style: { fontFamily: "Inter" } };
const roboto = { className: "bl-font-roboto", style: { fontFamily: "Roboto" } };
const openSans = { className: "bl-font-open-sans", style: { fontFamily: "Open Sans" } };
const playfairDisplay = { className: "bl-font-playfair-display", style: { fontFamily: "Playfair Display" } };
const comicNeue = { className: "bl-font-comic-neue", style: { fontFamily: "Comic Neue" } };

// Export font class mapping for use in components
export const FONT_CLASS_MAP = {
  Inter: inter.className,
  Roboto: roboto.className,
  "Open Sans": openSans.className,
  "Playfair Display": playfairDisplay.className,
  "Comic Neue": comicNeue.className,
  Arial: "",
  Helvetica: "",
  "Times New Roman": "",
  Georgia: "",
} as const;

// Export individual fonts for use in layout
export const fonts = {
  inter,
  roboto,
  openSans,
  playfairDisplay,
  comicNeue,
};

// Default font for the body
export const defaultFont = inter;
