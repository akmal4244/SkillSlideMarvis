# SkillSlideMarvis

Skill dan enjin sumber terbuka untuk membina slaid HTML moden bersama agen AI: 3D, carta, aliran beranimasi, kronologi, langkah demi langkah dengan penunjuk, kajian kes dan kuiz.

*English: an open-source skill and engine that turns one JSON file into a modern, interactive HTML slide deck. No keys required; bring your own for AI images.*

## Cuba

Perlu Node 22+. Chrome atau Edge diperlukan untuk semakan automatik.

```bash
git clone https://github.com/akmal4244/SkillSlideMarvis
cd SkillSlideMarvis
npm install
npm run demo
npm run lihat      # buka pautan yang dipaparkan
```

Dek contoh menunjukkan semua jenis slaid. Tekan anak panah kanan untuk maju satu langkah, O untuk melihat semua slaid, F untuk skrin penuh.

## Pasang sebagai skill

Buka folder repo dalam Claude Code dan taip "guna skills/skill-slide-marvis/SKILL.md", atau salin folder skill:

```bash
# macOS / Linux
cp -r skills/skill-slide-marvis ~/.claude/skills/
```

```powershell
# Windows
Copy-Item -Recurse skills\skill-slide-marvis "$HOME\.claude\skills\"
```

Codex, Gemini CLI dan agen lain boleh membaca fail Markdown yang sama. Enjin kekal dalam folder repo.

Kemudian minta, contohnya:

> Buat slaid kelas "Guna AI untuk minit mesyuarat" untuk kakitangan tadbir, 45 minit. Mesti ada objektif, langkah demi langkah dengan tangkapan skrin, satu kajian kes dan kuiz.

## Bina sendiri

1. Salin `contoh/` ke `projek/` dan ubah `projek/slaid.json`.
2. `npm run bina -- projek/slaid.json`
3. `npm run semak -- <slug>`: membuka setiap slaid pada tiga saiz skrin dan melaporkan teks melimpah, gambar rosak dan butang kecil.
4. Muat naik folder `keluar/<slug>/` ke mana-mana hos statik. Tambah `?cetak` pada pautan untuk cetak ke PDF.

Panduan: [skema slaid.json](skills/skill-slide-marvis/rujukan/slaid-json.md), [gambar](skills/skill-slide-marvis/rujukan/gambar.md).

## Kunci anda

Repo ini tidak membawa sebarang kunci atau akaun. Salin `.env.example` ke `.env` hanya jika mahu menjana gambar melalui API Gemini atau OpenAI. Canva dan ChatGPT di pelayar guna log masuk anda sendiri.

## Lesen

Kod: [MIT](LICENSE). three.js (MIT) dan Plus Jakarta Sans (OFL) dipasang melalui npm. Canva, Gemini, ChatGPT dan Claude ialah jenama pemilik masing-masing; projek ini tiada kaitan rasmi dengan mereka.
