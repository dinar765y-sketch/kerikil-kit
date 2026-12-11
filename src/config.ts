// Pengaturan global video. Ubah di sini saja.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Audio: taruh file di folder public/ lalu isi path-nya (relatif terhadap public/).
// Voiceover: narasi.mp3 = TTS varian C (serius/edukasi), 24 kalimat fit slot
// shotMeta.ts, 61.51 dtk, loudnorm ~-14 LUFS (dibuat lokal, make_vo.py).
export const AUDIO = {
  voiceover: "audio/narasi.mp3" as string | null,
  music: null as string | null,
  musicVolume: 0.18, // musik di bawah narasi
  // SFX: { at: detik, src: "audio/krek.mp3", volume: 1 }
  sfx: [] as { at: number; src: string; volume?: number }[],
};

// Tampilkan garis zona aman caption saat preview di Studio.
export const SHOW_SAFE_ZONES = false;

// Geser seluruh caption (detik) setelah narasi direkam. Positif = lebih lambat.
export const CAPTION_OFFSET = 0;
