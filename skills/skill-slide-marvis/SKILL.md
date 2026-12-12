---
name: skill-slide-marvis
description: Bina dek slaid HTML moden yang boleh dibentang dan diulang kaji, dengan 3D three.js, carta, aliran beranimasi, kronologi, langkah demi langkah berserta penunjuk, kajian kes, kuiz dan gambar jana AI. Guna bila pengguna minta buat, cantikkan atau tukar slaid, pembentangan, dek, nota kelas, modul latihan, atau sebut PowerPoint, Canva, Gemini, ChatGPT untuk slaid, "buat slide", "make slides", "presentation".
---

# SkillSlideMarvis

Agen menulis `projek/slaid.json`. Enjin dalam repo ini menukarnya kepada folder HTML siap muat naik. Enjin berfungsi tanpa kunci; Gemini, ChatGPT dan Canva hanya untuk gambar, dan pengguna guna log masuk atau kunci sendiri dalam `.env`. Jangan minta kunci dalam sembang dan jangan cetak kunci.

## Aliran kerja

1. **Tanya atau cari tahu:** siapa penonton, apa yang mereka perlu boleh buat selepas slaid, berapa lama.
2. **Tulis objektif dahulu.** 2-4 objektif yang boleh diuji, bermula dengan kata kerja. Setiap slaid mesti menyokong satu objektif; buang yang tidak.
3. **Rangka.** Satu slaid, satu mesej. Tajuk ialah mesej itu sendiri ("Semakan mengambil masa paling lama"), bukan label ("Data").
4. **Pilih jenis slaid** ikut isi, menggunakan jadual di bawah.
5. **Kumpul gambar** ke dalam `projek/aset/`. Untuk ajaran sistem, guna tangkapan skrin sebenar sistem itu. Panduan: `rujukan/gambar.md`.
6. **Bina:** `npm run bina -- projek/slaid.json`. Baiki semua RALAT dan pertimbangkan setiap AMARAN.
7. **Semak:** `npm run semak -- <slug>` sehingga lulus, kemudian lihat sendiri tangkapan dalam `keluar/.uji/<slug>/`. Semakan automatik tidak tahu sama ada penunjuk menunjuk butang yang betul.
8. **Serah:** `npm run lihat -- <slug>` untuk pratonton. Untuk PDF, buka `?cetak` dan cetak.

## Isi menentukan jenis slaid

| Isi | Jenis |
|---|---|
| Pembuka | `tajuk` |
| Apa yang akan dicapai | `objektif` |
| Cara guna sistem | `langkah`: tangkapan skrin + penunjuk pada setiap langkah |
| Masalah sebenar dan penyelesaian | `kes`: gambar kes + aliran beranimasi |
| Proses, siapa buat apa | `alir` (2-6 nod) |
| Peristiwa ikut masa | `kronologi` (2-6 peristiwa) |
| Banding kategori / trend / bahagian | `carta`: `bar` / `garis` / `donat` |
| Satu hingga tiga angka penting | `angka` |
| Objek atau data yang lebih jelas bila dipusing | `tiga_d`: `bar`, `tangga`, `glob`, `model` |
| Sebelum dan selepas | `banding` |
| Arahan untuk disalin | `kod` |
| Semak faham | `kuiz` |
| Penerangan bergambar | `poin`, `gambar` |
| Penutup | `tutup` |

Skema penuh: `rujukan/slaid-json.md`.

## Standard

- Tebalkan (`**begini**`) satu frasa penting sahaja dalam setiap ayat.
- Paling banyak 5 poin, setiap poin dalam 12 patah perkataan. Banyak slaid lebih baik daripada slaid padat.
- Satu warna aksen. Warna bukan satu-satunya pembawa maksud.
- 3D hanya jika membantu faham. Jangan letak 3D pada setiap slaid.
- Setiap carta ada sumber. Data contoh mesti dilabel sebagai rekaan.
- Kekalkan kawalan sedia ada: butang Laman utama, anak panah kiri/kanan ikut turutan, atas/bawah, leretan, O untuk semua slaid, F skrin penuh, N nota.

## Had

- Jangan letak No. KP, telefon, alamat, e-mel peribadi atau kata laluan dalam slaid atau tangkapan skrin. Kaburkan dahulu.
- Jangan jana wajah orang sebenar. Labelkan gambar AI jika boleh disangka foto sebenar.
- Dokumen SULIT atau TERHAD tidak dimuat naik ke hos awam atau perkhidmatan AI.
- Jangan terbitkan slaid kecuali pengguna minta.
