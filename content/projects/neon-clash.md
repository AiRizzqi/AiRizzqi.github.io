---
title: "NEON CLASH — Game Fighting 2D Pixel Art Berbasis Web"
year: 2026
summary: "Game fighting 2D (480×270, 60 FPS) dengan HTML5 Canvas dan JavaScript ES Modules tanpa library eksternal, dilengkapi AI 3 tingkat kesulitan, 40 combo trials, dan replay deterministik."
method: "HTML5 Canvas, JavaScript ES Modules, Fixed-Timestep 60 FPS, Web Audio API"
resultMetric: "4 karakter, 10 arena, 40 combo trials, 0 dependensi eksternal"
featured: false
order: 8
repoUrl: "https://github.com/AiRizzqi/neon-clash"
demoUrl: "https://airizzqi.github.io/neon-clash/"
resultImage: ""
resultCaption: ""
---

## Masalah

Membangun mekanik game fighting yang responsif (deteksi hitbox frame-by-frame, *input buffering*, dan kondisi seri/tabrakan serangan) di peramban sering bergantung pada game engine berat. Proyek mandiri ini menguji perancangan *game loop* dan *state machine* pertarungan dari nol hanya menggunakan API standar peramban.

## Data

Seluruh aset dan data keseimbangan ditulis secara prosedural dalam kode: `src/data/characters.js` menyimpan frame data (`startup`, `active`, `recovery`, `range`) serta konstanta balancing global untuk **4 karakter** (`KAZE`, `VOLT`, `SORA`, `TITAN-X`), `src/data/arenas.js` mendefinisikan **10 arena** lintas 4 tema suasana, dan `src/scenes/trials.js` memuat **40 skenario combo trials** (10 per karakter).

## Metode

Mesin permainan berjalan pada *fixed timestep* 60 FPS (`STEP = 1/60`) dengan PRNG deterministik (`src/engine/rng.js`) agar rekaman ulang (*replay*) konsisten. Hingga rilis 4.0, sistem pertarungan mencakup *Perfect Parry* (jendela 4 frame), *Counter Hit* (+15% damage), *Launcher & Air Juggle* (maksimal 5 hit anti-infinite), *Clash*, *Wall Splat/Bounce*, *Burst Escape*, *Push Block*, audio sintesis via Web Audio API, serta dukungan gamepad dan kontrol sentuh perangkat mobile.

## Hasil

- Menghasilkan game web statis yang dapat dimainkan langsung di desktop maupun ponsel (`https://airizzqi.github.io/neon-clash/`) tanpa proses build maupun library pihak ketiga.
- Menyediakan mode *1P vs AI* (3 tingkat kesulitan), *2P Local PvP*, *Arcade*, *Survival*, *Boss Battle*, *Tournament*, *Daily Challenge*, *Training 2.0*, serta *Debug Hitbox* (`H`).
