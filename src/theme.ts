// Palet utama (lihat Style Bible): oranye senja, biru baja, hijau sawah, aksen kuning.
export const C = {
  orange: "#F28C28",
  steel: "#3E5C76",
  rice: "#7BA05B",
  yellow: "#FFD23F",
  cream: "#FFF4E0",
  ink: "#111111",
  gravel: "#8E8E93",
  gravelBlue: "#7F95AD",
  navy: "#1F3A5F",
  teal: "#3AA6A0",
  soilTop: "#8A5A33",
  soilMid: "#6F4524",
  soilDeep: "#4F3018",
  wood: "#B58B5A",
  white: "#FFFFFF",
  red: "#E24B4A",
};

export type MoodName = "sunset" | "storm" | "noon" | "morning";

export interface Mood {
  skyTop: string;
  skyBottom: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  ambient: string;
  ambientI: number;
  sun: string;
  sunI: number;
  sunPos: [number, number, number];
  discColor: string | null;
  discPos: [number, number, number];
  paddy: string[]; // warna petak sawah
  bund: string; // warna pematang
}

export const MOODS: Record<MoodName, Mood> = {
  sunset: {
    skyTop: "#D9774A",
    skyBottom: "#FFD9A0",
    fog: "#F7C58E",
    fogNear: 40,
    fogFar: 190,
    ambient: "#FFE2C2",
    ambientI: 1.15,
    sun: "#FFB866",
    sunI: 2.4,
    sunPos: [-18, 12, 14],
    discColor: "#FFE08A",
    discPos: [-70, 16, -170],
    paddy: ["#86A84C", "#9BBB5E", "#709B45", "#A7C26A"],
    bund: "#B79A5B",
  },
  storm: {
    skyTop: "#323B4D",
    skyBottom: "#7C8896",
    fog: "#6E7886",
    fogNear: 22,
    fogFar: 110,
    ambient: "#B8C4D6",
    ambientI: 0.95,
    sun: "#DCE6FF",
    sunI: 0.9,
    sunPos: [10, 14, 8],
    discColor: null,
    discPos: [0, 0, 0],
    paddy: ["#5E8247", "#6A8F4E", "#547A40", "#739853"],
    bund: "#8C7A55",
  },
  noon: {
    skyTop: "#4FA3E8",
    skyBottom: "#D6EEFF",
    fog: "#CDE8FA",
    fogNear: 50,
    fogFar: 220,
    ambient: "#FFF6E0",
    ambientI: 1.25,
    sun: "#FFF1C9",
    sunI: 2.7,
    sunPos: [6, 20, 6],
    discColor: "#FFF3B0",
    discPos: [30, 90, -120],
    paddy: ["#8DB755", "#A3C96B", "#7AA848", "#B2D277"],
    bund: "#C2A56A",
  },
  morning: {
    skyTop: "#7CC1F2",
    skyBottom: "#F4FAFF",
    fog: "#EAF6FF",
    fogNear: 50,
    fogFar: 230,
    ambient: "#F2F8FF",
    ambientI: 1.2,
    sun: "#FFF4D6",
    sunI: 2.3,
    sunPos: [-10, 15, 9],
    discColor: "#FFF8D0",
    discPos: [-60, 40, -170],
    paddy: ["#8FBA5C", "#A5CC72", "#7CAC4E", "#B6D47F"],
    bund: "#C4A86C",
  },
};

export const FONT_STACK = "Montserrat, Poppins, 'Arial Black', sans-serif";
