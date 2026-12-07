// Hindia Fanclub - app.js (vanilla JS) =====
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const simpan = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const baca = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } };
const rp = n => 'Rp ' + n.toLocaleString('id-ID');

//  elemen yang dipakai semua halaman 
document.body.insertAdjacentHTML('beforeend', `
<div class="cat" id="cat" title="elus aku"><svg viewBox="0 0 100 110">
<path d="M80 92Q106 92 98 60" fill="none" stroke="#050505" stroke-width="8" stroke-linecap="round"/>
<path d="M22 52 18 16 40 33Q50 30 60 33L82 16 78 52Q86 64 80 84Q72 108 50 108 28 108 20 84 14 64 22 52Z"/>
<circle cx="38" cy="56" r="8" fill="#eee" stroke="none"/><circle cx="62" cy="56" r="8" fill="#eee" stroke="none"/>
<circle class="pu" cx="38" cy="56" r="3.5" fill="#000" stroke="none"/><circle class="pu" cx="62" cy="56" r="3.5" fill="#000" stroke="none"/></svg></div>
<div id="toast"></div>`);

function toast(t) {
  const x = $('#toast'); x.textContent = t; x.classList.add('on');
  clearTimeout(x.w); x.w = setTimeout(() => x.classList.remove('on'), 2300);
}

// tema gelap / terang (disimpan di localStorage)
if (baca('tema', 'dark') === 'light') document.body.classList.add('light');
$('#tema').addEventListener('click', e => {
  document.body.classList.toggle('light');
  const terang = document.body.classList.contains('light');
  simpan('tema', terang ? 'light' : 'dark');
  const t = e.currentTarget; t.classList.remove('sm'); void t.offsetWidth; t.classList.add('sm'); 
  toast(terang ? 'Mode siang' : 'Mode malam');
});

// mata kucing mengikuti kursor + merpati hero bergeser (parallax)
document.addEventListener('mousemove', e => {
  const r = $('#cat').getBoundingClientRect();
  const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  $$('.pu').forEach(p => p.style.transform = `translate(${Math.cos(a) * 3}px,${Math.sin(a) * 3}px)`);
  const dv = $('#dv');
  if (dv) { // merpati besar: gerak lebih sensitif + miring mengikuti arah kursor
    const gx = e.clientX / innerWidth - .5, gy = e.clientY / innerHeight - .5;
    dv.style.transform = `translate(${gx * -180}px,${gy * -130}px) rotate(${gx * -14}deg)`;
  }
});
$('#cat').addEventListener('click', () => toast('meong... 🐈‍⬛'));

// klik di ruang kosong = merpati terbang
document.addEventListener('click', e => {
  if (e.target.closest('button,a,input,select,textarea,label,figure,.cat')) return;
  const s = document.createElement('img');
  s.src = 'assets/img/merpati.png'; s.className = 'sp'; s.alt = '';
  s.style.left = e.clientX - 32 + 'px'; s.style.top = e.clientY - 32 + 'px';
  s.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
  document.body.appendChild(s); setTimeout(() => s.remove(), 1700);
});

// animasi muncul saat scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .12 });
$$('.rev').forEach(el => io.observe(el));

// tandai menu aktif + jumlah keranjang
const hal = location.pathname.split('/').pop() || 'index.html';
$$('nav a').forEach(a => { if (a.getAttribute('href') === hal) a.classList.add('on'); });
function updCart() { $('#cn').textContent = baca('cart', []).reduce((s, i) => s + i.q, 0); }
updCart();

// BERANDA: countdown
if ($('#cd')) {
  const target = new Date('2027-01-31T19:00:00+07:00'); 
  const hitung = () => {
    let d = Math.max(0, target - new Date()) / 1000;
    const v = [['hari', Math.floor(d / 86400)], ['jam', Math.floor(d % 86400 / 3600)], ['menit', Math.floor(d % 3600 / 60)], ['detik', Math.floor(d % 60)]];
    $('#cd').innerHTML = v.map(x => `<div><b>${x[1]}</b>${x[0]}</div>`).join('');
  };
  hitung(); setInterval(hitung, 1000);
}

// DISKOGRAFI: tabs + accordion + rating + player 
if ($('#albums')) {
  
  const album = [
    { j: 'Menari dengan Bayangan', y: 2019, l: ['Evaluasi', 'Membasuh', 'Rumah ke Rumah', 'Belum Tidur'] },
    { j: 'Lagipula Hidup Akan Berakhir', y: 2021, l: ['Secukupnya', 'Besok Mungkin Kita Sampai', 'Berdansa, Tanpa Kaki', 'Untuk Apa/Untuk Siapa'] }
  ];
  const nilai = baca('rate', {});
  function tampilAlbum(i) {
    $$('#albums button').forEach((b, n) => b.classList.toggle('on', n === i));
    const box = $('#lagu'); box.innerHTML = `<h3>${album[i].j} <small>(${album[i].y})</small></h3>`;
    album[i].l.forEach(judul => {
      const key = album[i].j + '|' + judul;
      const t = document.createElement('div'); t.className = 'trk';
      t.innerHTML = `<button>▸ ${judul}</button><div class="bd">Kasih nilai buat lagu ini:<div class="st"></div></div>`;
      const st = t.querySelector('.st');
      const gambar = () => { st.innerHTML = ''; for (let n = 1; n <= 5; n++) {
        const s = document.createElement('span'); s.textContent = '★'; if (n <= (nilai[key] || 0)) s.className = 'f';
        s.addEventListener('click', () => { nilai[key] = n; simpan('rate', nilai); gambar(); toast(`${judul}: ${n}/5`); });
        st.appendChild(s); } };
      gambar();
      t.querySelector('button').addEventListener('click', () => {
        const buka = t.classList.contains('open');
        $$('.trk').forEach(x => x.classList.remove('open'));
        if (!buka) t.classList.add('open');
      });
      box.appendChild(t);
    });
  }
  album.forEach((a, i) => { const b = document.createElement('button'); b.textContent = a.j; b.addEventListener('click', () => tampilAlbum(i)); $('#albums').appendChild(b); });
  tampilAlbum(0);

  // custom player
  const au = $('#au');
  $('#pp').addEventListener('click', () => { au.paused ? au.play().catch(() => toast('Taruh file di assets/audio/preview.mp3')) : au.pause(); });
  au.addEventListener('play', () => $('#pp').textContent = '❚❚');
  au.addEventListener('pause', () => $('#pp').textContent = '▶');
  au.addEventListener('timeupdate', () => $('#bar').value = au.duration ? au.currentTime / au.duration * 100 : 0);
  $('#bar').addEventListener('input', e => { if (au.duration) au.currentTime = e.target.value / 100 * au.duration; });
  $('#vol').addEventListener('input', e => au.volume = e.target.value);
}

//  GALERI: filter + lightbox 
if ($('#gal')) {
  const foto = [
    { f: 'assets/img/galeri-1.jpg', c: 'konser', t: 'Konser Pertama' }, { f: 'assets/img/galeri-2.jpg', c: 'konser', t: 'Konser dan Kerumunan' },
    { f: 'assets/img/galeri-3.jpg', c: 'artwork', t: 'Lukisan Dove' }, { f: 'assets/img/galeri-4.jpg', c: 'artwork', t: 'Baskara Putra' },
    { f: 'assets/img/galeri-5.jpg', c: 'fans', t: 'Hindia dalam Kamisan' }, { f: 'assets/img/galeri-6.jpg', c: 'fans', t: 'Cover Album' },
    { f: 'assets/img/galeri-7.jpg', c: 'konser', t: 'Music Award Japan' }, { f: 'assets/img/galeri-8.jpg', c: 'artwork', t: 'Fanclub' }
  ];
  let aktif = [], idx = 0;
  function buka(i) { idx = (i + aktif.length) % aktif.length; $('#lbi').src = aktif[idx].f; $('#lbi').alt = aktif[idx].t; $('#lbc').textContent = aktif[idx].t; $('#lb').classList.add('on'); }
  function tampilGaleri(k) {
    $$('#fl button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    const g = $('#gal'); g.innerHTML = '';
    aktif = foto.filter(f => k === 'semua' || f.c === k);
    aktif.forEach((f, i) => {
      const fg = document.createElement('figure'); fg.className = 'ph';
      fg.innerHTML = `<img src="${f.f}" alt="${f.t}" onerror="this.remove()"><figcaption>${f.t}</figcaption>`;
      fg.addEventListener('click', () => buka(i)); g.appendChild(fg);
    });
  }
  ['semua', 'konser', 'artwork', 'fans'].forEach(k => { const b = document.createElement('button'); b.textContent = k; b.dataset.k = k; b.addEventListener('click', () => tampilGaleri(k)); $('#fl').appendChild(b); });
  tampilGaleri('semua');
  $('#lbx').addEventListener('click', () => $('#lb').classList.remove('on'));
  $('#lbp').addEventListener('click', () => buka(idx - 1));
  $('#lbn').addEventListener('click', () => buka(idx + 1));
  document.addEventListener('keydown', e => {
    if (!$('#lb').classList.contains('on')) return;
    if (e.key === 'Escape') $('#lb').classList.remove('on');
    if (e.key === 'ArrowLeft') buka(idx - 1);
    if (e.key === 'ArrowRight') buka(idx + 1);
  });
}

//  TOKO: search, filter, sort, keranjang 
if ($('#produk')) {
  const produk = [
    { id: 1, n: 'Jersey Hindia', h: 888000, k: 'pakaian' }, { id: 2, n: 'Black Jacket', h: 919000, k: 'pakaian' },
    { id: 3, n: 'Jersey Lengan Panjang', h: 819000, k: 'pakaian' }, { id: 4, n: 'Celana', h: 719000, k: 'pakaian' },
    { id: 5, n: 'Kalung Hindia', h: 27500, k: 'aksesoris' }, { id: 6, n: 'Kaset Album', h: 235000, k: 'koleksi' }
  ];
  const hitungTotal = () => baca('cart', []).reduce((s, i) => s + produk.find(p => p.id === i.id).h * i.q, 0);
  function tampilProduk() {
    const q = $('#cari').value.toLowerCase(), k = $('#kat').value, u = $('#urut').value;
    const d = produk.filter(p => p.n.toLowerCase().includes(q) && (k === 'semua' || p.k === k));
    if (u === 'murah') d.sort((a, b) => a.h - b.h); else if (u === 'mahal') d.sort((a, b) => b.h - a.h);
    const box = $('#produk'); box.innerHTML = '';
    d.forEach(p => {
      const c = document.createElement('div'); c.className = 'card';
      c.innerHTML = `<div class="ph"><img src="assets/img/produk-${p.id}.jpg" alt="${p.n}" onerror="this.remove()"></div><h3>${p.n}</h3><p>${rp(p.h)}</p>`;
      const b = document.createElement('button'); b.textContent = '+ Keranjang';
      b.addEventListener('click', () => tambah(p.id)); c.appendChild(b); box.appendChild(c);
    });
    if (!d.length) box.textContent = 'Tidak ada barang yang cocok.';
  }
  function tampilKeranjang() {
    const ul = $('#cart'); ul.innerHTML = '';
    baca('cart', []).forEach(i => {
      const li = document.createElement('li'); li.textContent = `${produk.find(p => p.id === i.id).n} ×${i.q} `;
      ['−', '+', '✕'].forEach((s, j) => { const b = document.createElement('button'); b.textContent = s; b.addEventListener('click', () => ubah(i.id, [-1, 1, 0][j])); li.appendChild(b); });
      ul.appendChild(li);
    });
    $('#total').textContent = rp(hitungTotal()); updCart();
  }
  function ubah(id, d) { let c = baca('cart', []); const i = c.find(x => x.id === id); if (d === 0) i.q = 0; else i.q += d; simpan('cart', c.filter(x => x.q > 0)); tampilKeranjang(); }
  function tambah(id) { const c = baca('cart', []); const i = c.find(x => x.id === id); if (i) i.q++; else c.push({ id: id, q: 1 }); simpan('cart', c); tampilKeranjang(); toast('Masuk keranjang'); }
  ['cari', 'kat', 'urut'].forEach(id => $('#' + id).addEventListener('input', tampilProduk));
  $('#bayar').addEventListener('click', () => {
    if (!hitungTotal()) return toast('Keranjang masih kosong');
    if (confirm('Bayar ' + rp(hitungTotal()) + '?')) { simpan('cart', []); tampilKeranjang(); toast('Pesanan dicatat. Terima kasih!'); }
  });
  tampilProduk(); tampilKeranjang();
}

//  MEMBER: daftar, masuk, kartu (localStorage) 
if ($('#fd')) {
  function tampil() {
    const s = baca('sesi', null);
    $('#auth').hidden = !!s; $('#kartu').hidden = !s;
    if (s) { $('#kn').textContent = s.nama; $('#kno').textContent = 'HND-' + String(s.id).padStart(4, '0'); $('#kt').textContent = 'Sejak ' + s.tgl; }
  }
  $$('.tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.tabs button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    $('#fd').hidden = b.dataset.t !== 'fd'; $('#fm').hidden = b.dataset.t !== 'fm';
  }));
  $('#fd').addEventListener('submit', e => {
    e.preventDefault();
    const nama = $('#nm').value.trim(), em = $('#em').value.trim().toLowerCase(), pw = $('#pw').value, fans = baca('fans', []), err = [];
    if (nama === '') err.push('Nama wajib diisi.');
    if (!/^\S+@\S+\.\S+$/.test(em)) err.push('Format email belum benar.');
    if (pw.length < 6) err.push('Password minimal 6 karakter.');
    if (!$('#sj').checked) err.push('Centang persetujuan dulu.');
    if (fans.some(f => f.em === em)) err.push('Email ini sudah terdaftar.');
    $('#e1').innerHTML = err.map(x => `<li>${x}</li>`).join('');
    if (err.length) return;
    const f = { id: fans.length + 1, nama: nama, em: em, pw: pw, tgl: new Date().toLocaleDateString('id-ID') };
    fans.push(f); simpan('fans', fans); simpan('sesi', f); toast('Selamat bergabung, ' + nama); tampil();
  });
  $('#fm').addEventListener('submit', e => {
    e.preventDefault();
    const f = baca('fans', []).find(x => x.em === $('#em2').value.trim().toLowerCase() && x.pw === $('#pw2').value);
    if (!f) { $('#e2').innerHTML = '<li>Email atau password salah.</li>'; return; }
    $('#e2').innerHTML = ''; simpan('sesi', f); toast('Halo lagi, ' + f.nama); tampil();
  });
  $('#keluar').addEventListener('click', () => { localStorage.removeItem('sesi'); toast('Sampai jumpa'); tampil(); });
  tampil();
}
