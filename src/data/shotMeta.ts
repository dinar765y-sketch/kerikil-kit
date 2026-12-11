// Timeline 26 shot (detik). Sumber kebenaran untuk durasi shot dan teks narasi.
// Setelah narasi direkam, sesuaikan start/end di sini (shot dan caption ikut bergeser).
export interface ShotMeta {
  id: number;
  start: number;
  end: number;
  text: string;
}

export const SHOT_META: ShotMeta[] = [
  { id: 1, start: 0.0, end: 1.43, text: "Kereta seberat ratusan ton" },
  { id: 2, start: 1.43, end: 3.06, text: "lewat di atas rel." },
  { id: 3, start: 3.06, end: 5.04, text: "Tapi alasnya cuma batu kerikil." },
  { id: 4, start: 5.04, end: 7.74, text: "Raka, pekerja baru, bertanya ke Mandor Darmo:" },
  { id: 5, start: 7.74, end: 9.73, text: "kenapa tidak dicor semen saja?" },
  { id: 6, start: 9.73, end: 12.27, text: "Darmo cuma tersenyum. Ayo kita buktikan." },
  { id: 7, start: 12.27, end: 15.69, text: "Mereka memasang rel di atas tanah biasa, tanpa kerikil." },
  { id: 8, start: 15.69, end: 17.09, text: "Kereta uji lewat." },
  { id: 9, start: 17.09, end: 19.79, text: "Sebentar saja, bantalan amblas dan rel miring." },
  { id: 10, start: 19.79, end: 21.77, text: "Rahasia pertama: kerikil menyebarkan beban." },
  { id: 11, start: 21.77, end: 25.9, text: "Tekanan satu roda dibagi ke area luas, jadi tanah tidak ambles." },
  { id: 12, start: 25.9, end: 27.53, text: "Rahasia kedua: air hujan." },
  { id: 13, start: 27.53, end: 31.3, text: "Air mengalir lewat celah kerikil, bukan menggenang dan melunakkan tanah." },
  { id: 14, start: 31.3, end: 32.7, text: "Rahasia ketiga: bentuk." },
  { id: 15, start: 32.7, end: 34.33, text: "Batu bulat mudah menggelinding." },
  { id: 16, start: 34.33, end: 37.39, text: "Batu pecah bersudut saling mengunci, dan menahan bantalan." },
  { id: 17, start: 37.39, end: 38.79, text: "Rahasia keempat: panas." },
  { id: 18, start: 38.79, end: 40.77, text: "Rel baja memuai saat terik." },
  { id: 19, start: 40.77, end: 43.47, text: "Kerikil menahan bantalan, supaya rel tidak melengkung." },
  { id: 20, start: 43.47, end: 47.24, text: "Lalu kenapa banyak jalur kereta super cepat memakai lantai beton?" },
  { id: 21, start: 47.24, end: 48.24, text: "" },
  { id: 22, start: 48.24, end: 50.94, text: "Karena di kecepatan ekstrem, kerikil bisa terlempar." },
  { id: 23, start: 50.94, end: 53.29, text: "Jadi kerikil itu bukan alas biasa." },
  { id: 24, start: 53.29, end: 56.34, text: "Ia penyebar beban, penyalur air, dan pengunci rel." },
  { id: 25, start: 56.34, end: 57.74, text: "" },
  { id: 26, start: 57.74, end: 61.51, text: "Batu yang kamu injak di rel, ternyata bekerja paling keras." },
];

export const TOTAL_SECONDS = 61.51;
