h
# Kelompok 1
- Kaayla Daradinanty Maliang (2606751043)
- Gisella Jasmine Azzahra (2606810153)
- Muhammad Al Ghiffary (2606810235)
- Muhammad Hafy Amiin Badaly (2606751655)
- Nadif Kaindra (2606810310)

# Tema yang dipilih 
Fanclub artis

# Gambaran project
Hindia Fanclub adalah situs web komunitas penggemar untuk proyek musik Hindia. Website ini mengusung nuansa zine editorial dengan tipografi marker, efek grain, mode gelap/terang, serta elemen interaktif bertema merpati dan kucing.

Struktur halamannya terbagi menjadi lima bagian utama:
- Beranda (index.html): Hero section dengan merpati parallax, marquee album dan simbol (Dove, Beti, Menari dengan Bayangan, Lagipula Hidup Akan Berakhir), profil singkat Hindia, countdown konser (Vokasi UI PromFest, 31 Januari 2027), dan tautan cepat ke fitur lain.
- Diskografi (diskografi.html): Audio player kustom (preview.mp3), tab album (Menari dengan Bayangan 2019 dan Lagipula Hidup Akan Berakhir 2021), daftar lagu berbentuk accordion, serta fitur rating bintang (1–5).
- Galeri (galeri.html): Koleksi foto dan artwork dengan filter kategori (semua, konser, artwork, fans) dan lightbox interaktif beserta navigasi tombol/keyboard.
- Toko (toko.html): Katalog merchandise penggemar (jersey, jaket, celana, kalung, kaset) dengan fitur pencarian, filter kategori, pengurutan harga, serta keranjang belanja.
- Member (member.html): Profil 5 founder/ketua fanclub serta sistem registrasi, login, dan kartu member digital.

# Alasan memilih tema 
Tema fanclub artis dipilih karena meningkatnya budaya komunitas penggemar musik independen/alternatif Indonesia. Musik dan estetik visual Hindia memiliki identitas yang kuat dan dekat dengan audiens anak muda sehingga memudahkan perancangan antarmuka yang ekspresif, naratif, sekaligus fungsional dalam satu pengalaman web yang utuh.

# Masalah yang ingin diselesaikan
Penggemar sering kali harus berpindah-pindah platform untuk mengecek informasi rilisan/diskografi, melihat dokumentasi atau artwork, mencari merchandise, dan berinteraksi sebagai bagian dari komunitas. Website ini menyediakan satu ruang terpusat dan interaktif di browser yang menggabungkan eksplorasi katalog musik, galeri visual, simulasi belanja merchandise, serta keanggotaan penggemar.

# Cara pembuatan project
1. Perancangan struktur & konten: Membagi pengalaman pengguna ke dalam lima halaman HTML terpisah (index.html, diskografi.html, galeri.html, toko.html, dan member.html) dengan navigasi bersama dan aset media lokal (assets/audio/preview.mp3 serta folder assets/img/).

2. Styling & estetik visual (style.css): Menyusun variabel CSS untuk tema gelap (default) dan terang (.light), layout responsif berbasis CSS Grid/Flexbox, animasi scroll reveal (IntersectionObserver), efek grain, lightbox, serta animasi elemen dekoratif (merpati terbang saat klik dan parallax).

3. Logika interaktivitas & penyimpanan lokal (app.js): Mengimplementasikan Vanilla JavaScript untuk manipulasi DOM, countdown waktu nyata, custom audio player, filter/pencarian/pengurutan produk dan galeri, pengelolaan keranjang belanja, serta pendaftaran/masuk anggota yang datanya disimpan di localStorage browser.

4. Pengujian & pengemasan: Memeriksa tampilan, responsivitas, dan alur interaksi antarhalaman sebelum mengemas seluruh folder Hindia Fanclub ke dalam Hindia Fanclub Fix.zip.

# Fitur dan tools
Fitur:
- Pergantian tema Siang/Malam: Tombol ikon Baskara di header yang mengubah tema gelap/terang dan menyimpannya di localStorage.
- Elemen interaktif & animasi: Maskot kucing dengan mata mengikuti kursor + notifikasi toast, efek parallax merpati di hero, dan merpati terbang saat mengklik ruang kosong.
- Hitung mundur acara: Live countdown menuju konser.
- Pemutar audio & rating diskografi: Custom player (play/pause, seek bar, volume), tab album, accordion daftar lagu, dan rating bintang 1–5 tersimpan di localStorage.
- Galeri terfilter & lightbox: Filter kategori (semua, konser, artwork, fans) serta lightbox dengan tombol Sebelumnya/Berikutnya/Tutup dan pintasan keyboard (Escape, ArrowLeft, ArrowRight).
- Toko merch dengan keranjang: Pencarian nama barang, filter kategori (pakaian, aksesoris, koleksi), urutkan harga (murah/mahal), tambah/kurang/hapus item, hitung total otomatis, badge jumlah di navigasi, dan konfirmasi pembayaran.
- Sistem member & kartu digital: Tab Daftar dan Masuk dengan validasi form, penyimpanan akun & sesi di localStorage, serta tampilan kartu member (HND-XXXX, nama, tanggal bergabung) dan tombol keluar.

Tools & Teknologi:
- HTML5: Struktur semantik 5 halaman web (index.html, diskografi.html, galeri.html, toko.html, member.html).
- CSS3: Custom properties (:root), CSS Grid & Flexbox, media queries, animasi/transisi CSS, serta Google Fonts (Permanent Marker dan Special Elite).
- Vanilla JavaScript: Logika UI, IntersectionObserver, manipulasi Audio API, localStorage, dan event handling.
- Aset Media: File audio MP3 (preview.mp3) dan aset gambar JPEG/PNG (hero.jpg, merpati.png, baskara.jpg, galeri-1..8.jpg, produk-1..6.jpg, ketua-1..5.jpg).