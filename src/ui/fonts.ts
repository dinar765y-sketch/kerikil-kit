import { loadFont } from "@remotion/google-fonts/Montserrat";

// Montserrat ExtraBold/Black dimuat otomatis dan ditunggu Remotion sebelum render.
export const { fontFamily } = loadFont("normal", {
  weights: ["800", "900"],
  subsets: ["latin"],
});
