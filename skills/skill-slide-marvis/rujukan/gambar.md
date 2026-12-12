# Gambar

| Keperluan | Sumber |
|---|---|
| Ajar cara guna sistem | Tangkapan skrin sebenar. Guna akaun ujian, saiz tetingkap 1280x800, kaburkan data peribadi |
| Tunjuk satu keadaan atau kes | Gambar jana: Gemini atau ChatGPT |
| Infografik atau poster sedia ada | Canva: eksport PNG ke `projek/aset/` |
| Data | Jangan jana sebagai gambar. Guna `carta` supaya angkanya tepat |
| Proses | Jangan jana sebagai gambar. Guna `alir` supaya teksnya boleh dibaca |

## Jana dengan kunci sendiri

Isi `.env`, termasuk nama model imej semasa daripada dokumentasi penyedia, kemudian:

```bash
npm run gambar -- gemini projek/aset/kes.png "arahan"
npm run gambar -- openai projek/aset/kes.png "arahan"
```

Tanpa kunci, jana dalam aplikasi Gemini atau ChatGPT yang pengguna sudah log masuk dan simpan fail ke `projek/aset/`.

## Templat arahan

> Ilustrasi [keadaan khusus: siapa, di mana, sedang buat apa, apa masalahnya]. Gaya rata dan kemas, dua warna: biru tua dan biru cerah, latar putih. Satu fokus di tengah. Tiada tulisan, tiada logo, tiada bendera, tiada wajah orang sebenar. Nisbah 3:2.

Guna ayat gaya yang sama untuk semua gambar dalam satu dek supaya nampak sekeluarga. Selepas jana, semak tangan, tulisan palsu dan fakta visual. Isi `alt` dengan apa yang gambar itu tunjukkan.
