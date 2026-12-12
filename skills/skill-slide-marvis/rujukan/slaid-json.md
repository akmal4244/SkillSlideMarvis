# Skema slaid.json

Peringkat dek: `slug` (huruf kecil dan sengkang), `tajuk`, `huraian`, `bahasa`, `laman` (pautan butang Laman utama), `ikon` (favicon, contoh `aset/logo.png`), `warna` (`latar`, `kad`, `teks`, `pudar`, `garis`, `aksen`, `lembut`, `atas`, semuanya `#rrggbb`), `slaid[]`.

Semua slaid menerima `tajuk`, `kecil` (baris kecil di atas tajuk) dan `nota` (nota penyampai). Teks menyokong `**tebal**`, `` `kod` `` dan baris baharu. Gambar: `"aset/fail.png"` atau `{ "fail": "aset/fail.png", "alt": "...", "sumber": "..." }`.

| Jenis | Medan |
|---|---|
| `tajuk` | `tajuk`, `subtajuk`, `penyampai` |
| `objektif`, `poin` | `poin[]`; `poin` boleh ada `gambar` |
| `gambar` | `gambar`, `teks` |
| `angka` | `angka[]`: `nilai`, `awalan`, `akhiran`, `label`; `sumber` |
| `langkah` | `gambar` (atau `gambar` dalam setiap langkah), `langkah[]`: `teks`, `x`, `y` (peratus dari kiri dan atas gambar), `zum` (1-1.6) |
| `alir` | `alir[]`: `ikon`, `tajuk`, `teks` |
| `kes` | `gambar`, `masalah`, `hasil`, `alir[]` |
| `kronologi` | `peristiwa[]`: `tarikh`, `tajuk`, `teks` |
| `banding` | `kiri`, `kanan`: `tajuk`, `gambar`, `poin[]` |
| `carta` | `carta`: `bar`/`garis`/`donat`, `data[]`: `label`, `nilai`; `unit`, `serlah` (indeks), `jumlahLabel`, `rumusan`, `sumber` |
| `tiga_d` | `jenis3d`: `bar`/`tangga`/`glob`/`model`; `data[]`; `fail` (.glb untuk `model`); `teks`, `alt` |
| `kod` | `kod`, `teks` |
| `kuiz` | `soalan`, `pilihan[]`, `jawapan` (indeks dari 0), `sebab` |
| `tutup` | `tajuk`, `poin[]`, `pautan`: `teks`, `url` |

Ikon: `orang`, `dokumen`, `ai`, `semak`, `data`, `cari`, `hantar`, `masa`, `kunci`, `idea`, `gambar`, `amaran`.

Contoh lengkap semua jenis: `contoh/slaid.json`.
