# Kenapa Rel Kereta Dialasi Batu Kerikil? (Remotion + Three.js)

Video 3D stickman vertikal 9:16, **1080×1920, 30 fps, ±61,5 detik, 26 shot**. Seluruh adegan, kamera, caption, dan overlay dibuat dengan kode (React Three Fiber di dalam Remotion), jadi hasilnya tajam, deterministik, dan mudah dipakai ulang untuk tema lain.

## Status jujur

Kode ini **belum pernah dirender di mesin yang punya Three.js dan Remotion** (sandbox tempat saya menulisnya tanpa internet). Yang sudah diuji: sintaks dan tipe (tsc dengan stub), serta smoke test yang merender seluruh pohon komposisi pada 130 frame sampel di 26 shot dengan modul tiruan: tidak ada error dan tidak ada nilai NaN. Yang belum pernah saya lihat: tampilan 3D sesungguhnya. Harapkan putaran penyetelan pertama (posisi kamera, ukuran karakter, kontur). Kirim screenshot atau pesan error, dan saya perbaiki.

## Menjalankan

Prasyarat: Node.js 18 atau lebih baru. GPU membantu; tanpa GPU render lebih lambat.

```bash
npm install
npm run dev        # Remotion Studio, pilih komposisi RelKerikil, scrub timeline untuk cek
npm run render     # hasil: out/rel-kerikil.mp4 (1080x1920, H.264, CRF 14)
```

Jika `npm install` mengeluh soal versi (semua paket `@remotion/*` harus berversi sama persis, dan React 19 butuh `@react-three/fiber` 9, React 18 butuh versi 8), pakai jalur ini:

```bash
npx create-video@latest            # pilih template Blank, TypeScript
cd nama-proyek
npx remotion add @remotion/three
npx remotion add @remotion/google-fonts
npm i three @react-three/fiber
npm i -D @types/three
# lalu salin folder src/, public/, remotion.config.ts dari proyek ini (timpa)
```

Tips render:
- Cek satu frame dulu: `npm run still` (hasil `out/frame.png`).
- Render panjang (1845 frame). Jika terlalu lambat atau memori habis: kecilkan `shadow-mapSize` dari 4096 ke 2048 di `src/three/Env.tsx`, atau render dengan `--concurrency=2`.
- Untuk kontur lebih halus bisa render `--scale=1.5` lalu perkecil ke 1080×1920 dengan ffmpeg.

## Audio

1. Taruh file di `public/audio/` (mis. `narasi.mp3`, `musik.mp3`, `krek.mp3`).
2. Isi path-nya di `src/config.ts` (`AUDIO.voiceover`, `AUDIO.music`, `AUDIO.sfx`).
3. Setelah narasi direkam, sesuaikan `start` dan `end` tiap shot di `src/data/shotMeta.ts`. Shot dan caption ikut bergeser. Atau geser semua caption sekaligus dengan `CAPTION_OFFSET` di `src/config.ts`.

Daftar SFX dan musik per detik ada di dokumen Paket Produksi (bagian 8).

## Struktur

| Lokasi | Isi |
|---|---|
| `src/data/shotMeta.ts` | timeline 26 shot dan teks narasi (sumber kebenaran) |
| `src/data/captions.ts` | pembangun caption kata demi kata, kata kunci kuning |
| `src/shots/a.tsx` `b.tsx` `c.tsx` | 26 adegan 3D: kamera (`camPath`), karakter, set |
| `src/shots/index.tsx` | registri: overlay 2D dan transisi per shot |
| `src/three/` | karakter (`Stickman`, `characters`, `poses`, `Face`), rel (`Track`), kendaraan, efek, penampang tanah, langit dan sawah |
| `src/ui/` | caption, papan RAHASIA, label, bar TEKANAN, transisi |
| `src/theme.ts` | palet dan suasana cahaya (sunset, storm, noon, morning) |
| `reference/` | file caption .ass dan .srt untuk editor lain |

## Gaya render (meniru acuan)

- Toon shading 4 tingkat (`MeshToonMaterial` + gradient), tanpa tone mapping.
- Kontur hitam tebal lewat mesh "inverted hull" (`Part` membuat mesh utama dan mesh kontur yang digelembungkan).
- Wajah berupa dekal datar hitam di permukaan kepala (`Face.tsx`), lengan dan kaki tipis hitam, tangan bola hitam.
- Semua acak memakai `mulberry32` (deterministik). **Jangan pakai `Math.random()`**: frame akan berkedip saat render.

## Membuat video baru dengan tema lain

1. Salin proyek ini. Ganti narasi dan waktu di `shotMeta.ts`.
2. Rancang tokoh baru di `characters.tsx` (bentuk kepala, badan, topi, kostum) dan palet di `theme.ts`, lalu catat di Buku Besar Variasi.
3. Tulis ulang adegan di `src/shots/*.tsx`. Pakai ulang `Track`, `Section`, `Rain`, `Dust`, dan seterusnya, atau tambah set baru di `src/three/`.
4. Atur overlay dan transisi di `src/shots/index.tsx`.

## Jika ada masalah

| Gejala | Kemungkinan | Perbaikan |
|---|---|---|
| Layar hitam atau error WebGL | renderer Chromium | pastikan `Config.setChromiumOpenGlRenderer("angle")` di `remotion.config.ts`; coba `--gl=angle` atau `--gl=vulkan` |
| Error versi Remotion | versi `@remotion/*` berbeda | samakan semua ke satu versi, hapus tanda `^` |
| Warna pucat | tone mapping aktif | sudah dimatikan di `RendererSetup` dan prop `flat`; cek jika Anda mengubahnya |
| Kontur terlalu tebal atau tipis | parameter `outline` | ubah di `Part` atau default tiap preset |
| Bayangan bergerigi | resolusi shadow | naikkan `shadow-mapSize` atau kecilkan `shadow-camera-left/right` |
| Font caption bukan Montserrat | font belum termuat | cek koneksi internet saat render pertama (Google Fonts) |
