# Sistem Fail Panitia Fizik 2026

Sistem web (Google Apps Script) untuk mengurus **Fail Panitia Fizik 2026 SMK Seri Menanti, Muar** mengikut senarai semak FAIL 3.1.2.1 – 3.1.2.4.

## Ciri

- **Senarai semak** setiap FAIL (3.1.2.1 – 3.1.2.4) dengan tanda pencapaian 1 / 2 / 3 / TB. JUM A, JUM B dan peratus dikira automatik (item TB tidak dikira).
- **Eviden bagi setiap item KANDUNGAN**: muat naik fail (PDF, Word, Excel, JPG/PNG, maks 20 MB) atau tambah pautan.
- **Kod QR bagi setiap item**: imbas untuk membuka halaman eviden item itu. Boleh dimuat turun atau dicetak (termasuk cetak semua QR satu FAIL).
- **Jana dokumen senarai semak** (Google Doc + PDF) ke folder FAIL masing-masing.
- **Paparan lihat sahaja** (`?mod=lihat`) untuk guru/penyemak.
- **Padam fail** yang dipilih (dipindahkan ke Trash Google Drive, boleh dipulihkan 30 hari).

## Fail

| Fail | Kegunaan |
|---|---|
| `Code.gs` | Kod pelayan: tetapan, senarai semak, folder Drive, muat naik, pautan, QR, jana dokumen, kawalan akses |
| `Index.html` | Antara muka utama (mod sunting dan mod lihat sahaja) |
| `Lihat.html` | Halaman eviden satu item (dibuka melalui kod QR) |

## Pemasangan

1. Buka [script.google.com](https://script.google.com) dan cipta projek baharu.
2. Salin `Code.gs`, kemudian tambah fail HTML bernama `Index` dan `Lihat`, dan salin kandungannya.
3. Dalam `Code.gs`, kemas kini tetapan di bahagian atas:
   - `ROOT_FOLDER_ID` – ID folder utama Google Drive (FILE PANITIA FIZIK)
   - `SUBJEK`, `TAHUN`, `SEKOLAH`
   - `PENYUNTING` – senarai e-mel yang boleh menyunting; pengguna lain hanya boleh melihat
4. Jalankan fungsi `setup` sekali (beri kebenaran) untuk mencipta folder `FAIL 3.1.2.1` – `FAIL 3.1.2.4`.
5. **Deploy → New deployment → Web app**
   - Execute as: *Me*
   - Who has access: *Anyone within* domain sekolah/KPM
6. Selepas mengubah kod: **Deploy → Manage deployments → Edit → New version** (pautan kekal sama).

## Pautan

| Pautan | Kegunaan |
|---|---|
| https://stemjohor.github.io/FailPanitiaFizik2026/ | Halaman utama (pilih Paparan atau Sistem) |
| https://stemjohor.github.io/FailPanitiaFizik2026/lihat/ | Paparan lihat sahaja – **terbuka kepada sesiapa, tanpa log masuk** |
| https://stemjohor.github.io/FailPanitiaFizik2026/sunting/ | Sistem sunting (Ketua Panitia / penyunting) |

Paparan lihat sahaja menggunakan deployment awam (*Who has access: Anyone*). Sistem sunting memerlukan log masuk akaun **moe-dl** dan hanya e-mel dalam `PENYUNTING` boleh menyunting. Fail eviden dikongsi "sesiapa yang ada pautan boleh lihat" (fungsi `kongsiSemuaEviden`).

Pautan Apps Script:

- Mod sunting: `<URL web app>`
- Mod lihat sahaja: `<URL web app>?mod=lihat`
- Halaman eviden item (QR): `<URL web app>?fail=3.1.2.1&item=0`

## GitHub Pages

Folder `docs/` mengandungi halaman pautan pendek (GitHub Pages: cabang `main`, folder `/docs`).
Jika pautan web app bertukar (deployment baharu), kemas kini URL dalam `docs/lihat/index.html` dan `docs/sunting/index.html`.
