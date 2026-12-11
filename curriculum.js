/*
 * Kurikulum 30 Hari Belajar HTML — Untuk Umum (Dasar hingga Mahir)
 * Catatan: Identitas pembuat aplikasi hanya berada pada UI aplikasi, bukan di dalam materi.
 */

window.CURRICULUM_WEEKS = [
  { id: 1, name: "Pekan 1: Pondasi & Struktur Dasar" },
  { id: 2, name: "Pekan 2: Teks, Daftar & Navigasi" },
  { id: 3, name: "Pekan 3: Media & Tabel Profesional" },
  { id: 4, name: "Pekan 4: Formulir & HTML5 Mahir" }
];

window.LESSONS = [
  // ==================== PEKAN 1 (HARI 1 - 7) ====================
  {
    id: 1,
    weekId: 1,
    title: "Mengenal HTML, Tag & Elemen",
    subtitle: "Memahami cara kerja HTML sebagai kerangka web serta perbedaan tag berpasangan dan void element.",
    theory: `
      <h3>Apa Itu HTML?</h3>
      <p><strong>HTML</strong> (<em>HyperText Markup Language</em>) adalah bahasa markah yang menyusun struktur seluruh halaman web. Browser membaca kode HTML dari atas ke bawah untuk menampilkan judul, paragraf, gambar, hingga formulir.</p>
      <h3>Anatomi Elemen HTML</h3>
      <ul>
        <li><strong>Tag Pembuka</strong>: misalnya <code>&lt;h1&gt;</code> atau <code>&lt;p&gt;</code>.</li>
        <li><strong>Konten</strong>: teks atau elemen lain di dalamnya.</li>
        <li><strong>Tag Penutup</strong>: diawali garis miring, misalnya <code>&lt;/h1&gt;</code> atau <code>&lt;/p&gt;</code>.</li>
      </ul>
      <p>Ada pula <strong>Void Element</strong> (elemen tunggal tanpa konten dan tanpa tag penutup), seperti <code>&lt;hr&gt;</code> untuk garis pemisah dan <code>&lt;br&gt;</code> untuk pindah baris.</p>
    `,
    anatomy: [
      { code: '<h1>Judul Utama</h1>', desc: 'Elemen berpasangan untuk judul utama halaman.' },
      { code: '<p>Paragraf pembuka.</p>', desc: 'Elemen berpasangan untuk blok teks paragraf.' },
      { code: '<hr>', desc: 'Void element untuk membuat garis pemisah horizontal.' }
    ],
    tip: "Setiap kali menulis tag pembuka, biasakan langsung mengetik tag penutupnya agar tidak ada elemen yang lupa ditutup.",
    starterCode: `<h1>Selamat Datang di Dunia Web</h1>
<p>HTML merupakan kerangka dasar setiap situs web modern.</p>
<hr>
<p>Hari pertama ini kita mulai memahami cara kerja tag pembuka dan penutup.</p>`,
    challenge: {
      title: "Susun Artikel Pengenalan Singkat",
      description: "Lengkapi kode HTML agar menampilkan 1 judul utama <h1>, minimal 3 paragraf <p>, dan minimal 2 garis pemisah <hr> untuk membagi bagian tulisan.",
      checklist: [
        "Memiliki tepat 1 elemen <h1>",
        "Memiliki minimal 3 elemen <p> yang terisi teks",
        "Memiliki minimal 2 elemen <hr>"
      ],
      hint: "Tambahkan <hr> dan <p> baru di bagian paling bawah editor.",
      solution: `<h1>Selamat Datang di Dunia Web</h1>
<p>HTML merupakan kerangka dasar setiap situs web modern.</p>
<hr>
<p>Hari pertama ini kita mulai memahami cara kerja tag pembuka dan penutup.</p>
<hr>
<p>Setelah menguasai HTML, kita dapat melangkah ke CSS dan JavaScript.</p>`,
      validate: ({ doc }) => {
        if (doc.querySelectorAll("h1").length !== 1) return { ok: false, msg: "Pastikan terdapat tepat 1 elemen <h1>." };
        const ps = Array.from(doc.querySelectorAll("p")).filter(p => p.textContent.trim().length > 0);
        if (ps.length < 3) return { ok: false, msg: "Tambahkan hingga minimal 3 paragraf <p> yang berisi teks." };
        if (doc.querySelectorAll("hr").length < 2) return { ok: false, msg: "Tambahkan minimal 2 garis pemisah <hr>." };
        return { ok: true, msg: "Bagus! Anda memahami struktur elemen berpasangan dan void element." };
      }
    },
    quiz: [
      {
        q: "Kepanjangan dari HTML adalah...",
        options: ["HyperText Markup Language", "High Tech Modern Layout", "Hyperlink Text Management"],
        answer: 0,
        explain: "HTML adalah singkatan dari HyperText Markup Language."
      },
      {
        q: "Manakah yang termasuk void element (tidak memiliki tag penutup)?",
        options: ["<p>", "<hr>", "<h1>"],
        answer: 1,
        explain: "<hr> tidak membungkus konten sehingga tidak memiliki tag penutup."
      },
      {
        q: "Bagian yang menandai akhir sebuah elemen paragraf adalah...",
        options: ["<p/>", "</p>", "<end-p>"],
        answer: 1,
        explain: "Tag penutup diawali garis miring sebelum nama tag: </p>."
      }
    ]
  },
  {
    id: 2,
    weekId: 1,
    title: "Atribut HTML & Komentar Kode",
    subtitle: "Memberi informasi tambahan pada tag dengan atribut serta menulis catatan komentar yang bersih.",
    theory: `
      <h3>Mengenal Atribut HTML</h3>
      <p>Atribut adalah pengaturan tambahan yang ditulis di dalam <strong>tag pembuka</strong> dengan pola <code>nama="nilai"</code>.</p>
      <table>
        <thead><tr><th>Atribut Global</th><th>Fungsi</th></tr></thead>
        <tbody>
          <tr><td><code>id="..."</code></td><td>Memberi identitas unik pada satu elemen (tidak boleh kembar di satu halaman).</td></tr>
          <tr><td><code>class="..."</code></td><td>Memberi nama kelompok elemen (boleh dipakai berulang kali).</td></tr>
          <tr><td><code>title="..."</code></td><td>Menampilkan tooltip keterangan saat kursor diarahkan ke elemen.</td></tr>
          <tr><td><code>lang="..."</code></td><td>Menentukan bahasa teks elemen (misal <code>lang="en"</code> untuk istilah asing).</td></tr>
        </tbody>
      </table>
      <h3>Komentar Kode</h3>
      <p>Komentar ditulis dengan <code>&lt;!-- isi catatan --&gt;</code>. Browser tidak menampilkan komentar di layar, namun sangat membantu programmer mendokumentasikan bagian kode.</p>
    `,
    anatomy: [
      { code: '<p id="pembuka" class="teks-utama" title="Info">Halo</p>', desc: 'Satu tag dapat memiliki lebih dari satu atribut yang dipisahkan spasi.' },
      { code: '<!-- Bagian Profil Perusahaan -->', desc: 'Komentar sebagai penanda blok kode.' }
    ],
    tip: "Selalu gunakan tanda kutip ganda (\"...\") untuk nilai atribut agar konsisten dan aman jika nilai mengandung spasi.",
    starterCode: `<!-- Halaman Pengenalan Atribut -->
<h1 id="judul-utama">Profil Studio Kreatif</h1>
<p class="deskripsi">Kami membangun solusi digital yang mudah digunakan.</p>`,
    challenge: {
      title: "Terapkan Beragam Atribut Global & Komentar",
      description: "Lengkapi halaman dengan komentar HTML, tambahkan paragraf baru yang memakai atribut title=\"...\", tambahkan elemen dengan atribut lang=\"en\", dan pastikan semua atribut id bernilai unik.",
      checklist: [
        "Terdapat minimal 2 komentar <!-- ... -->",
        "Ada elemen dengan atribut title=\"...\"",
        "Ada elemen dengan atribut class=\"...\" dan id=\"...\" yang unik",
        "Ada elemen yang memakai atribut lang=\"en\""
      ],
      hint: "Tambahkan <!-- Bagian Kontak --> dan <p title=\"Keterangan\" lang=\"en\">Web Development Studio</p>.",
      solution: `<!-- Halaman Pengenalan Atribut -->
<h1 id="judul-utama">Profil Studio Kreatif</h1>
<p class="deskripsi" title="Ringkasan layanan">Kami membangun solusi digital yang mudah digunakan.</p>
<!-- Slogan berbahasa Inggris -->
<p id="slogan" class="deskripsi" lang="en">Design with clarity and purpose.</p>`,
      validate: ({ raw, doc }) => {
        const comments = raw.match(/<!--[\s\S]*?-->/g) || [];
        if (comments.length < 2) return { ok: false, msg: "Tambahkan minimal 2 komentar HTML <!-- ... -->." };
        if (!doc.querySelector("[title]")) return { ok: false, msg: "Tambahkan atribut title=\"...\" pada salah satu elemen." };
        if (!doc.querySelector("[class]")) return { ok: false, msg: "Pastikan ada elemen dengan atribut class." };
        if (!doc.querySelector('[lang="en"]')) return { ok: false, msg: "Tambahkan elemen dengan atribut lang=\"en\"." };
        const ids = Array.from(doc.querySelectorAll("[id]")).map(e => e.id);
        if (ids.length < 2 || new Set(ids).size !== ids.length) {
          return { ok: false, msg: "Pastikan minimal ada 2 atribut id dan semuanya bernilai unik." };
        }
        return { ok: true, msg: "Sempurna! Penggunaan atribut global dan komentar Anda sudah rapi." };
      }
    },
    quiz: [
      {
        q: "Di manakah atribut HTML harus dituliskan?",
        options: ["Di dalam tag penutup", "Di dalam tag pembuka", "Di luar elemen"],
        answer: 1,
        explain: "Atribut selalu diletakkan di dalam tag pembuka setelah nama tag."
      },
      {
        q: "Atribut manakah yang nilainya TIDAK boleh sama pada dua elemen dalam satu halaman?",
        options: ["class", "id", "title"],
        answer: 1,
        explain: "Atribut id harus unik di seluruh dokumen, sedangkan class dapat dipakai berulang."
      },
      {
        q: "Penulisan komentar HTML yang benar adalah...",
        options: ["// komentar", "/* komentar */", "<!-- komentar -->"],
        answer: 2,
        explain: "HTML menggunakan <!-- dan --> sebagai pembuka dan penutup komentar."
      }
    ]
  },
  {
    id: 3,
    weekId: 1,
    title: "Kerangka Dokumen HTML5",
    subtitle: "Menyusun struktur wajib <!DOCTYPE html>, <html>, <head>, dan <body>.",
    theory: `
      <h3>Struktur Dasar Setiap File HTML</h3>
      <p>Setiap dokumen web profesional wajib memiliki kerangka standar HTML5:</p>
      <ul>
        <li><code>&lt;!DOCTYPE html&gt;</code>: Deklarasi tipe dokumen agar browser berjalan dalam mode standar HTML5.</li>
        <li><code>&lt;html lang="id"&gt;</code>: Elemen akar yang membungkus keseluruhan dokumen.</li>
        <li><code>&lt;head&gt;</code>: Menyimpan informasi dokumen (tidak tampil di layar halaman).</li>
        <li><code>&lt;body&gt;</code>: Menyimpan seluruh konten yang terlihat pengunjung.</li>
      </ul>
    `,
    anatomy: [
      { code: '<!DOCTYPE html>\n<html lang="id">\n  <head>...</head>\n  <body>...</body>\n</html>', desc: 'Hierarki akar dokumen HTML5 yang valid.' }
    ],
    tip: "Jangan menaruh elemen teks tampilan seperti <p> atau <h1> di dalam <head>—taruh selalu di dalam <body>.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <title>Halaman Pertama</title>
</head>
<body>
  <h1>Kerangka Dokumen HTML5</h1>
</body>
</html>`,
    challenge: {
      title: "Bangun Dokumen HTML5 Valid & Lengkap",
      description: "Susun dokumen dengan <!DOCTYPE html>, <html lang=\"id\">, <title> di dalam <head>, serta minimal 1 <h1>, 1 <h2>, dan 2 <p> di dalam <body>.",
      checklist: [
        "Diawali <!DOCTYPE html>",
        "Tag <html> memiliki lang=\"id\"",
        "<head> memiliki <title> yang tidak kosong",
        "<body> berisi <h1>, <h2>, dan minimal 2 <p>"
      ],
      hint: "Tambahkan <h2>Sub-judul</h2> dan dua <p>...</p> di dalam <body>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <title>Portofolio Digital</title>
</head>
<body>
  <h1>Kerangka Dokumen HTML5</h1>
  <h2>Tentang Dokumen Ini</h2>
  <p>Seluruh elemen visual berada di dalam tag body.</p>
  <p>Struktur dokumen yang benar menjamin kompatibilitas lintas browser.</p>
</body>
</html>`,
      validate: ({ raw, doc }) => {
        if (!/<!doctype\s+html>/i.test(raw)) return { ok: false, msg: "Sertakan <!DOCTYPE html> di baris pertama." };
        const html = doc.querySelector("html");
        if (!html || html.getAttribute("lang") !== "id") return { ok: false, msg: "Tag <html> wajib memiliki lang=\"id\"." };
        const title = doc.querySelector("head title");
        if (!title || !title.textContent.trim()) return { ok: false, msg: "Isi tag <title> di dalam <head>." };
        if (!doc.querySelector("body h1") || !doc.querySelector("body h2")) return { ok: false, msg: "Tambahkan <h1> dan <h2> di dalam <body>." };
        if (doc.querySelectorAll("body p").length < 2) return { ok: false, msg: "Tambahkan minimal 2 <p> di dalam <body>." };
        return { ok: true, msg: "Tepat! Kerangka dokumen HTML5 Anda sudah benar sepenuhnya." };
      }
    },
    quiz: [
      {
        q: "Di bagian manakah seluruh konten yang tampil di layar browser diletakkan?",
        options: ["<head>", "<body>", "<title>"],
        answer: 1,
        explain: "Seluruh konten visual halaman ditempatkan di dalam elemen <body>."
      },
      {
        q: "Apa fungsi atribut lang=\"id\" pada tag <html>?",
        options: ["Menerjemahkan halaman otomatis", "Memberi tahu bahasa dokumen bagi browser, SEO, dan screen reader", "Mengubah warna huruf"],
        answer: 1,
        explain: "Atribut lang membantu teknologi bantu dan mesin pencari mengenali bahasa utama halaman."
      },
      {
        q: "Apakah <!DOCTYPE html> memerlukan tag penutup </!DOCTYPE>?",
        options: ["Ya, wajib", "Tidak, karena itu adalah deklarasi dokumen", "Hanya di Chrome"],
        answer: 1,
        explain: "<!DOCTYPE html> adalah deklarasi instruksi untuk browser, bukan elemen HTML."
      }
    ]
  },
  {
    id: 4,
    weekId: 1,
    title: "Metadata Dokumen (<meta> & <title>)",
    subtitle: "Mengatur pengkodean karakter UTF-8, viewport responsif, dan informasi dokumen di dalam <head>.",
    theory: `
      <h3>Peran Penting Tag &lt;meta&gt;</h3>
      <p>Di dalam <code>&lt;head&gt;</code>, kita memasang tag <code>&lt;meta&gt;</code> untuk memberi informasi teknis kepada browser dan mesin pencari:</p>
      <ul>
        <li><code>&lt;meta charset="UTF-8"&gt;</code>: Memastikan huruf aksen, simbol mata uang, hingga emoji tampil sempurna.</li>
        <li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>: Membuat skala tampilan pas di layar ponsel maupun desktop.</li>
        <li><code>&lt;meta name="description" content="..."&gt;</code>: Cuplikan deskripsi halaman di hasil pencarian Google.</li>
        <li><code>&lt;meta name="author" content="..."&gt;</code>: Mencatat nama penulis atau pemilik situs.</li>
      </ul>
    `,
    anatomy: [
      { code: '<meta charset="UTF-8">', desc: 'Standar encoding teks universal.' },
      { code: '<meta name="viewport" content="width=device-width, initial-scale=1.0">', desc: 'Wajib ada untuk desain responsif mobile.' }
    ],
    tip: "Usahakan panjang <title> sekitar 50–60 karakter dan meta description sekitar 120–155 karakter agar tidak terpotong di hasil pencarian.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Katalog Produk Lokal</title>
</head>
<body>
  <h1>Katalog Produk Nusantara</h1>
  <p>Halaman ini siap dikonfigurasi dengan metadata lengkap.</p>
</body>
</html>`,
    challenge: {
      title: "Lengkapi Metadata Standar Produksi",
      description: "Tambahkan di dalam <head>: meta charset=\"UTF-8\", meta viewport, meta description (minimal 20 karakter), dan meta author.",
      checklist: [
        "Terdapat <meta charset=\"UTF-8\">",
        "Terdapat <meta name=\"viewport\" content=\"...\">",
        "Terdapat <meta name=\"description\" content=\"...\"> minimal 20 karakter",
        "Terdapat <meta name=\"author\" content=\"...\">"
      ],
      hint: "Tambahkan tag <meta name=\"viewport\" ...>, <meta name=\"description\" ...>, dan <meta name=\"author\" ...> di dalam <head>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Katalog lengkap produk kerajinan dan kuliner nusantara berkualitas.">
  <meta name="author" content="Tim Redaksi Web">
  <title>Katalog Produk Lokal</title>
</head>
<body>
  <h1>Katalog Produk Nusantara</h1>
  <p>Halaman ini telah dilengkapi metadata standar produksi.</p>
</body>
</html>`,
      validate: ({ doc }) => {
        if (!doc.querySelector('head meta[charset="UTF-8"], head meta[charset="utf-8"]')) {
          return { ok: false, msg: "Tambahkan <meta charset=\"UTF-8\"> di dalam <head>." };
        }
        if (!doc.querySelector('head meta[name="viewport"][content]')) {
          return { ok: false, msg: "Tambahkan <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">." };
        }
        const desc = doc.querySelector('head meta[name="description"]');
        if (!desc || (desc.getAttribute("content") || "").trim().length < 20) {
          return { ok: false, msg: "Tambahkan <meta name=\"description\"> dengan isi minimal 20 karakter." };
        }
        const auth = doc.querySelector('head meta[name="author"]');
        if (!auth || !(auth.getAttribute("content") || "").trim()) {
          return { ok: false, msg: "Tambahkan <meta name=\"author\" content=\"...\">." };
        }
        return { ok: true, msg: "Mantap! Metadata dokumen Anda sudah lengkap dan ramah SEO." };
      }
    },
    quiz: [
      {
        q: "Tag meta manakah yang membuat lebar halaman web menyesuaikan layar ponsel?",
        options: ['<meta charset="UTF-8">', '<meta name="viewport" ...>', '<meta name="author" ...>'],
        answer: 1,
        explain: "Meta viewport mengatur lebar viewport agar sesuai ukuran perangkat."
      },
      {
        q: "Karakter encoding paling direkomendasikan di HTML5 modern adalah...",
        options: ["ASCII", "UTF-8", "ISO-8859"],
        answer: 1,
        explain: "UTF-8 mendukung hampir seluruh sistem penulisan dan simbol di dunia."
      },
      {
        q: "Dimanakah teks isi tag <title> biasanya muncul?",
        options: ["Di tengah halaman web", "Pada tab browser dan bookmark", "Di footer halaman"],
        answer: 1,
        explain: "Isi <title> ditampilkan di tab browser, bookmark, dan judul hasil pencarian."
      }
    ]
  },
  {
    id: 5,
    weekId: 1,
    title: "Hierarki Heading (<h1>–<h6>)",
    subtitle: "Menyusun struktur outline dokumen secara logis dari h1 hingga h6 tanpa melompati level.",
    theory: `
      <h3>6 Tingkat Heading di HTML</h3>
      <p>HTML menyediakan enam tingkat judul: <code>&lt;h1&gt;</code> (tertinggi) hingga <code>&lt;h6&gt;</code> (terendah). Anggap heading seperti <strong>daftar isi buku</strong>:</p>
      <ul>
        <li><code>&lt;h1&gt;</code>: Judul buku / topik utama halaman (gunakan satu saja).</li>
        <li><code>&lt;h2&gt;</code>: Bab utama di dalam halaman.</li>
        <li><code>&lt;h3&gt;</code>: Sub-bab di bawah <code>&lt;h2&gt;</code>, dan seterusnya hingga <code>&lt;h6&gt;</code>.</li>
      </ul>
      <p>Hindari memilih tag heading hanya karena ukuran hurufnya—ukuran dapat diatur kemudian dengan CSS, sedangkan hierarki tidak boleh melompat (misal dari <code>&lt;h1&gt;</code> langsung ke <code>&lt;h4&gt;</code>).</p>
    `,
    anatomy: [
      { code: '<h1>Panduan Karier Digital</h1>\n<h2>1. Keterampilan Dasar</h2>\n<h3>1.1 Literasi Web</h3>', desc: 'Urutan level heading berurutan: 1 -> 2 -> 3.' }
    ],
    tip: "Gunakan tab 'Struktur Tag' di sebelah kanan untuk memeriksa susunan heading Anda.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Struktur Heading</title>
</head>
<body>
  <h1>Panduan Pengembangan Web</h1>
  <h2>Bab 1: Fondasi</h2>
  <p>Memahami dasar cara kerja situs web.</p>
</body>
</html>`,
    challenge: {
      title: "Bangun Outline Artikel Bertingkat (h1 sampai h4)",
      description: "Susun dokumen dengan tepat 1 <h1>, minimal 2 <h2>, minimal 2 <h3>, dan minimal 1 <h4> secara berurutan disertai paragraf penjelasan di setiap bagian.",
      checklist: [
        "Tepat 1 elemen <h1>",
        "Minimal 2 elemen <h2>",
        "Minimal 2 elemen <h3>",
        "Minimal 1 elemen <h4>",
        "Minimal 4 elemen <p>"
      ],
      hint: "Tambahkan sub-bab <h3> dan rincian <h4> di bawah <h2>, lalu tambah <h2>Bab 2</h2> beserta sub-bagiannya.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Struktur Heading</title>
</head>
<body>
  <h1>Panduan Pengembangan Web</h1>
  <h2>Bab 1: Fondasi</h2>
  <p>Memahami dasar cara kerja situs web.</p>
  <h3>1.1 Peran HTML</h3>
  <p>HTML membentuk kerangka konten dokumen.</p>
  <h4>1.1.1 Elemen Semantik</h4>
  <p>Memberikan makna jelas pada setiap blok halaman.</p>
  <h2>Bab 2: Praktik Terbaik</h2>
  <p>Menulis kode yang bersih dan mudah dipelihara.</p>
  <h3>2.1 Validasi Dokumen</h3>
  <p>Memastikan tag terbuka dan tertutup secara rapi.</p>
</body>
</html>`,
      validate: ({ doc }) => {
        if (doc.querySelectorAll("h1").length !== 1) return { ok: false, msg: "Gunakan tepat 1 tag <h1>." };
        if (doc.querySelectorAll("h2").length < 2) return { ok: false, msg: "Tambahkan minimal 2 bab dengan <h2>." };
        if (doc.querySelectorAll("h3").length < 2) return { ok: false, msg: "Tambahkan minimal 2 sub-bab dengan <h3>." };
        if (doc.querySelectorAll("h4").length < 1) return { ok: false, msg: "Tambahkan minimal 1 rincian bagian dengan <h4>." };
        if (doc.querySelectorAll("p").length < 4) return { ok: false, msg: "Tambahkan minimal 4 paragraf <p>." };
        return { ok: true, msg: "Bagus sekali! Struktur outline heading Anda sangat teratur." };
      }
    },
    quiz: [
      {
        q: "Berapa banyak tingkatan heading yang tersedia di HTML?",
        options: ["4 tingkat (h1–h4)", "6 tingkat (h1–h6)", "10 tingkat (h1–h10)"],
        answer: 1,
        explain: "HTML menyediakan enam tingkat heading, yaitu <h1> sampai <h6>."
      },
      {
        q: "Mengapa kita tidak boleh melompat dari <h1> langsung ke <h4>?",
        options: ["Browser tidak bisa menampilkan h4", "Merusak struktur outline bagi pembaca layar & aksesibilitas", "Membuat ukuran file sangat besar"],
        answer: 1,
        explain: "Pengguna pembaca layar sering bernavigasi antar heading secara berurutan."
      },
      {
        q: "Tujuan utama memilih tag <h2> dibanding <h3> adalah...",
        options: ["Menentukan tingkat kepentingan struktur dokumen", "Memberi warna biru pada teks", "Membuat teks rata tengah"],
        answer: 0,
        explain: "Tag HTML menandai struktur makna, bukan sekadar gaya tampilan."
      }
    ]
  },
  {
    id: 6,
    weekId: 1,
    title: "Paragraf, Baris Baru & Entitas HTML",
    subtitle: "Mengelola whitespace, pemisah topik (<hr>), pindah baris (<br>), serta simbol entitas (&copy;, &lt;, &amp;).",
    theory: `
      <h3>Whitespace Collapsing di HTML</h3>
      <p>Spasi berulang dan tombol Enter di dalam kode HTML otomatis diringkas browser menjadi satu spasi tunggal. Jika memang perlu pindah baris di dalam satu paragraf (misalnya alamat kantor atau bait puisi), pakai <code>&lt;br&gt;</code>.</p>
      <h3>Entitas Karakter HTML</h3>
      <p>Karakter seperti <code>&lt;</code> dan <code>&gt;</code> dipakai untuk menulis tag. Untuk menampilkannya sebagai teks biasa atau menampilkan simbol khusus, gunakan <strong>HTML Entities</strong>:</p>
      <table>
        <thead><tr><th>Entitas</th><th>Tampilan</th><th>Keterangan</th></tr></thead>
        <tbody>
          <tr><td><code>&amp;lt;</code> &amp; <code>&amp;gt;</code></td><td>&lt; dan &gt;</td><td>Kurung sudut agar tidak dikira tag HTML</td></tr>
          <tr><td><code>&amp;amp;</code></td><td>&amp;</td><td>Simbol ampersand (&amp;)</td></tr>
          <tr><td><code>&amp;copy;</code></td><td>&copy;</td><td>Simbol hak cipta (Copyright)</td></tr>
          <tr><td><code>&amp;reg;</code> &amp; <code>&amp;trade;</code></td><td>&reg; dan &trade;</td><td>Merek terdaftar dan dagang</td></tr>
          <tr><td><code>&amp;nbsp;</code></td><td>(spasi)</td><td>Spasi anti-putus antar dua kata</td></tr>
        </tbody>
      </table>
    `,
    anatomy: [
      { code: 'Gunakan &lt;p&gt; untuk paragraf.', desc: 'Menampilkan teks <p> secara harfiah di layar tanpa dianggap tag.' },
      { code: '<p>Jl. Sudirman Kav. 10<br>Jakarta Pusat 10220</p>', desc: 'Alamat dua baris di dalam satu elemen paragraf.' }
    ],
    tip: "Gunakan &amp; setiap kali menulis tanda '&' di dalam teks HTML seperti 'Riset &amp; Pengembangan'.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Paragraf &amp; Entitas</title>
</head>
<body>
  <h1>Catatan Teknis &amp; Alamat</h1>
  <p>Untuk membuat paragraf di HTML, kita menuliskan tag pembuka dan penutup.</p>
  <hr>
  <p>Kantor Pusat:<br>Jl. Gatot Subroto No. 45<br>Bandung</p>
</body>
</html>`,
    challenge: {
      title: "Tampilkan Simbol Tag HTML & Hak Cipta dengan Entitas",
      description: "Tambahkan paragraf baru yang menampilkan contoh penulisan tag secara harfiah memakai entitas &lt; dan &gt; (misal &lt;h1&gt;), serta buat bagian bawah berisi simbol hak cipta &copy; dan tahun.",
      checklist: [
        "Menggunakan entitas &amp; (di dalam kode sumber)",
        "Menggunakan entitas &lt; dan &gt; untuk menampilkan teks tag",
        "Menggunakan entitas &copy;",
        "Menggunakan minimal 2 tag <br> dan 1 <hr>"
      ],
      hint: "Tambahkan <p>Contoh tag judul adalah &lt;h1&gt;Judul&lt;/h1&gt;.</p> dan <p>&copy; 2026 Hak Cipta Dilindungi.</p>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Paragraf &amp; Entitas</title>
</head>
<body>
  <h1>Catatan Teknis &amp; Alamat</h1>
  <p>Contoh penulisan tag judul utama adalah &lt;h1&gt;Judul&lt;/h1&gt;.</p>
  <hr>
  <p>Kantor Pusat:<br>Jl. Gatot Subroto No. 45<br>Bandung</p>
  <p>&copy; 2026 Divisi Riset &amp; Teknologi.</p>
</body>
</html>`,
      validate: ({ raw, doc }) => {
        if (!raw.includes("&lt;") || !raw.includes("&gt;")) {
          return { ok: false, msg: "Gunakan entitas &lt; dan &gt; pada kode HTML untuk menampilkan simbol kurung sudut." };
        }
        if (!raw.includes("&copy;")) return { ok: false, msg: "Tambahkan simbol hak cipta menggunakan entitas &copy;." };
        if (!raw.includes("&amp;")) return { ok: false, msg: "Gunakan entitas &amp; untuk simbol ampersand." };
        if (doc.querySelectorAll("br").length < 2 || doc.querySelectorAll("hr").length < 1) {
          return { ok: false, msg: "Pastikan terdapat minimal 2 <br> dan 1 <hr>." };
        }
        return { ok: true, msg: "Tepat sekali! Entitas karakter dan pengaturan baris Anda sudah akurat." };
      }
    },
    quiz: [
      {
        q: "Bagaimana cara menampilkan tulisan '<h1>' sebagai teks biasa di halaman web?",
        options: ["Langsung menulis <h1>", "Menulis &lt;h1&gt;", "Menulis [h1]"],
        answer: 1,
        explain: "Entitas &lt; (<) dan &gt; (>) mencegah browser menafsirkannya sebagai tag HTML."
      },
      {
        q: "Entitas HTML untuk menampilkan simbol hak cipta (©) adalah...",
        options: ["&right;", "&copy;", "&c;"],
        answer: 1,
        explain: "&copy; menghasilkan karakter hak cipta ©."
      },
      {
        q: "Kapan tag <br> tepat digunakan?",
        options: ["Untuk memberi jarak besar antar bagian bab", "Untuk pindah baris yang bermakna seperti alamat atau lirik", "Menggantikan semua tag <p>"],
        answer: 1,
        explain: "Gunakan <br> hanya untuk pemecahan baris di dalam satu blok konten seperti alamat atau puisi."
      }
    ]
  },
  {
    id: 7,
    weekId: 1,
    title: "Proyek Pekan 1: Halaman Profil Diri",
    subtitle: "Evaluasi mingguan menggabungkan seluruh fondasi struktur dokumen HTML5.",
    theory: `
      <h3>Tantangan Mingguan Pertama</h3>
      <p>Pada akhir pekan pertama ini, saatnya merangkai semua materi Hari 1–6 menjadi sebuah halaman <strong>Profil Profesional Singkat</strong>.</p>
      <p>Pastikan dokumen memiliki:</p>
      <ul>
        <li>Kerangka HTML5 lengkap (<code>&lt;!DOCTYPE html&gt;</code>, <code>lang="id"</code>, metadata <code>charset</code>, <code>viewport</code>, <code>description</code>, <code>&lt;title&gt;</code>).</li>
        <li>Hierarki heading runtut dari <code>&lt;h1&gt;</code> hingga <code>&lt;h3&gt;</code>.</li>
        <li>Paragraf biografi, pemisah <code>&lt;hr&gt;</code>, alamat dengan <code>&lt;br&gt;</code>, serta simbol <code>&copy;</code>.</li>
      </ul>
    `,
    anatomy: [
      { code: '<h1>Nama Lengkap</h1>\n<h2>Ringkasan Profil</h2>\n<h2>Pengalaman &amp; Keahlian</h2>', desc: 'Struktur halaman profil pribadi yang bersih.' }
    ],
    tip: "Gunakan komentar HTML untuk memisahkan bagian Profil, Keahlian, dan Kontak agar kode mudah dibaca.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Profesional</title>
</head>
<body>
  <h1>Raka Pratama</h1>
  <p>Pengembang Web Pemula</p>
</body>
</html>`,
    challenge: {
      title: "Bangun Halaman Profil Profesional Lengkap",
      description: "Lengkapi halaman profil diri di atas agar memiliki meta description, 1 <h1>, minimal 2 <h2>, minimal 1 <h3>, minimal 3 <p>, minimal 1 <hr>, minimal 1 <br>, serta entitas &copy;.",
      checklist: [
        "Dokumen HTML5 lengkap dengan meta charset, viewport, dan description",
        "Memiliki 1 <h1>, minimal 2 <h2>, dan minimal 1 <h3>",
        "Memiliki minimal 3 <p> yang informatif",
        "Menggunakan <hr>, <br>, komentar <!-- ... -->, dan entitas &copy;"
      ],
      hint: "Tambahkan bagian <h2>Tentang Saya</h2>, <h2>Keahlian</h2> dengan <h3>Bidang Utama</h3>, bagian kontak memakai <br>, lalu penutup memakai &copy;.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Halaman profil profesional Raka Pratama, pengembang web berbasis HTML5.">
  <title>Profil Profesional - Raka Pratama</title>
</head>
<body>
  <!-- Bagian Judul Utama -->
  <h1>Raka Pratama</h1>
  <p>Pengembang Web &amp; Desainer Antarmuka</p>
  <hr>

  <!-- Bagian Biografi -->
  <h2>Tentang Saya</h2>
  <p>Saya mempelajari struktur web secara mendalam mulai dari HTML5 modern.</p>

  <h2>Keahlian</h2>
  <h3>Pengembangan Frontend Dasar</h3>
  <p>Menyusun dokumen web yang terstruktur, cepat, dan mudah diakses.</p>
  <hr>

  <!-- Bagian Kontak & Hak Cipta -->
  <p>Domisili:<br>Yogyakarta, Indonesia</p>
  <p>&copy; 2026 Raka Pratama.</p>
</body>
</html>`,
      validate: ({ raw, doc }) => {
        if (!/<!doctype\s+html>/i.test(raw)) return { ok: false, msg: "Tambahkan <!DOCTYPE html>." };
        if (!doc.querySelector('head meta[name="description"]')) return { ok: false, msg: "Tambahkan <meta name=\"description\"> di dalam <head>." };
        if (doc.querySelectorAll("h1").length !== 1) return { ok: false, msg: "Gunakan tepat 1 elemen <h1>." };
        if (doc.querySelectorAll("h2").length < 2) return { ok: false, msg: "Tambahkan minimal 2 bagian <h2>." };
        if (doc.querySelectorAll("h3").length < 1) return { ok: false, msg: "Tambahkan minimal 1 sub-bagian <h3>." };
        if (doc.querySelectorAll("p").length < 3) return { ok: false, msg: "Tambahkan minimal 3 paragraf <p>." };
        if (!doc.querySelector("hr") || !doc.querySelector("br")) return { ok: false, msg: "Gunakan <hr> dan <br> di dalam konten." };
        if (!raw.includes("&copy;") || !/<!--[\s\S]*?-->/.test(raw)) return { ok: false, msg: "Tambahkan entitas &copy; dan minimal 1 komentar HTML." };
        return { ok: true, msg: "Selamat! Proyek Pekan 1 berhasil diselesaikan dengan sangat baik." };
      }
    },
    quiz: [
      {
        q: "Manakah urutan struktur terluar dokumen HTML5 yang tepat?",
        options: ["<!DOCTYPE html> -> <html> -> <head> & <body>", "<html> -> <!DOCTYPE html> -> <body>", "<head> -> <html> -> <body>"],
        answer: 0,
        explain: "Deklarasi DOCTYPE berada paling atas, diikuti elemen akar <html> yang memuat <head> dan <body>."
      },
      {
        q: "Tag <meta name='description'> berfungsi untuk...",
        options: ["Menampilkan teks di bagian bawah halaman", "Memberikan ringkasan halaman untuk mesin pencari", "Mengganti tag <h1>"],
        answer: 1,
        explain: "Mesin pencari memakai meta description sebagai cuplikan deskripsi di halaman hasil pencarian."
      },
      {
        q: "Komentar kode di HTML bermanfaat karena...",
        options: ["Membuat halaman dimuat lebih cepat 10x", "Membantu dokumentasi bagian kode bagi programmer", "Menambah peringkat SEO otomatis"],
        answer: 1,
        explain: "Komentar membuat kode panjang lebih mudah dipahami saat ditinjau ulang."
      }
    ]
  },

  // ==================== PEKAN 2 (HARI 8 - 14) ====================
  {
    id: 8,
    weekId: 2,
    title: "Teks Semantik (<strong>, <em>, <mark>, <small>)",
    subtitle: "Menekankan makna kalimat dengan tepat, bukan sekadar menebalkan atau memiringkan huruf.",
    theory: `
      <h3>Pentingnya Semantik pada Teks</h3>
      <p>HTML menyediakan tag yang terlihat serupa secara visual tetapi berbeda makna:</p>
      <ul>
        <li><code>&lt;strong&gt;</code>: Menandakan informasi <strong>sangat penting atau mendesak</strong> (berbeda dengan <code>&lt;b&gt;</code> yang sekadar gaya tebal).</li>
        <li><code>&lt;em&gt;</code>: Memberi <em>penekanan intonasi</em> kalimat (berbeda dengan <code>&lt;i&gt;</code> yang cocok untuk istilah asing/nama kapal).</li>
        <li><code>&lt;mark&gt;</code>: Menyorot kata kunci relevan seperti stabilo kuning.</li>
        <li><code>&lt;small&gt;</code>: Catatan kecil di samping teks utama seperti ketentuan layanan atau hak cipta.</li>
      </ul>
    `,
    anatomy: [
      { code: '<p><strong>Peringatan:</strong> Batas pengumpulan berkas adalah <mark>hari Jumat</mark>.</p>', desc: 'Menekankan urgensi dengan <strong> dan menyorot tenggat dengan <mark>.' },
      { code: '<p><small>*Syarat dan ketentuan berlaku.</small></p>', desc: 'Menampilkan catatan kaki berukuran kecil secara semantik.' }
    ],
    tip: "Ubah cara berpikir dari 'Saya ingin huruf tebal' menjadi 'Teks ini penting secara makna' -> pakai <strong>.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Teks Semantik HTML</title>
</head>
<body>
  <h1>Pengumuman Layanan Publik</h1>
  <p>Pemeliharaan sistem akan dilakukan pada akhir pekan ini.</p>
</body>
</html>`,
    challenge: {
      title: "Format Pengumuman Resmi Secara Semantik",
      description: "Ubah dan lengkapi pengumuman agar memuat <strong> untuk peringatan penting, <em> untuk penekanan kata, <mark> untuk tanggal/jam penting, <i> untuk istilah asing, dan <small> untuk catatan tambahan.",
      checklist: [
        "Menggunakan tag <strong>",
        "Menggunakan tag <em>",
        "Menggunakan tag <mark>",
        "Menggunakan tag <i> dan <small>"
      ],
      hint: "Contoh: <p><strong>Penting:</strong> Proses <i>maintenance</i> berlangsung <mark>Minggu, 01.00 WIB</mark>. Harap <em>simpan pekerjaan Anda</em>.</p><p><small>Catatan: Layanan kembali normal pukul 04.00.</small></p>",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Teks Semantik HTML</title>
</head>
<body>
  <h1>Pengumuman Layanan Publik</h1>
  <p><strong>Perhatian:</strong> Pembaruan server (<i>scheduled maintenance</i>) akan dimulai pada <mark>Sabtu, 22.00 WIB</mark>.</p>
  <p>Pengguna dimohon untuk <em>segera menyimpan seluruh dokumen</em> sebelum jadwal tersebut.</p>
  <p><small>*Layanan akan kembali aktif secara bertahap dalam 2 jam.</small></p>
</body>
</html>`,
      validate: ({ doc }) => {
        for (const t of ["strong", "em", "mark", "i", "small"]) {
          if (!doc.querySelector(t)) return { ok: false, msg: `Tag <${t}> belum digunakan.` };
        }
        return { ok: true, msg: "Luar biasa! Anda sudah mampu memilih tag format teks sesuai maknanya." };
      }
    },
    quiz: [
      {
        q: "Tag yang paling tepat untuk menyorot kata hasil pencarian seperti stabilo adalah...",
        options: ["<strong>", "<mark>", "<small>"],
        answer: 1,
        explain: "<mark> digunakan untuk menandai teks yang relevan atau perlu disorot."
      },
      {
        q: "Untuk menuliskan istilah teknis berbahasa asing di tengah kalimat bahasa Indonesia, tag yang sesuai adalah...",
        options: ["<i>", "<u>", "<small>"],
        answer: 0,
        explain: "<i> cocok untuk istilah asing, nama ilmiah, atau pikiran batin tanpa penekanan intonasi."
      },
      {
        q: "Kegunaan utama tag <small> dalam HTML5 adalah...",
        options: ["Memperkecil seluruh judul", "Menampilkan catatan sampingan, ketentuan, atau hak cipta", "Menyembunyikan teks"],
        answer: 1,
        explain: "<small> merepresentasikan fine print seperti catatan kaki atau klausul hukum."
      }
    ]
  },
  {
    id: 9,
    weekId: 2,
    title: "Riwayat Teks, Rumus & Kutipan",
    subtitle: "Menggunakan <del>, <ins>, <sub>, <sup>, <blockquote>, <q>, dan <cite>.",
    theory: `
      <h3>Perubahan Harga &amp; Revisi Dokumen</h3>
      <p><code>&lt;del&gt;</code> menandai teks yang dihapus/dicoret, sedangkan <code>&lt;ins&gt;</code> menandai teks pengganti yang baru disisipkan.</p>
      <h3>Rumus Ilmiah &amp; Matematika</h3>
      <p><code>&lt;sub&gt;</code> menurunkan karakter (seperti H<sub>2</sub>O, CO<sub>2</sub>) dan <code>&lt;sup&gt;</code> menaikkan karakter (seperti m<sup>2</sup>, 2<sup>8</sup>).</p>
      <h3>Kutipan Panjang &amp; Pendek</h3>
      <ul>
        <li><code>&lt;blockquote cite="..."&gt;</code>: Kutipan blok panjang yang terpisah dari paragraf.</li>
        <li><code>&lt;q&gt;</code>: Kutipan pendek di dalam paragraf (otomatis diberi tanda kutip oleh browser).</li>
        <li><code>&lt;cite&gt;</code>: Menandai judul karya, buku, atau nama sumber kutipan.</li>
      </ul>
    `,
    anatomy: [
      { code: '<p>Harga: <del>Rp250.000</del> <ins>Rp175.000</ins></p>', desc: 'Menampilkan harga lama yang dicoret dan harga baru.' },
      { code: '<blockquote><p>Kualitas bukanlah kebetulan.</p><footer>— <cite>Buku Desain Web</cite></footer></blockquote>', desc: 'Kutipan blok disertai sumber karya.' }
    ],
    tip: "Tag <cite> ditujukan untuk judul karya (buku, film, artikel), bukan sekadar nama orang biasa.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Rumus &amp; Kutipan HTML</title>
</head>
<body>
  <h1>Katalog &amp; Referensi Ilmiah</h1>
  <p>Promo Paket Belajar: Rp300.000 menjadi Rp199.000.</p>
</body>
</html>`,
    challenge: {
      title: "Susun Katalog Revisi, Rumus & Kutipan",
      description: "Lengkapi halaman agar memuat <del> dan <ins> untuk harga promo, <sub> dan <sup> untuk rumus sains/matematika, serta <blockquote> (dengan <cite>) dan <q>.",
      checklist: [
        "Memakai <del> dan <ins>",
        "Memakai <sub> dan <sup>",
        "Memakai <blockquote> dan <cite>",
        "Memakai <q> di dalam sebuah paragraf"
      ],
      hint: "Tambahkan paragraf berisi H<sub>2</sub>O serta luas 100 m<sup>2</sup>, dan tambahkan <blockquote>...<cite>...</cite></blockquote>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Rumus &amp; Kutipan HTML</title>
</head>
<body>
  <h1>Katalog &amp; Referensi Ilmiah</h1>
  <p>Promo Paket Belajar: <del>Rp300.000</del> menjadi <ins>Rp199.000</ins>.</p>
  <p>Catatan Sains: Molekul air adalah H<sub>2</sub>O dan luas ruangan 50 m<sup>2</sup>.</p>
  <p>Seperti tertulis di modul: <q>Kesederhanaan adalah kunci kejelasan.</q></p>
  <blockquote cite="https://contoh.org">
    <p>Desain yang baik membuat informasi kompleks mudah dipahami siapa saja.</p>
    <cite>Prinsip Arsitektur Informasi</cite>
  </blockquote>
</body>
</html>`,
      validate: ({ doc }) => {
        for (const t of ["del", "ins", "sub", "sup", "blockquote", "cite", "q"]) {
          if (!doc.querySelector(t)) return { ok: false, msg: `Elemen <${t}> belum ditemukan.` };
        }
        return { ok: true, msg: "Hebat! Semua tag riwayat revisi, rumus, dan kutipan sudah tepat." };
      }
    },
    quiz: [
      {
        q: "Tag yang tepat untuk menuliskan lambang kimia CO₂ adalah...",
        options: ["CO<sup>2</sup>", "CO<sub>2</sub>", "CO<small>2</small>"],
        answer: 1,
        explain: "<sub> menempatkan angka 2 sedikit di bawah garis dasar teks."
      },
      {
        q: "Perbedaan <blockquote> dan <q> adalah...",
        options: ["<blockquote> untuk kutipan blok panjang, <q> untuk kutipan singkat di dalam kalimat", "<blockquote> hanya untuk angka", "<q> tidak menampilkan tanda kutip"],
        answer: 0,
        explain: "<q> dipakai inline dan otomatis diberi tanda petik, sedangkan <blockquote> untuk blok kutipan tersendiri."
      },
      {
        q: "Pasangan tag untuk menandai teks yang dihapus dan teks pengganti yang baru adalah...",
        options: ["<remove> dan <add>", "<del> dan <ins>", "<cut> dan <paste>"],
        answer: 1,
        explain: "<del> (deleted) dan <ins> (inserted) merepresentasikan riwayat penyuntingan dokumen."
      }
    ]
  },
  {
    id: 10,
    weekId: 2,
    title: "Teks Teknis (<code>, <pre>, <kbd>, <abbr>)",
    subtitle: "Menampilkan potongan kode, teks berformat tetap, tombol keyboard, dan singkatan.",
    theory: `
      <h3>Menulis Dokumentasi Teknis di HTML</h3>
      <p>Jika Anda membuat blog tutorial atau dokumentasi kantor, gunakan empat tag ini:</p>
      <ul>
        <li><code>&lt;code&gt;</code>: Potongan kode program sebaris, misal <code>&lt;code&gt;npm start&lt;/code&gt;</code>.</li>
        <li><code>&lt;pre&gt;</code>: <em>Preformatted text</em>—mempertahankan spasi dan Enter apa adanya (sering membungkus <code>&lt;code&gt;</code> untuk blok kode multi-baris).</li>
        <li><code>&lt;kbd&gt;</code>: Menandai tombol keyboard yang harus ditekan pengguna, misal <kbd>Ctrl</kbd> + <kbd>S</kbd>.</li>
        <li><code>&lt;abbr title="..."&gt;</code>: Menandai singkatan dan kepanjangannya saat kursor diarahkan.</li>
      </ul>
    `,
    anatomy: [
      { code: '<pre><code>Baris 1\n  Baris 2 menjorok</code></pre>', desc: 'Menjaga indentasi spasi kode tetap utuh.' },
      { code: '<p>Tekan <kbd>Ctrl</kbd> + <kbd>Enter</kbd> untuk menjalankan.</p>', desc: 'Menandai pintasan keyboard.' }
    ],
    tip: "Tag <abbr title=\"HyperText Markup Language\">HTML</abbr> sangat berguna untuk dokumen publik agar pembaca awam tahu arti singkatan.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Dokumentasi Teknis HTML</title>
</head>
<body>
  <h1>Panduan Singkat Penggunaan Editor</h1>
  <p>Bahasa web dasar dimulai dari HTML.</p>
</body>
</html>`,
    challenge: {
      title: "Buat Bagian Dokumentasi & Pintasan Keyboard",
      description: "Lengkapi halaman dengan <abbr title=\"...\"> untuk singkatan, instruksi tombol menggunakan minimal 2 <kbd>, potongan perintah dengan <code>, dan blok kode multi-baris menggunakan <pre><code>...</code></pre>.",
      checklist: [
        "Memiliki <abbr title=\"...\">",
        "Memiliki minimal 2 tag <kbd>",
        "Memiliki <pre> yang membungkus <code>",
        "Menampilkan contoh kode dengan entitas &lt; &gt; di dalam <code>"
      ],
      hint: "Tambahkan <p>Simpan file dengan <kbd>Ctrl</kbd> + <kbd>S</kbd>.</p> dan <pre><code>&lt;h1&gt;Halo&lt;/h1&gt;\n&lt;p&gt;Dunia&lt;/p&gt;</code></pre>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Dokumentasi Teknis HTML</title>
</head>
<body>
  <h1>Panduan Singkat Penggunaan Editor</h1>
  <p>Dokumen ini disusun menggunakan <abbr title="HyperText Markup Language">HTML</abbr>.</p>
  <p>Tekan <kbd>Ctrl</kbd> + <kbd>S</kbd> untuk menyimpan berkas <code>index.html</code>.</p>
  <h2>Contoh Blok Kode</h2>
  <pre><code>&lt;article&gt;
  &lt;h2&gt;Judul Artikel&lt;/h2&gt;
  &lt;p&gt;Isi artikel.&lt;/p&gt;
&lt;/article&gt;</code></pre>
</body>
</html>`,
      validate: ({ doc }) => {
        const abbr = doc.querySelector("abbr[title]");
        if (!abbr || !(abbr.getAttribute("title") || "").trim()) return { ok: false, msg: "Tambahkan tag <abbr title=\"...\"> dengan kepanjangan singkatan." };
        if (doc.querySelectorAll("kbd").length < 2) return { ok: false, msg: "Tambahkan minimal 2 tombol pintasan menggunakan <kbd>." };
        if (!doc.querySelector("pre code")) return { ok: false, msg: "Buat blok kode dengan <pre> yang membungkus <code>." };
        return { ok: true, msg: "Mantap! Dokumentasi teknis Anda tersusun layaknya situs referensi resmi." };
      }
    },
    quiz: [
      {
        q: "Tag apa yang dipakai agar spasi dan baris baru di dalam teks tetap tampil persis seperti aslinya?",
        options: ["<p>", "<pre>", "<code>"],
        answer: 1,
        explain: "<pre> (preformatted text) mempertahankan seluruh spasi dan jeda baris."
      },
      {
        q: "Untuk menandai tombol keyboard seperti Esc atau Enter di artikel tutorial, gunakan tag...",
        options: ["<key>", "<kbd>", "<btn>"],
        answer: 1,
        explain: "<kbd> (keyboard input) adalah tag standar HTML untuk tombol/input pengguna."
      },
      {
        q: "Atribut wajib pada tag <abbr> untuk menjelaskan kepanjangan singkatan adalah...",
        options: ["alt", "title", "desc"],
        answer: 1,
        explain: "Atribut title pada <abbr> memunculkan penjelasan singkatan saat pointer diarahkan."
      }
    ]
  },
  {
    id: 11,
    weekId: 2,
    title: "Daftar Tak Berurutan (<ul>) & Nested List",
    subtitle: "Membuat daftar poin dan sub-daftar bertingkat dengan struktur bersarang yang valid.",
    theory: `
      <h3>Unordered List (&lt;ul&gt;)</h3>
      <p>Gunakan <code>&lt;ul&gt;</code> untuk daftar item yang urutannya tidak harus bernomor (seperti fitur produk, daftar belanja, atau menu navigasi). Setiap butirnya wajib dibungkus <code>&lt;li&gt;</code>.</p>
      <h3>Daftar Bersarang (Nested List)</h3>
      <p>Untuk membuat sub-poin di dalam suatu item, letakkan <code>&lt;ul&gt;</code> baru <strong>di dalam tag <code>&lt;li&gt;</code> induknya</strong>, bukan sejajar di luar <code>&lt;li&gt;</code>.</p>
    `,
    anatomy: [
      { code: '<ul>\n  <li>Elektronik\n    <ul>\n      <li>Laptop</li>\n      <li>Monitor</li>\n    </ul>\n  </li>\n</ul>', desc: 'Sub-daftar berada di dalam <li> Elektronik.' }
    ],
    tip: "Ingat: di dalam <ul> hanya boleh ada anak langsung berupa <li>—elemen lain ditaruh di dalam <li>.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Daftar &amp; Sub-Daftar</title>
</head>
<body>
  <h1>Daftar Kebutuhan Proyek Web</h1>
  <ul>
    <li>Perencanaan Konten</li>
    <li>Penyusunan Struktur HTML</li>
  </ul>
</body>
</html>`,
    challenge: {
      title: "Buat Daftar Kategori Bertingkat (2 Level)",
      description: "Tambahkan minimal 3 item utama di dalam <ul>, dan buat minimal 2 di antaranya memiliki sub-daftar bersarang (<ul> di dalam <li>) dengan minimal 2 sub-item per kategori.",
      checklist: [
        "Daftar utama <ul> memiliki minimal 3 <li>",
        "Minimal 2 <li> memiliki sub-daftar <ul> di dalamnya",
        "Setiap sub-daftar memiliki minimal 2 <li>"
      ],
      hint: "Masukkan <ul><li>Sub A</li><li>Sub B</li></ul> sebelum menutup </li> item utama.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Daftar &amp; Sub-Daftar</title>
</head>
<body>
  <h1>Daftar Kebutuhan Proyek Web</h1>
  <ul>
    <li>Perencanaan Konten
      <ul>
        <li>Riset Audiens</li>
        <li>Peta Situs</li>
      </ul>
    </li>
    <li>Penyusunan Struktur HTML
      <ul>
        <li>Kerangka Semantik</li>
        <li>Formulir &amp; Tabel</li>
      </ul>
    </li>
    <li>Pengujian Lintas Perangkat</li>
  </ul>
</body>
</html>`,
      validate: ({ doc }) => {
        const topUl = doc.querySelector("body > ul");
        if (!topUl) return { ok: false, msg: "Pastikan ada daftar utama <ul> di dalam <body>." };
        const topLis = Array.from(topUl.children).filter(el => el.tagName === "LI");
        if (topLis.length < 3) return { ok: false, msg: "Daftar utama harus memiliki minimal 3 <li>." };
        const nestedUls = Array.from(doc.querySelectorAll("li > ul"));
        if (nestedUls.length < 2) return { ok: false, msg: "Minimal 2 item utama harus memiliki sub-daftar <ul> di dalam <li>." };
        if (nestedUls.some(u => u.querySelectorAll(":scope > li").length < 2)) {
          return { ok: false, msg: "Setiap sub-daftar harus berisi minimal 2 <li>." };
        }
        return { ok: true, msg: "Rapi sekali! Struktur nested list Anda valid menurut standar W3C." };
      }
    },
    quiz: [
      {
        q: "Di manakah posisi yang sah untuk menaruh sub-daftar <ul> di dalam daftar utama?",
        options: ["Langsung di antara dua tag </li> dan <li>", "Di dalam tag <li> induk sebelum tag penutup </li>", "Di dalam <head>"],
        answer: 1,
        explain: "Anak langsung dari <ul> hanya boleh <li>, sehingga sub-daftar harus masuk ke dalam <li>."
      },
      {
        q: "Kapan <ul> lebih tepat digunakan dibanding <ol>?",
        options: ["Untuk daftar langkah resep memasak", "Untuk daftar item yang tidak bergantung nomor urut", "Untuk daftar peringkat juara"],
        answer: 1,
        explain: "<ul> dipakai ketika urutan butir dapat dipertukarkan tanpa mengubah makna."
      },
      {
        q: "Kepanjangan dari tag <li> adalah...",
        options: ["Line Index", "List Item", "Link Item"],
        answer: 1,
        explain: "<li> adalah singkatan dari List Item."
      }
    ]
  },
  {
    id: 12,
    weekId: 2,
    title: "Daftar Berurutan (<ol>) & Daftar Deskripsi (<dl>)",
    subtitle: "Mengatur penomoran type, start, reversed pada <ol> serta membuat glosarium dengan <dl>, <dt>, dan <dd>.",
    theory: `
      <h3>Ordered List (&lt;ol&gt;) Lanjutan</h3>
      <p>Gunakan <code>&lt;ol&gt;</code> saat urutan langkah penting (prosedur, peringkat, tutorial). Anda dapat menyesuaikan tampilannya lewat atribut:</p>
      <ul>
        <li><code>type="A"</code> (A, B, C), <code>type="a"</code>, <code>type="I"</code> (Romawi), <code>type="1"</code> (angka).</li>
        <li><code>start="5"</code>: Mulai penomoran dari angka ke-5.</li>
        <li><code>reversed</code>: Menghitung mundur (misal hitung mundur 3, 2, 1).</li>
      </ul>
      <h3>Description List (&lt;dl&gt;)</h3>
      <p>Untuk kamus istilah, spesifikasi produk, atau tanya-jawab ringkas, gunakan <code>&lt;dl&gt;</code> berisi pasangan <code>&lt;dt&gt;</code> (istilah/judul) dan <code>&lt;dd&gt;</code> (penjelasan).</p>
    `,
    anatomy: [
      { code: '<ol type="I" start="2">\n  <li>Bab Kedua</li>\n</ol>', desc: 'Daftar bernomor Romawi dimulai dari II.' },
      { code: '<dl>\n  <dt>DOM</dt>\n  <dd>Representasi pohon elemen HTML di browser.</dd>\n</dl>', desc: 'Daftar definisi istilah dan keterangan.' }
    ],
    tip: "Satu <dt> boleh diikuti lebih dari satu <dd> jika satu istilah memiliki beberapa arti atau detail.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Ordered &amp; Description List</title>
</head>
<body>
  <h1>Prosedur Penerbitan Artikel</h1>
  <ol>
    <li>Menulis draf konten</li>
    <li>Menyunting ejaan dan struktur</li>
  </ol>
</body>
</html>`,
    challenge: {
      title: "Buat Prosedur Penomoran Khusus & Glosarium Istilah",
      description: "Ubah atau tambah <ol> dengan atribut type (selain '1') dan start, buat satu <ol reversed> untuk hitung mundur 3 langkah, serta buat glosarium <dl> berisi minimal 3 istilah <dt> dan <dd>.",
      checklist: [
        "Ada <ol> yang memakai atribut type dan start",
        "Ada <ol reversed> berisi minimal 3 <li>",
        "Ada <dl> berisi minimal 3 <dt> dan 3 <dd>"
      ],
      hint: "Contoh: <ol type=\"A\" start=\"3\">...</ol>, <ol reversed><li>Tiga</li><li>Dua</li><li>Satu</li></ol>, dan <dl><dt>...</dt><dd>...</dd></dl>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Ordered &amp; Description List</title>
</head>
<body>
  <h1>Prosedur Penerbitan Artikel</h1>
  <ol type="A" start="2">
    <li>Menulis draf konten</li>
    <li>Menyunting ejaan dan struktur</li>
    <li>Publikasi ke server</li>
  </ol>

  <h2>Hitung Mundur Peluncuran</h2>
  <ol reversed>
    <li>Siap Luncurkan</li>
    <li>Uji Coba Akhir</li>
    <li>Pemeriksaan Keamanan</li>
  </ol>

  <h2>Glosarium Web</h2>
  <dl>
    <dt>HTML</dt>
    <dd>Bahasa penyusun struktur dokumen web.</dd>
    <dt>URL</dt>
    <dd>Alamat unik sumber daya di internet.</dd>
    <dt>Browser</dt>
    <dd>Perangkat lunak untuk menampilkan halaman web.</dd>
  </dl>
</body>
</html>`,
      validate: ({ doc }) => {
        const olCustom = doc.querySelector("ol[type][start]");
        if (!olCustom) return { ok: false, msg: "Tambahkan <ol> yang memiliki atribut type dan start." };
        const olRev = doc.querySelector("ol[reversed]");
        if (!olRev || olRev.querySelectorAll("li").length < 3) {
          return { ok: false, msg: "Tambahkan <ol reversed> dengan minimal 3 item <li>." };
        }
        if (doc.querySelectorAll("dl dt").length < 3 || doc.querySelectorAll("dl dd").length < 3) {
          return { ok: false, msg: "Buat daftar <dl> dengan minimal 3 <dt> dan 3 <dd>." };
        }
        return { ok: true, msg: "Hebat! Pengaturan daftar bernomor dan glosarium Anda sangat lengkap." };
      }
    },
    quiz: [
      {
        q: "Atribut apa yang digunakan agar penomoran <ol> dimulai dari angka 10?",
        options: ['begin="10"', 'start="10"', 'from="10"'],
        answer: 1,
        explain: "Atribut start menentukan angka/huruf awal pada daftar <ol>."
      },
      {
        q: "Apa fungsi atribut boolean 'reversed' pada <ol>?",
        options: ["Membalik urutan huruf menjadi terbalik", "Menghitung mundur nomor urut dari besar ke kecil", "Menghapus nomor urut"],
        answer: 1,
        explain: "reversed membuat nomor urut menghitung mundur (contoh: 3, 2, 1)."
      },
      {
        q: "Di dalam <dl>, tag untuk menuliskan kata/istilah yang didefinisikan adalah...",
        options: ["<dd>", "<dt>", "<li>"],
        answer: 1,
        explain: "<dt> (description term) untuk istilahnya, dan <dd> (description details) untuk penjelasannya."
      }
    ]
  },
  {
    id: 13,
    weekId: 2,
    title: "Hyperlink Dasar (<a>) & Keamanan Tautan",
    subtitle: "Menghubungkan halaman dengan href, membuka tab baru (target=\"_blank\"), serta keamanan rel=\"noopener noreferrer\".",
    theory: `
      <h3>Menghubungkan Web dengan Tag &lt;a&gt;</h3>
      <p>Tag <code>&lt;a&gt;</code> mengubah teks atau gambar menjadi tautan yang bisa diklik menuju halaman lain:</p>
      <ul>
        <li><strong>URL Absolut</strong>: Alamat lengkap dengan protokol, misal <code>https://www.wikipedia.org</code>.</li>
        <li><strong>URL Relatif</strong>: Mengarah ke file di folder yang sama, misal <code>tentang.html</code> atau <code>dokumen/panduan.pdf</code>.</li>
      </ul>
      <h3>Tab Baru &amp; Keamanan</h3>
      <p>Menambahkan <code>target="_blank"</code> membuka link di tab baru. Selalu pasangkan dengan <code>rel="noopener noreferrer"</code> untuk mencegah halaman tujuan mengakses objek window tab asal.</p>
    `,
    anatomy: [
      { code: '<a href="https://contoh.id" target="_blank" rel="noopener noreferrer">Kunjungi Situs</a>', desc: 'Tautan eksternal aman yang terbuka di tab baru.' },
      { code: '<a href="kontak.html">Halaman Kontak</a>', desc: 'Tautan relatif antar file dalam satu website.' }
    ],
    tip: "Tulis teks link yang menjelaskan tujuannya (misal 'Baca Panduan Lengkap'), jangan hanya 'Klik di sini'.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Tautan Hyperlink</title>
</head>
<body>
  <h1>Direktori Referensi Web</h1>
  <p>Pelajari standar web di situs resmi.</p>
</body>
</html>`,
    challenge: {
      title: "Buat Daftar Tautan Eksternal & Relatif",
      description: "Buat daftar <ul> berisi minimal 3 tautan <a>: minimal 2 tautan eksternal (https://) dengan target=\"_blank\" dan rel=\"noopener noreferrer\", serta minimal 1 tautan relatif ke file lokal (misal profil.html).",
      checklist: [
        "Minimal 3 tautan <a> di dalam <ul>",
        "Minimal 2 tautan eksternal https:// memakai target=\"_blank\" dan rel=\"noopener noreferrer\"",
        "Minimal 1 tautan relatif (tanpa http/https)",
        "Semua teks tautan deskriptif (bukan kosong)"
      ],
      hint: "Contoh: <li><a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">Dokumentasi MDN</a></li> dan <li><a href=\"kontak.html\">Halaman Kontak</a></li>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Direktori Referensi Web</title>
</head>
<body>
  <h1>Direktori Referensi Web</h1>
  <ul>
    <li><a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">Dokumentasi Pengembang MDN</a></li>
    <li><a href="https://www.w3.org" target="_blank" rel="noopener noreferrer">Konsorsium Standar Web W3C</a></li>
    <li><a href="tentang-kami.html">Profil Tim Penyusun</a></li>
  </ul>
</body>
</html>`,
      validate: ({ doc }) => {
        const links = Array.from(doc.querySelectorAll("ul a[href]"));
        if (links.length < 3) return { ok: false, msg: "Masukkan minimal 3 tautan <a> ke dalam daftar <ul>." };
        const extSafe = links.filter(a => {
          const href = a.getAttribute("href") || "";
          const rel = a.getAttribute("rel") || "";
          return /^https?:\/\//i.test(href) && a.getAttribute("target") === "_blank" && rel.includes("noopener");
        });
        if (extSafe.length < 2) return { ok: false, msg: "Minimal 2 tautan eksternal (https://) harus memakai target=\"_blank\" dan rel=\"noopener noreferrer\"." };
        const relLinks = links.filter(a => !/^https?:\/\//i.test(a.getAttribute("href") || "") && !(a.getAttribute("href") || "").startsWith("#"));
        if (relLinks.length < 1) return { ok: false, msg: "Tambahkan minimal 1 tautan relatif (misal tentang.html)." };
        return { ok: true, msg: "Mantap! Seluruh tautan eksternal aman dan tautan relatif sudah benar." };
      }
    },
    quiz: [
      {
        q: "Manakah yang merupakan contoh URL relatif?",
        options: ["https://contoh.com/index.html", "halaman/profil.html", "http://127.0.0.1/app"],
        answer: 1,
        explain: "URL relatif tidak menyertakan protokol/domain dan mengacu pada lokasi relatif terhadap dokumen saat ini."
      },
      {
        q: "Atribut untuk membuka tautan di tab browser baru adalah...",
        options: ['open="new"', 'target="_blank"', 'window="tab"'],
        answer: 1,
        explain: 'target="_blank" memerintahkan browser membuka halaman tujuan di tab/jendela baru.'
      },
      {
        q: "Mengapa rel=\"noopener noreferrer\" dianjurkan bersama target=\"_blank\"?",
        options: ["Memperbesar teks tautan", "Menjaga keamanan tab asal dari manipulasi halaman baru", "Mengubah warna link jadi hijau"],
        answer: 1,
        explain: "rel=\"noopener\" memutus akses window.opener sehingga situs eksternal tidak bisa mengendalikan tab asal."
      }
    ]
  },
  {
    id: 14,
    weekId: 2,
    title: "Navigasi Anchor, Mailto, Tel & Proyek Pekan 2",
    subtitle: "Membuat lompatan bagian (#id), tautan email/telepon, atribut download, dan halaman CV online.",
    theory: `
      <h3>Tautan Khusus dalam HTML</h3>
      <ul>
        <li><strong>Anchor Halaman (<code>href="#bagian"</code>)</strong>: Menggulir halaman langsung ke elemen yang memiliki <code>id="bagian"</code>.</li>
        <li><strong>Email (<code>href="mailto:email@domain.com"</code>)</strong>: Membuka aplikasi email bawaan perangkat.</li>
        <li><strong>Telepon (<code>href="tel:+6281234567890"</code>)</strong>: Memicu panggilan langsung pada ponsel.</li>
        <li><strong>Unduhan (<code>download</code>)</strong>: Memberi tahu browser agar mengunduh file alih-alih membukanya.</li>
      </ul>
    `,
    anatomy: [
      { code: '<a href="#pengalaman">Lompat ke Pengalaman</a>\n...\n<h2 id="pengalaman">Pengalaman Kerja</h2>', desc: 'Menghubungkan daftar isi dengan bagian halaman.' },
      { code: '<a href="cv-pelamar.pdf" download>Unduh CV (PDF)</a>', desc: 'Tombol unduh dokumen HTML murni.' }
    ],
    tip: "Pada proyek CV Online pekan ini, gabungkan heading, teks semantik, daftar ul/ol, dan navigasi anchor!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>CV Online - Budi Santoso</title>
</head>
<body>
  <h1>Budi Santoso — Desainer Produk</h1>
  <p>Navigasi: <a href="#ringkasan">Ringkasan</a></p>
  <h2 id="ringkasan">Ringkasan</h2>
  <p>Berpengalaman merancang antarmuka digital yang ramah pengguna.</p>
</body>
</html>`,
    challenge: {
      title: "Proyek Pekan 2: Halaman CV / Resume Interaktif",
      description: "Lengkapi CV online dengan minimal 3 menu navigasi anchor (#ringkasan, #pengalaman, #kontak) yang menuju elemen ber-id cocok, daftar pengalaman kerja/pendidikan (<ul> atau <ol>), tautan mailto:, tautan tel:, dan tautan ber-atribut download.",
      checklist: [
        "Minimal 3 tautan anchor (#...) yang masing-masing punya elemen target id yang cocok",
        "Memiliki daftar pengalaman atau keahlian menggunakan <ul> atau <ol>",
        "Memiliki tautan mailto: dan tautan tel:",
        "Memiliki tautan unduhan dengan atribut download"
      ],
      hint: "Tambahkan <h2 id=\"pengalaman\">Pengalaman</h2> dengan <ul>...</ul>, serta <h2 id=\"kontak\">Kontak</h2> berisi mailto:, tel:, dan <a href=\"cv.pdf\" download>Unduh CV</a>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV Online - Budi Santoso</title>
</head>
<body>
  <h1>Budi Santoso — Desainer Produk</h1>
  <p>
    <a href="#ringkasan">Ringkasan</a> |
    <a href="#pengalaman">Pengalaman</a> |
    <a href="#kontak">Kontak</a>
  </p>

  <h2 id="ringkasan">Ringkasan</h2>
  <p><strong>Profesional UI/UX</strong> dengan pengalaman merancang sistem informasi publik.</p>

  <h2 id="pengalaman">Pengalaman &amp; Keahlian</h2>
  <ul>
    <li>Perancangan Struktur Web HTML5 Semantik</li>
    <li>Riset Kegunaan Pengguna</li>
  </ul>

  <h2 id="kontak">Kontak</h2>
  <p>Email: <a href="mailto:halo@budisantoso.id">halo@budisantoso.id</a></p>
  <p>Telepon: <a href="tel:+628112233445">+62 811-2233-445</a></p>
  <p><a href="berkas-cv.pdf" download>Unduh Versi PDF</a></p>
</body>
</html>`,
      validate: ({ doc }) => {
        const anchors = Array.from(doc.querySelectorAll('a[href^="#"]'));
        const validAnchors = anchors.filter(a => {
          const targetId = (a.getAttribute("href") || "").slice(1);
          return targetId && doc.getElementById(targetId);
        });
        if (validAnchors.length < 3) return { ok: false, msg: "Buat minimal 3 tautan anchor (#id) yang terhubung ke id yang sesuai." };
        if (!doc.querySelector("ul, ol")) return { ok: false, msg: "Tambahkan daftar pengalaman/keahlian memakai <ul> atau <ol>." };
        if (!doc.querySelector('a[href^="mailto:"]')) return { ok: false, msg: "Tambahkan tautan email (mailto:)." };
        if (!doc.querySelector('a[href^="tel:"]')) return { ok: false, msg: "Tambahkan tautan telepon (tel:)." };
        if (!doc.querySelector("a[download]")) return { ok: false, msg: "Tambahkan tautan unduhan dengan atribut download." };
        return { ok: true, msg: "Luar biasa! Proyek Pekan 2 (Halaman CV Online) selesai dengan sempurna." };
      }
    },
    quiz: [
      {
        q: "Protokol pada href untuk membuat tautan panggilan telepon di perangkat mobile adalah...",
        options: ["call:", "tel:", "phone:"],
        answer: 1,
        explain: "Gunakan skema tel:, contohnya href=\"tel:+628123456789\"."
      },
      {
        q: "Apa fungsi atribut 'download' pada tag <a href='brosur.pdf' download>?",
        options: ["Menampilkan PDF di tab baru", "Mengarahkan browser untuk mengunduh file brosur.pdf", "Mengompres file otomatis"],
        answer: 1,
        explain: "Atribut download memicu pengunduhan file pada tautan asal yang sama."
      },
      {
        q: "Jika Anda menulis <a href='#bab2'>Bab 2</a>, maka elemen tujuan harus memiliki atribut...",
        options: ['name="bab2"', 'id="bab2"', 'class="bab2"'],
        answer: 1,
        explain: "Fragmen URL #bab2 mencocokkan elemen dengan atribut id=\"bab2\"."
      }
    ]
  },

  // ==================== PEKAN 3 (HARI 15 - 21) ====================
  {
    id: 15,
    weekId: 3,
    title: "Menampilkan Gambar (<img>), Alt & Lazy Loading",
    subtitle: "Menguasai atribut src, alt, width, height, dan loading=\"lazy\" agar halaman cepat dan aksesibel.",
    theory: `
      <h3>Elemen Gambar &lt;img&gt;</h3>
      <p>Tag <code>&lt;img&gt;</code> adalah void element yang menampilkan visual di halaman. Empat atribut utamanya:</p>
      <ul>
        <li><code>src</code>: Lokasi file gambar (bisa lokal, URL, atau SVG inline data URI).</li>
        <li><code>alt</code>: <strong>Deskripsi teks wajib</strong> jika gambar gagal dimuat dan untuk pembaca layar.</li>
        <li><code>width</code> &amp; <code>height</code>: Memberi tahu browser ruang ukuran gambar sebelum selesai diunduh sehingga layout tidak bergeser.</li>
        <li><code>loading="lazy"</code>: Menunda pemuatan gambar di bagian bawah halaman hingga pengguna menggulir mendekatinya.</li>
      </ul>
    `,
    anatomy: [
      { code: '<img src="foto.jpg" alt="Suasana ruang kerja" width="320" height="180" loading="lazy">', desc: 'Tag gambar lengkap ramah performa dan aksesibilitas.' }
    ],
    tip: "Jika gambar murni dekorasi (tidak mengandung informasi), tetap tulis alt=\"\" (kosong) agar pembaca layar melewatinya dengan tenang.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Gambar HTML</title>
</head>
<body>
  <h1>Galeri Produk Digital</h1>
  <img
    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='120'><rect width='260' height='120' rx='12' fill='%232563eb'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18' font-weight='bold'>PRODUK A</text></svg>"
    alt="Ilustrasi Produk A berwarna biru"
    width="260"
    height="120"
  >
</body>
</html>`,
    challenge: {
      title: "Tambahkan Gambar Kedua dengan Lazy Loading",
      description: "Tambahkan gambar <img> kedua ke halaman. Pastikan kedua gambar memiliki atribut src, alt yang terisi deskriptif, width, height, serta gambar kedua memakai loading=\"lazy\".",
      checklist: [
        "Memiliki minimal 2 elemen <img>",
        "Semua <img> memiliki atribut alt tidak kosong, width, dan height",
        "Minimal satu <img> menggunakan loading=\"lazy\""
      ],
      hint: "Salin tag <img> pertama, ubah fill='%23e44d26' dan teks menjadi 'PRODUK B', ubah alt, dan tambahkan loading=\"lazy\".",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Gambar HTML</title>
</head>
<body>
  <h1>Galeri Produk Digital</h1>
  <img
    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='120'><rect width='260' height='120' rx='12' fill='%232563eb'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18' font-weight='bold'>PRODUK A</text></svg>"
    alt="Ilustrasi Produk A berwarna biru"
    width="260"
    height="120"
  >
  <br><br>
  <img
    src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='120'><rect width='260' height='120' rx='12' fill='%23e44d26'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18' font-weight='bold'>PRODUK B</text></svg>"
    alt="Ilustrasi Produk B berwarna oranye"
    width="260"
    height="120"
    loading="lazy"
  >
</body>
</html>`,
      validate: ({ doc }) => {
        const imgs = Array.from(doc.querySelectorAll("img"));
        if (imgs.length < 2) return { ok: false, msg: "Tambahkan hingga minimal terdapat 2 elemen <img>." };
        for (const img of imgs) {
          if (!(img.getAttribute("alt") || "").trim()) return { ok: false, msg: "Setiap <img> wajib punya alt deskriptif." };
          if (!img.getAttribute("width") || !img.getAttribute("height")) return { ok: false, msg: "Sertakan width dan height pada setiap <img>." };
        }
        if (!doc.querySelector('img[loading="lazy"]')) return { ok: false, msg: "Tambahkan atribut loading=\"lazy\" pada gambar kedua." };
        return { ok: true, msg: "Sempurna! Gambar Anda cepat dimuat dan ramah aksesibilitas." };
      }
    },
    quiz: [
      {
        q: "Mengapa menyertakan atribut width dan height pada <img> sangat dianjurkan?",
        options: ["Agar gambar berputar otomatis", "Agar browser memesan ruang sehingga tata letak tidak melompat saat loading", "Mengubah format gambar ke PNG"],
        answer: 1,
        explain: "Menetapkan width dan height mencegah Cumulative Layout Shift (CLS)."
      },
      {
        q: "Nilai atribut loading untuk menunda pemuatan gambar di bawah layar adalah...",
        options: ['loading="delay"', 'loading="lazy"', 'loading="later"'],
        answer: 1,
        explain: 'loading="lazy" adalah fitur bawaan browser modern untuk lazy-loading gambar.'
      },
      {
        q: "Atribut yang menentukan sumber alamat gambar pada <img> adalah...",
        options: ["href", "src", "data"],
        answer: 1,
        explain: "Tag <img> memakai atribut src (source)."
      }
    ]
  },
  {
    id: 16,
    weekId: 3,
    title: "Figure, Figcaption & Gambar Responsif (<picture>)",
    subtitle: "Memberi keterangan semantik pada gambar dan menyajikan versi gambar sesuai ukuran layar.",
    theory: `
      <h3>&lt;figure&gt; &amp; &lt;figcaption&gt;</h3>
      <p>Jika sebuah gambar, diagram, atau ilustrasi memiliki keterangan penjelas, bungkus dengan <code>&lt;figure&gt;</code> dan sertakan <code>&lt;figcaption&gt;</code> di dalamnya.</p>
      <h3>Gambar Responsif dengan &lt;picture&gt;</h3>
      <p>Elemen <code>&lt;picture&gt;</code> menampung satu atau lebih tag <code>&lt;source media="..." srcset="..."&gt;</code> serta sebuah <code>&lt;img&gt;</code> sebagai cadangan wajib. Browser otomatis memilih gambar paling cocok untuk layar ponsel vs desktop.</p>
    `,
    anatomy: [
      { code: '<figure>\n  <picture>\n    <source media="(min-width: 800px)" srcset="besar.png">\n    <img src="kecil.png" alt="Ilustrasi">\n  </picture>\n  <figcaption>Gambar 1: Diagram alur</figcaption>\n</figure>', desc: 'Kombinasi gambar responsif dan keterangan semantik.' }
    ],
    tip: "Tag <img> di dalam <picture> wajib tetap ada sebagai fallback jika tidak ada <source> yang cocok.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Figure &amp; Picture HTML5</title>
</head>
<body>
  <h1>Laporan Visualisasi Data</h1>
  <figure>
    <img
      src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='110'><rect width='260' height='110' rx='10' fill='%230f766e'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='16'>GRAFIK TREN 2026</text></svg>"
      alt="Grafik tren pertumbuhan digital 2026"
      width="260"
      height="110"
    >
    <figcaption>Gambar 1. Grafik pertumbuhan pengunjung portal.</figcaption>
  </figure>
</body>
</html>`,
    challenge: {
      title: "Buat Blok Gambar Responsif & Ber-Caption",
      description: "Ubah atau tambah elemen agar memuat <figure> berisi <picture> (minimal 1 <source media=\"...\" srcset=\"...\"> dan 1 <img alt=\"...\">), serta <figcaption> yang menjelaskan isi gambar.",
      checklist: [
        "Memiliki elemen <figure> dan <figcaption>",
        "Di dalam <figure> terdapat elemen <picture>",
        "<picture> memiliki minimal 1 <source> dengan media dan srcset",
        "<picture> memiliki <img> dengan atribut alt yang terisi"
      ],
      hint: "Bungkus <img> di dalam <picture><source media=\"(min-width: 600px)\" srcset=\"data:image/svg+xml;utf8,...\">...</picture>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Figure &amp; Picture HTML5</title>
</head>
<body>
  <h1>Laporan Visualisasi Data</h1>
  <figure>
    <picture>
      <source
        media="(min-width: 600px)"
        srcset="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='110'><rect width='320' height='110' rx='10' fill='%232563eb'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='16'>GRAFIK DESKTOP</text></svg>"
      >
      <img
        src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='110'><rect width='220' height='110' rx='10' fill='%230f766e'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='16'>GRAFIK MOBILE</text></svg>"
        alt="Grafik tren pertumbuhan digital 2026"
        width="260"
        height="110"
      >
    </picture>
    <figcaption>Gambar 1. Visualisasi responsif sesuai lebar layar.</figcaption>
  </figure>
</body>
</html>`,
      validate: ({ doc }) => {
        const fig = doc.querySelector("figure");
        if (!fig || !fig.querySelector("figcaption")) return { ok: false, msg: "Gunakan <figure> lengkap dengan <figcaption>." };
        const pic = fig.querySelector("picture");
        if (!pic) return { ok: false, msg: "Masukkan elemen <picture> di dalam <figure>." };
        if (!pic.querySelector("source[media][srcset]")) return { ok: false, msg: "Tambahkan <source media=\"...\" srcset=\"...\"> di dalam <picture>." };
        const img = pic.querySelector("img[alt]");
        if (!img || !(img.getAttribute("alt") || "").trim()) return { ok: false, msg: "Tambahkan <img> ber-atribut alt di dalam <picture>." };
        return { ok: true, msg: "Hebat! Gambar responsif dan caption semantik Anda bekerja dengan baik." };
      }
    },
    quiz: [
      {
        q: "Di dalam elemen <picture>, tag apa yang wajib selalu ada sebagai cadangan utama?",
        options: ["<figure>", "<img>", "<canvas>"],
        answer: 1,
        explain: "Elemen <img> wajib ada di akhir <picture> sebagai elemen yang benar-benar dirender browser."
      },
      {
        q: "Atribut pada <source> di dalam <picture> untuk menentukan kondisi ukuran layar adalah...",
        options: ["screen", "media", "viewport"],
        answer: 1,
        explain: "Atribut media menerima media query seperti (min-width: 768px)."
      },
      {
        q: "Fungsi utama <figcaption> adalah...",
        options: ["Menampilkan teks alternatif saat gambar rusak", "Memberi keterangan/judul resmi untuk konten di dalam <figure>", "Mengubah ukuran gambar"],
        answer: 1,
        explain: "<figcaption> memberikan keterangan teks yang terlihat oleh seluruh pengguna."
      }
    ]
  },
  {
    id: 17,
    weekId: 3,
    title: "Audio & Video HTML5 (<audio>, <video>, <track>)",
    subtitle: "Menyematkan pemutar audio dan video standar web lengkap dengan teks cadangan dan subtitle.",
    theory: `
      <h3>Pemutar Media Bawaan HTML5</h3>
      <p>HTML5 menyediakan <code>&lt;audio&gt;</code> dan <code>&lt;video&gt;</code> tanpa memerlukan plugin pihak ketiga:</p>
      <ul>
        <li><code>controls</code>: Menampilkan tombol play, pause, durasi, dan volume.</li>
        <li><code>&lt;source src="..." type="..."&gt;</code>: Menyediakan beberapa format agar kompatibel di banyak browser.</li>
        <li><code>&lt;track kind="subtitles" srclang="id" label="Indonesia" src="..."&gt;</code>: Menambahkan teks terjemahan/subtitle untuk video aksesibel.</li>
      </ul>
    `,
    anatomy: [
      { code: '<video controls width="320" poster="sampul.jpg">\n  <source src="materi.mp4" type="video/mp4">\n  <track kind="subtitles" src="sub-id.vtt" srclang="id" label="Indonesia">\n  Browser tidak mendukung pemutar video.\n</video>', desc: 'Video lengkap dengan poster, source, subtitle track, dan fallback teks.' }
    ],
    tip: "Jika memakai autoplay untuk video latar, selalu sertakan muted karena browser modern memblokir autoplay bersuara!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Multimedia HTML5</title>
</head>
<body>
  <h1>Arsip Audio &amp; Video Kursus</h1>
  <audio controls>
    <source src="rekaman-materi.mp3" type="audio/mpeg">
    Browser Anda tidak mendukung pemutar audio.
  </audio>
</body>
</html>`,
    challenge: {
      title: "Lengkapi Halaman dengan Pemutar Video & Subtitle Track",
      description: "Pertahankan pemutar <audio controls>, lalu tambahkan pemutar <video controls width=\"320\"> yang berisi tag <source src=\"...\" type=\"video/mp4\">, tag <track kind=\"subtitles\" srclang=\"id\" label=\"...\" src=\"...\">, dan teks fallback.",
      checklist: [
        "Memiliki <audio controls> dengan <source>",
        "Memiliki <video controls> dengan <source>",
        "<video> memiliki tag <track kind=\"subtitles\" srclang=\"id\">",
        "Memiliki teks cadangan di dalam <video>"
      ],
      hint: "Tambahkan blok <video controls width=\"320\"><source src=\"demo.mp4\" type=\"video/mp4\"><track kind=\"subtitles\" src=\"id.vtt\" srclang=\"id\" label=\"Indonesia\">Teks cadangan.</video>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Multimedia HTML5</title>
</head>
<body>
  <h1>Arsip Audio &amp; Video Kursus</h1>
  <h2>1. Rekaman Audio</h2>
  <audio controls>
    <source src="rekaman-materi.mp3" type="audio/mpeg">
    Browser Anda tidak mendukung pemutar audio.
  </audio>

  <h2>2. Video Presentasi</h2>
  <video controls width="320">
    <source src="presentasi.mp4" type="video/mp4">
    <track kind="subtitles" src="subtitle-id.vtt" srclang="id" label="Bahasa Indonesia">
    Browser Anda belum mendukung pemutar video HTML5.
  </video>
</body>
</html>`,
      validate: ({ doc }) => {
        if (!doc.querySelector("audio[controls] source[src]")) return { ok: false, msg: "Pastikan <audio controls> memiliki <source src=\"...\">." };
        const video = doc.querySelector("video[controls]");
        if (!video || !video.querySelector("source[src]")) return { ok: false, msg: "Tambahkan <video controls> dengan <source src=\"...\">." };
        if (!video.querySelector('track[kind="subtitles"][srclang]')) return { ok: false, msg: "Tambahkan tag <track kind=\"subtitles\" srclang=\"id\" ...> di dalam <video>." };
        return { ok: true, msg: "Mantap! Pemutar audio dan video Anda sudah sesuai standar aksesibilitas HTML5." };
      }
    },
    quiz: [
      {
        q: "Tag di dalam <video> yang berfungsi menambahkan teks subtitle atau caption adalah...",
        options: ["<subtitle>", "<track>", "<caption-vtt>"],
        answer: 1,
        explain: "<track> menautkan file WebVTT (.vtt) untuk subtitle, caption, atau bab video."
      },
      {
        q: "Atribut pada <video> untuk menampilkan gambar pratinjau sebelum video diputar adalah...",
        options: ["cover", "poster", "preview"],
        answer: 1,
        explain: "Atribut poster=\"gambar.jpg\" menampilkan gambar sampul sebelum tombol play ditekan."
      },
      {
        q: "Agar atribut autoplay diizinkan oleh browser modern pada <video>, atribut pendamping yang disarankan adalah...",
        options: ["muted", "controls", "hidden"],
        answer: 0,
        explain: "Browser modern umumnya memblokir autoplay kecuali video dalam keadaan muted (bisu)."
      }
    ]
  },
  {
    id: 18,
    weekId: 3,
    title: "Konten Tersemat (<iframe>) & Grafik SVG Inline",
    subtitle: "Menyisipkan halaman tersemat secara aman dan menggambar grafik vektor langsung di HTML.",
    theory: `
      <h3>Menyisipkan Dokumen dengan &lt;iframe&gt;</h3>
      <p>Tag <code>&lt;iframe&gt;</code> menanamkan dokumen HTML lain atau peta ke dalam halaman. Untuk keamanan dan aksesibilitas, selalu sertakan:</p>
      <ul>
        <li><code>title="..."</code>: Deskripsi isi iframe untuk screen reader.</li>
        <li><code>sandbox</code>: Membatasi izin skrip atau formulir dari konten pihak ketiga.</li>
      </ul>
      <h3>Grafik Vektor &lt;svg&gt;</h3>
      <p>HTML5 mendukung tag <code>&lt;svg&gt;</code> langsung di dalam kode untuk menggambar ikon atau diagram tajam yang tidak pecah saat diperbesar (seperti <code>&lt;rect&gt;</code>, <code>&lt;circle&gt;</code>, <code>&lt;text&gt;</code>).</p>
    `,
    anatomy: [
      { code: '<iframe title="Pratinjau Dokumen" srcdoc="<p>Konten mini</p>" width="300" height="90" sandbox></iframe>', desc: 'Iframe aman menggunakan srcdoc dan sandbox.' },
      { code: '<svg width="100" height="100" role="img" aria-label="Lingkaran">\n  <circle cx="50" cy="50" r="40" fill="#e44d26" />\n</svg>', desc: 'Grafik lingkaran vektor langsung di HTML.' }
    ],
    tip: "Atribut role=\"img\" dan aria-label pada <svg> membantu pembaca layar mengenali arti gambar vektor.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Iframe &amp; SVG Inline</title>
</head>
<body>
  <h1>Ikon Vektor &amp; Bingkai Tersemat</h1>
  <svg width="120" height="80" role="img" aria-label="Kartu ikon berwarna oranye">
    <rect width="120" height="80" rx="12" fill="#e44d26" />
    <text x="60" y="45" text-anchor="middle" fill="white" font-family="sans-serif" font-size="16">HTML5</text>
  </svg>
</body>
</html>`,
    challenge: {
      title: "Tambahkan Elemen SVG Kompleks & Iframe Aman",
      description: "Pastikan SVG memiliki minimal 2 bentuk vektor (misal <rect> dan <circle>), serta tambahkan elemen <iframe> yang memiliki atribut title, width, height, dan sandbox.",
      checklist: [
        "Memiliki <svg> dengan aria-label dan minimal 2 bentuk (<rect>/<circle>/<line>)",
        "Memiliki <iframe> dengan atribut title, width, height, dan sandbox",
        "Isi iframe menggunakan srcdoc atau src"
      ],
      hint: "Tambahkan <circle cx=\"22\" cy=\"22\" r=\"10\" fill=\"#ffffff\" /> di dalam <svg>, lalu tambah <iframe title=\"Pengumuman Mini\" srcdoc=\"<h3>Info Terbaru</h3><p>Portal aktif.</p>\" width=\"300\" height=\"100\" sandbox></iframe>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Iframe &amp; SVG Inline</title>
</head>
<body>
  <h1>Ikon Vektor &amp; Bingkai Tersemat</h1>
  <svg width="160" height="90" role="img" aria-label="Lencana HTML5 dengan lingkaran">
    <rect width="160" height="90" rx="12" fill="#e44d26" />
    <circle cx="32" cy="45" r="16" fill="#ffffff" />
    <text x="102" y="50" text-anchor="middle" fill="white" font-family="sans-serif" font-size="16">HTML5</text>
  </svg>
  <br><br>
  <iframe
    title="Widget Informasi Ringkas"
    srcdoc="<p><strong>Info:</strong> Konten ini tampil terisolasi di dalam iframe sandbox.</p>"
    width="320"
    height="90"
    sandbox
  ></iframe>
</body>
</html>`,
      validate: ({ doc }) => {
        const svg = doc.querySelector("svg[aria-label]");
        if (!svg) return { ok: false, msg: "Pastikan <svg> memiliki atribut aria-label." };
        const shapes = svg.querySelectorAll("rect, circle, ellipse, line, polygon, path");
        if (shapes.length < 2) return { ok: false, msg: "Tambahkan minimal 2 bentuk vektor (misal <rect> dan <circle>) di dalam <svg>." };
        const iframe = doc.querySelector("iframe[title][sandbox]");
        if (!iframe || (!iframe.getAttribute("srcdoc") && !iframe.getAttribute("src"))) {
          return { ok: false, msg: "Tambahkan <iframe> lengkap dengan atribut title, sandbox, serta srcdoc/src." };
        }
        return { ok: true, msg: "Keren! Anda menguasai SVG inline dan penyematan iframe yang aman." };
      }
    },
    quiz: [
      {
        q: "Atribut keamanan pada <iframe> untuk membatasi hak akses konten tersemat adalah...",
        options: ["lock", "sandbox", "private"],
        answer: 1,
        explain: "Atribut sandbox membatasi skrip, pop-up, dan akses DOM pada dokumen di dalam iframe."
      },
      {
        q: "Keunggulan utama grafik <svg> dibanding gambar bitmap (.jpg/.png) untuk ikon dan logo adalah...",
        options: ["Tetap tajam di segala ukuran zoom dan ukurannya ringan", "Bisa memutar musik", "Tidak membutuhkan tag penutup"],
        answer: 0,
        explain: "SVG berbasis vektor matematis sehingga tidak pecah ketika diperbesar."
      },
      {
        q: "Atribut wajib pada <iframe> demi aksesibilitas pengguna pembaca layar adalah...",
        options: ["alt", "title", "figcaption"],
        answer: 1,
        explain: "Gunakan title=\"...\" pada <iframe> untuk mendeskripsikan isi bingkai."
      }
    ]
  },
  {
    id: 19,
    weekId: 3,
    title: "Elemen Interaktif Murni (<details>, <progress>, <meter>)",
    subtitle: "Membuat akordeon FAQ, bilah progres tugas, dan indikator pengukuran hanya dengan HTML.",
    theory: `
      <h3>Komponen Bawaan Tanpa JavaScript</h3>
      <p>HTML5 menyediakan elemen interaktif siap pakai:</p>
      <ul>
        <li><code>&lt;details&gt;</code> &amp; <code>&lt;summary&gt;</code>: Panel buka-tutup (akordeon) untuk FAQ atau catatan tambahan.</li>
        <li><code>&lt;progress value="65" max="100"&gt;</code>: Menunjukkan kemajuan penyelesaian suatu tugas.</li>
        <li><code>&lt;meter value="8" min="0" max="10" low="3" high="8" optimum="9"&gt;</code>: Mengukur nilai dalam rentang tertentu (misal kapasitas penyimpanan atau skor).</li>
      </ul>
    `,
    anatomy: [
      { code: '<details open>\n  <summary>Apakah materi ini gratis?</summary>\n  <p>Ya, dapat diakses oleh siapa saja.</p>\n</details>', desc: 'Atribut open membuat panel terbuka di awal.' },
      { code: '<meter value="75" min="0" max="100">75%</meter>', desc: 'Indikator ukur berbasis skala.' }
    ],
    tip: "Bedakan <progress> (kemajuan proses menuju selesai) dengan <meter> (pengukuran kapasitas seperti sisa baterai atau disk).",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Komponen Interaktif HTML5</title>
</head>
<body>
  <h1>Pusat Bantuan &amp; Status Sistem</h1>
  <p>Progres Pelatihan: <progress value="19" max="30">63%</progress></p>
  <details>
    <summary>Bagaimana cara menyimpan kode latihan?</summary>
    <p>Perubahan Anda tersimpan otomatis di browser ini.</p>
  </details>
</body>
</html>`,
    challenge: {
      title: "Buat FAQ Multi-Item & Indikator Meter",
      description: "Tambahkan minimal 3 panel <details> (minimal satu memakai atribut open), pertahankan <progress value max>, dan tambahkan elemen <meter> dengan value, min, dan max.",
      checklist: [
        "Minimal 3 elemen <details> yang masing-masing punya <summary>",
        "Minimal 1 <details> memakai atribut open",
        "Memiliki <progress value=\"...\" max=\"...\">",
        "Memiliki <meter value=\"...\" min=\"...\" max=\"...\">"
      ],
      hint: "Tambahkan 2 <details> lagi serta <p>Kapasitas Penyimpanan: <meter value=\"7\" min=\"0\" max=\"10\">70%</meter></p>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Komponen Interaktif HTML5</title>
</head>
<body>
  <h1>Pusat Bantuan &amp; Status Sistem</h1>
  <p>Progres Pelatihan: <progress value="19" max="30">63%</progress></p>
  <p>Kapasitas Disk: <meter value="72" min="0" max="100" low="30" high="80" optimum="20">72%</meter></p>

  <h2>Pertanyaan Umum (FAQ)</h2>
  <details open>
    <summary>Bagaimana cara menyimpan kode latihan?</summary>
    <p>Perubahan Anda tersimpan otomatis di browser ini.</p>
  </details>
  <details>
    <summary>Apakah saya bisa mencoba ulang kuis?</summary>
    <p>Tentu, seluruh kuis dapat diuji kembali kapan saja.</p>
  </details>
  <details>
    <summary>Berapa lama program ini berlangsung?</summary>
    <p>Program dirancang bertahap untuk 30 hari pembelajaran mandiri.</p>
  </details>
</body>
</html>`,
      validate: ({ doc }) => {
        const dets = Array.from(doc.querySelectorAll("details"));
        if (dets.length < 3) return { ok: false, msg: "Tambahkan hingga minimal terdapat 3 panel <details>." };
        if (dets.some(d => !d.querySelector("summary"))) return { ok: false, msg: "Setiap <details> wajib memiliki <summary>." };
        if (!doc.querySelector("details[open]")) return { ok: false, msg: "Salah satu <details> wajib memakai atribut open." };
        if (!doc.querySelector("progress[value][max]")) return { ok: false, msg: "Sertakan <progress value=\"...\" max=\"...\">." };
        if (!doc.querySelector("meter[value][min][max]")) return { ok: false, msg: "Tambahkan <meter value=\"...\" min=\"...\" max=\"...\">." };
        return { ok: true, msg: "Hebat! Panel interaktif HTML5 murni Anda sangat rapi." };
      }
    },
    quiz: [
      {
        q: "Manakah perbedaan penggunaan <progress> dan <meter> yang benar?",
        options: ["<progress> untuk kemajuan proses, <meter> untuk ukuran skala seperti disk/suhu", "Keduanya persis sama", "<meter> hanya untuk tabel"],
        answer: 0,
        explain: "progress menggambarkan persentase proses yang berjalan; meter menggambarkan besaran dalam rentang."
      },
      {
        q: "Atribut pada <details> agar panel langsung terbuka saat halaman dimuat adalah...",
        options: ["active", "open", "show"],
        answer: 1,
        explain: "Atribut boolean open membuat isi <details> langsung terlihat."
      },
      {
        q: "Judul yang selalu terlihat dan bisa diklik pada <details> dibungkus oleh tag...",
        options: ["<legend>", "<summary>", "<label>"],
        answer: 1,
        explain: "<summary> adalah label ringkas bagi komponen <details>."
      }
    ]
  },
  {
    id: 20,
    weekId: 3,
    title: "Tabel Data Terstruktur (<table>, <thead>, <tbody>, <tfoot>)",
    subtitle: "Menyajikan data tabular profesional lengkap dengan caption dan atribut scope.",
    theory: `
      <h3>Anatomi Tabel Semantik</h3>
      <p>Gunakan tabel hanya untuk data terstruktur berbentuk baris &amp; kolom:</p>
      <ul>
        <li><code>&lt;caption&gt;</code>: Judul resmi tabel.</li>
        <li><code>&lt;thead&gt;</code>: Bagian kepala kolom (<code>&lt;th scope="col"&gt;</code>).</li>
        <li><code>&lt;tbody&gt;</code>: Baris-baris data utama (dapat memakai <code>&lt;th scope="row"&gt;</code> pada kolom pertama).</li>
        <li><code>&lt;tfoot&gt;</code>: Baris ringkasan atau total di bagian bawah tabel.</li>
      </ul>
    `,
    anatomy: [
      { code: '<tr>\n  <th scope="row">Januari</th>\n  <td>120</td>\n</tr>', desc: 'scope="row" menandakan sel header milik baris tersebut.' }
    ],
    tip: "Selalu tambahkan <caption> agar pengguna langsung memahami konteks data tabel tanpa membaca seluruh sel.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Tabel Data Terstruktur</title>
</head>
<body>
  <h1>Rekap Pengeluaran Bulanan</h1>
  <table border="1" cellpadding="8">
    <caption>Pengeluaran Operasional Kuartal I</caption>
    <thead>
      <tr>
        <th scope="col">Kategori</th>
        <th scope="col">Januari</th>
        <th scope="col">Februari</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Internet</th>
        <td>Rp350.000</td>
        <td>Rp350.000</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
    challenge: {
      title: "Lengkapi Tabel Operasional dengan 3 Baris & Tfoot",
      description: "Tambahkan minimal 2 baris kategori baru di dalam <tbody> (masing-masing memakai <th scope=\"row\"> untuk nama kategori), dan tambahkan bagian <tfoot> untuk baris Total.",
      checklist: [
        "Memiliki <caption>, <thead>, <tbody>, dan <tfoot>",
        "Minimal 3 <th> dengan scope=\"col\" di <thead>",
        "Minimal 3 baris <tr> di <tbody> yang memakai <th scope=\"row\">",
        "Memiliki 1 baris total di dalam <tfoot>"
      ],
      hint: "Tambahkan baris Listrik dan Sewa di <tbody>, lalu tambahkan <tfoot><tr><th scope=\"row\">Total</th><td>...</td><td>...</td></tr></tfoot>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Tabel Data Terstruktur</title>
</head>
<body>
  <h1>Rekap Pengeluaran Bulanan</h1>
  <table border="1" cellpadding="8">
    <caption>Pengeluaran Operasional Kuartal I</caption>
    <thead>
      <tr>
        <th scope="col">Kategori</th>
        <th scope="col">Januari</th>
        <th scope="col">Februari</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Internet</th>
        <td>Rp350.000</td>
        <td>Rp350.000</td>
      </tr>
      <tr>
        <th scope="row">Listrik</th>
        <td>Rp500.000</td>
        <td>Rp480.000</td>
      </tr>
      <tr>
        <th scope="row">Perlengkapan</th>
        <td>Rp250.000</td>
        <td>Rp200.000</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Total</th>
        <td>Rp1.100.000</td>
        <td>Rp1.030.000</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`,
      validate: ({ doc }) => {
        if (!doc.querySelector("table caption")) return { ok: false, msg: "Pertahankan tag <caption> pada tabel." };
        if (doc.querySelectorAll('thead th[scope="col"]').length < 3) return { ok: false, msg: "Minimal ada 3 <th scope=\"col\"> di dalam <thead>." };
        const bodyRows = doc.querySelectorAll("tbody tr");
        if (bodyRows.length < 3) return { ok: false, msg: "Tambahkan hingga minimal 3 baris <tr> di dalam <tbody>." };
        if (doc.querySelectorAll('tbody th[scope="row"]').length < 3) return { ok: false, msg: "Gunakan <th scope=\"row\"> pada kolom nama kategori di setiap baris <tbody>." };
        if (!doc.querySelector("tfoot tr")) return { ok: false, msg: "Tambahkan bagian <tfoot> dengan minimal 1 baris total." };
        return { ok: true, msg: "Sempurna! Tabel data Anda sangat rapi, semantik, dan aksesibel." };
      }
    },
    quiz: [
      {
        q: "Atribut scope=\"row\" pada <th> menandakan bahwa sel tersebut adalah...",
        options: ["Judul untuk seluruh kolom ke bawah", "Judul untuk seluruh sel pada baris tersebut", "Sel footer tabel"],
        answer: 1,
        explain: "scope=\"row\" mengaitkan header dengan baris tempatnya berada."
      },
      {
        q: "Bagian tabel yang dikhususkan untuk baris jumlah/ringkasan di bagian bawah adalah...",
        options: ["<tbody>", "<tfoot>", "<caption>"],
        answer: 1,
        explain: "<tfoot> menampung baris ringkasan atau kesimpulan tabel."
      },
      {
        q: "Apakah tabel sebaiknya dipakai untuk mengatur seluruh layout kolom website?",
        options: ["Ya, sangat dianjurkan", "Tidak, gunakan tabel khusus untuk data tabular", "Hanya di halaman formulir"],
        answer: 1,
        explain: "Layout halaman modern ditangani oleh HTML5 semantik + CSS Grid/Flexbox, bukan <table>."
      }
    ]
  },
  {
    id: 21,
    weekId: 3,
    title: "Tabel Kompleks & Proyek Pekan 3",
    subtitle: "Menguasai colspan, rowspan, dan <colgroup> untuk menyusun laporan katalog & harga profesional.",
    theory: `
      <h3>Menggabungkan Sel &amp; Mengatur Grup Kolom</h3>
      <ul>
        <li><code>colspan="N"</code>: Menggabungkan N sel secara horizontal (antar kolom).</li>
        <li><code>rowspan="N"</code>: Menggabungkan N sel secara vertikal (antar baris).</li>
        <li><code>&lt;colgroup&gt;</code> &amp; <code>&lt;col&gt;</code>: Mengelompokkan kolom secara struktural tepat setelah <code>&lt;caption&gt;</code>.</li>
      </ul>
    `,
    anatomy: [
      { code: '<th colspan="2">Harga Paket</th>', desc: 'Satu sel judul membawahi 2 sub-kolom harga.' },
      { code: '<td rowspan="2">Layanan Cloud</td>', desc: 'Satu sel kategori membentang untuk 2 baris.' }
    ],
    tip: "Hitung total kolom per baris: jika tabel punya 4 kolom dan satu sel memakai colspan=\"2\", baris itu hanya butuh 3 sel tag <td>/<th>.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Proyek Pekan 3: Katalog Harga</title>
</head>
<body>
  <h1>Daftar Paket Layanan Digital</h1>
  <table border="1" cellpadding="8">
    <caption>Perbandingan Paket Tahun 2026</caption>
    <thead>
      <tr>
        <th rowspan="2" scope="col">Kategori</th>
        <th rowspan="2" scope="col">Fitur</th>
        <th colspan="2" scope="colgroup">Biaya</th>
      </tr>
      <tr>
        <th scope="col">Bulanan</th>
        <th scope="col">Tahunan</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="2">Hosting</td>
        <td>Paket Pemula</td>
        <td>Rp50.000</td>
        <td>Rp500.000</td>
      </tr>
      <tr>
        <td>Paket Bisnis</td>
        <td>Rp120.000</td>
        <td>Rp1.200.000</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
    challenge: {
      title: "Proyek Pekan 3: Lengkapi Katalog dengan Colgroup & Catatan Promo",
      description: "Tambahkan <colgroup> berisi 4 tag <col> tepat di bawah <caption>, tambahkan 1 baris promo di <tbody> yang memakai colspan=\"4\", serta tambahkan blok <details> syarat promo di bawah tabel.",
      checklist: [
        "Memiliki <colgroup> dengan minimal 4 <col>",
        "Header menggunakan colspan dan rowspan",
        "Ada baris di <tbody> memakai colspan=\"4\"",
        "Ada gambar <figure> atau panel <details> sebagai pelengkap halaman katalog"
      ],
      hint: "Taruh <colgroup><col><col><col><col></colgroup> di bawah <caption>, tambah <tr><td colspan=\"4\">Gratis domain tahun pertama!</td></tr> di <tbody>, dan tambah <details><summary>Syarat Promo</summary><p>Berlaku hingga akhir bulan.</p></details>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Proyek Pekan 3: Katalog Harga</title>
</head>
<body>
  <h1>Daftar Paket Layanan Digital</h1>
  <table border="1" cellpadding="8">
    <caption>Perbandingan Paket Tahun 2026</caption>
    <colgroup>
      <col>
      <col>
      <col span="2">
    </colgroup>
    <thead>
      <tr>
        <th rowspan="2" scope="col">Kategori</th>
        <th rowspan="2" scope="col">Fitur</th>
        <th colspan="2" scope="colgroup">Biaya</th>
      </tr>
      <tr>
        <th scope="col">Bulanan</th>
        <th scope="col">Tahunan</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td rowspan="2">Hosting</td>
        <td>Paket Pemula</td>
        <td>Rp50.000</td>
        <td>Rp500.000</td>
      </tr>
      <tr>
        <td>Paket Bisnis</td>
        <td>Rp120.000</td>
        <td>Rp1.200.000</td>
      </tr>
      <tr>
        <td colspan="4"><strong>Promo:</strong> Gratis domain .id untuk paket tahunan.</td>
      </tr>
    </tbody>
  </table>

  <details>
    <summary>Ketentuan Aktivasi Layanan</summary>
    <p>Aktivasi dilakukan maksimal 1x24 jam setelah konfirmasi pembayaran.</p>
  </details>
</body>
</html>`,
      validate: ({ doc }) => {
        const cg = doc.querySelector("table colgroup");
        if (!cg || cg.querySelectorAll("col").length < 3) return { ok: false, msg: "Tambahkan <colgroup> yang berisi elemen <col> di dalam tabel." };
        if (!doc.querySelector("[rowspan]") || !doc.querySelector("[colspan]")) return { ok: false, msg: "Pertahankan penggunaan rowspan dan colspan." };
        if (!doc.querySelector('tbody [colspan="4"]')) return { ok: false, msg: "Tambahkan satu baris promo di <tbody> dengan colspan=\"4\"." };
        if (!doc.querySelector("details summary, figure img[alt]")) return { ok: false, msg: "Tambahkan panel <details> atau <figure> di halaman." };
        return { ok: true, msg: "Luar biasa! Proyek Pekan 3 selesai dengan struktur tabel tingkat lanjut." };
      }
    },
    quiz: [
      {
        q: "Di manakah posisi sah untuk meletakkan tag <colgroup> di dalam <table>?",
        options: ["Setelah <tfoot>", "Setelah <caption> dan sebelum <thead>/<tbody>", "Di dalam <tr>"],
        answer: 1,
        explain: "<colgroup> diletakkan setelah <caption> (jika ada) dan sebelum <thead>, <tbody>, atau <tr>."
      },
      {
        q: "Atribut scope=\"colgroup\" cocok dipasangkan dengan sel header yang memakai...",
        options: ["colspan", "rowspan", "width"],
        answer: 0,
        explain: "Header yang membawahi beberapa kolom via colspan memakai scope=\"colgroup\"."
      },
      {
        q: "Jika suatu sel pada baris 1 memakai rowspan=\"2\", berapa jumlah sel yang perlu ditulis di baris 2 pada kolom yang sama?",
        options: ["Tetap sama seperti baris 1", "Berkurang 1 sel karena kolom itu sudah terisi dari baris atas", "Bertambah 1 sel"],
        answer: 1,
        explain: "Sel rowspan dari baris atas otomatis mengisi ruang di baris bawahnya."
      }
    ]
  },

  // ==================== PEKAN 4 (HARI 22 - 30) ====================
  {
    id: 22,
    weekId: 4,
    title: "Dasar Formulir (<form>, <label>, <input>)",
    subtitle: "Memahami atribut action, method, keterikatan <label for> dengan id, dan atribut name.",
    theory: `
      <h3>Fondasi Formulir Web</h3>
      <p>Formulir (<code>&lt;form&gt;</code>) mengumpulkan masukan pengguna (login, pendaftaran, pencarian, checkout).</p>
      <ul>
        <li><code>action</code>: Alamat tujuan pengiriman data formulir.</li>
        <li><code>method</code>: Metode pengiriman (<code>get</code> untuk pencarian, <code>post</code> untuk data sensitif/formulir pendaftaran).</li>
        <li><code>&lt;label for="id"&gt;</code>: Label teks yang terhubung ke input ber-<code>id</code> sama.</li>
        <li><code>name="..."</code>: Nama kunci data agar server mengenali nilai tiap input.</li>
      </ul>
    `,
    anatomy: [
      { code: '<form action="/daftar" method="post">\n  <label for="nama">Nama:</label>\n  <input id="nama" name="nama" type="text">\n  <button type="submit">Kirim</button>\n</form>', desc: 'Struktur dasar formulir yang aksesibel.' }
    ],
    tip: "Tanpa atribut name pada <input>, data dari input tersebut tidak akan ikut terkirim saat formulir di-submit!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Dasar Formulir HTML</title>
</head>
<body>
  <h1>Formulir Kontak Umum</h1>
  <form action="#" method="post">
    <p>
      <label for="nama">Nama Lengkap:</label><br>
      <input id="nama" name="nama" type="text" placeholder="Masukkan nama Anda">
    </p>
    <button type="submit">Kirim Pesan</button>
  </form>
</body>
</html>`,
    challenge: {
      title: "Bangun Formulir Kontak Lengkap Ber-Label",
      description: "Tambahkan 2 input lagi (misal Instansi/Kota dan Subjek Pesan) beserta tombol <button type=\"reset\">. Pastikan setiap input punya id, name, dan <label for=\"...\"> yang cocok.",
      checklist: [
        "Form memiliki atribut action dan method",
        "Minimal ada 3 elemen <input> di dalam <form>",
        "Setiap <input> memiliki id, name, dan terhubung ke <label for=\"...\">",
        "Memiliki tombol submit dan tombol reset"
      ],
      hint: "Tambahkan input untuk instansi dan subjek dengan pola <label for=\"...\"><input id=\"...\" name=\"...\" type=\"text\"> serta <button type=\"reset\">Reset</button>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Dasar Formulir HTML</title>
</head>
<body>
  <h1>Formulir Kontak Umum</h1>
  <form action="/kirim-pesan" method="post">
    <p>
      <label for="nama">Nama Lengkap:</label><br>
      <input id="nama" name="nama" type="text" placeholder="Masukkan nama Anda">
    </p>
    <p>
      <label for="instansi">Instansi / Komunitas:</label><br>
      <input id="instansi" name="instansi" type="text" placeholder="Opsional">
    </p>
    <p>
      <label for="subjek">Subjek Pesan:</label><br>
      <input id="subjek" name="subjek" type="text" placeholder="Topik pertanyaan">
    </p>
    <button type="submit">Kirim Pesan</button>
    <button type="reset">Bersihkan</button>
  </form>
</body>
</html>`,
      validate: ({ doc }) => {
        const form = doc.querySelector("form[action][method]");
        if (!form) return { ok: false, msg: "Pastikan <form> memiliki atribut action dan method." };
        const inputs = Array.from(form.querySelectorAll("input"));
        if (inputs.length < 3) return { ok: false, msg: "Tambahkan hingga minimal 3 <input> di dalam <form>." };
        for (const inp of inputs) {
          if (!inp.id || !inp.getAttribute("name")) return { ok: false, msg: "Setiap <input> wajib memiliki id dan name." };
          if (!form.querySelector(`label[for="${inp.id}"]`)) return { ok: false, msg: `Input #${inp.id} belum terhubung dengan <label for="${inp.id}">.` };
        }
        if (!form.querySelector('button[type="submit"]') || !form.querySelector('button[type="reset"]')) {
          return { ok: false, msg: "Tambahkan tombol <button type=\"submit\"> dan <button type=\"reset\">." };
        }
        return { ok: true, msg: "Mantap! Fondasi formulir Anda sudah lengkap dan aksesibel." };
      }
    },
    quiz: [
      {
        q: "Metode form yang tepat digunakan untuk formulir login atau pendaftaran akun adalah...",
        options: ['method="get"', 'method="post"', 'method="send"'],
        answer: 1,
        explain: "method=\"post\" mengirim data di badan permintaan HTTP, bukan menempelkannya di URL."
      },
      {
        q: "Jika atribut name pada <input> dikosongkan, akibatnya saat formulir dikirim adalah...",
        options: ["Data input tidak ikut dikirim dalam payload form", "Formulir tidak bisa diklik", "Browser menjadi crash"],
        answer: 0,
        explain: "Browser hanya mengirimkan kontrol form yang memiliki atribut name."
      },
      {
        q: "Mengapa placeholder tidak boleh menggantikan <label>?",
        options: ["Placeholder hilang begitu pengguna mulai mengetik dan kurang ramah screen reader", "Placeholder tidak bisa berwarna abu-abu", "Placeholder hanya bekerja di Safari"],
        answer: 0,
        explain: "<label> selalu terlihat jelas dan terhubung secara semantik dengan input."
      }
    ]
  },
  {
    id: 23,
    weekId: 4,
    title: "Input Teks Khusus (email, password, url, tel, search)",
    subtitle: "Memilih tipe input yang tepat untuk pengalaman ketik mobile dan kejelasan data.",
    theory: `
      <h3>Tipe Input Khusus Berbasis Teks</h3>
      <p>HTML5 menyediakan tipe input spesifik agar ponsel menampilkan keyboard yang sesuai:</p>
      <table>
        <thead><tr><th>Tipe Input</th><th>Kegunaan &amp; Manfaat</th></tr></thead>
        <tbody>
          <tr><td><code>type="email"</code></td><td>Memvalidasi format <code>@</code> dan memunculkan tombol <code>@</code> di keyboard HP.</td></tr>
          <tr><td><code>type="password"</code></td><td>Menyembunyikan karakter sandi dengan titik/bintang.</td></tr>
          <tr><td><code>type="url"</code></td><td>Untuk alamat situs web (<code>https://...</code>).</td></tr>
          <tr><td><code>type="tel"</code></td><td>Memunculkan keypad angka telepon di perangkat seluler.</td></tr>
          <tr><td><code>type="search"</code></td><td>Kotak pencarian (sering disertai tombol hapus cepat <code>×</code>).</td></tr>
        </tbody>
      </table>
    `,
    anatomy: [
      { code: '<input id="sandi" name="sandi" type="password" autocomplete="new-password">', desc: 'Atribut autocomplete membantu pengelola sandi browser.' }
    ],
    tip: "Menggunakan type=\"email\", type=\"tel\", dan type=\"url\" sangat meningkatkan kenyamanan pengguna smartphone!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Tipe Input Khusus</title>
</head>
<body>
  <h1>Pembuatan Akun Anggota</h1>
  <form>
    <p>
      <label for="email">Email:</label><br>
      <input id="email" name="email" type="email" autocomplete="email">
    </p>
    <p>
      <label for="sandi">Kata Sandi:</label><br>
      <input id="sandi" name="sandi" type="password" autocomplete="new-password">
    </p>
    <button type="submit">Buat Akun</button>
  </form>
</body>
</html>`,
    challenge: {
      title: "Lengkapi Formulir Pendaftaran Akun Multi-Tipe",
      description: "Tambahkan input bertipe tel (nomor WhatsApp/HP), input bertipe url (situs/portofolio), dan satu form atau input bertipe search, lengkap dengan <label for> masing-masing.",
      checklist: [
        "Terdapat input type=\"email\" dan type=\"password\"",
        "Terdapat input type=\"tel\" dengan <label for>",
        "Terdapat input type=\"url\" dengan <label for>",
        "Terdapat input type=\"search\" dengan <label for>"
      ],
      hint: "Tambahkan <p><label for=\"hp\">No. HP:</label><br><input id=\"hp\" name=\"hp\" type=\"tel\"></p>, dan lakukan hal sama untuk type=\"url\" dan type=\"search\".",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Tipe Input Khusus</title>
</head>
<body>
  <h1>Pencarian &amp; Pembuatan Akun Anggota</h1>
  <form role="search">
    <label for="cari">Cari Anggota:</label>
    <input id="cari" name="q" type="search" placeholder="Cari nama...">
  </form>
  <hr>
  <form>
    <p>
      <label for="email">Email:</label><br>
      <input id="email" name="email" type="email" autocomplete="email">
    </p>
    <p>
      <label for="sandi">Kata Sandi:</label><br>
      <input id="sandi" name="sandi" type="password" autocomplete="new-password">
    </p>
    <p>
      <label for="hp">Nomor Telepon:</label><br>
      <input id="hp" name="hp" type="tel" placeholder="+62812...">
    </p>
    <p>
      <label for="web">Situs Portofolio:</label><br>
      <input id="web" name="web" type="url" placeholder="https://...">
    </p>
    <button type="submit">Buat Akun</button>
  </form>
</body>
</html>`,
      validate: ({ doc }) => {
        for (const t of ["email", "password", "tel", "url", "search"]) {
          const inp = doc.querySelector(`input[type="${t}"]`);
          if (!inp || !inp.id || !doc.querySelector(`label[for="${inp.id}"]`)) {
            return { ok: false, msg: `Pastikan ada <input type="${t}"> yang terhubung dengan <label for>.` };
          }
        }
        return { ok: true, msg: "Hebat! Pemilihan tipe input khusus Anda sangat ramah pengguna." };
      }
    },
    quiz: [
      {
        q: "Tipe input apa yang otomatis menyembunyikan teks ketikan demi kerahasiaan?",
        options: ['type="hidden"', 'type="password"', 'type="secret"'],
        answer: 1,
        explain: 'type="password" menutupi karakter ketikan, sedangkan type="hidden" menyembunyikan seluruh kotak input dari layar.'
      },
      {
        q: "Manfaat utama memakai type=\"tel\" untuk kolom nomor telepon adalah...",
        options: ["Perangkat seluler memunculkan papan ketik angka telepon secara otomatis", "Mengirim SMS otomatis", "Menghapus angka 0 di depan"],
        answer: 0,
        explain: "Ponsel menyesuaikan virtual keyboard sesuai tipe input HTML5."
      },
      {
        q: "Tipe input yang dirancang khusus untuk kolom pencarian di situs web adalah...",
        options: ['type="find"', 'type="search"', 'type="query"'],
        answer: 1,
        explain: 'type="search" menandai kolom pencarian semantik.'
      }
    ]
  },
  {
    id: 24,
    weekId: 4,
    title: "Input Angka, Tanggal, Rentang, Warna & File",
    subtitle: "Menguasai type=\"number\", \"range\", \"date\", \"time\", \"color\", dan \"file\".",
    theory: `
      <h3>Input Nilai &amp; Pemilih Bawaan Browser</h3>
      <ul>
        <li><code>type="number"</code>: Angka dengan tombol naik-turun dan dukungan <code>step</code>.</li>
        <li><code>type="range"</code>: Penggeser (<em>slider</em>) nilai dari <code>min</code> ke <code>max</code>.</li>
        <li><code>type="date"</code> &amp; <code>type="time"</code>: Pemilih kalender dan jam.</li>
        <li><code>type="color"</code>: Pemilih palet warna (mengembalikan kode hex seperti <code>#e44d26</code>).</li>
        <li><code>type="file"</code>: Unggah berkas (dapat dibatasi dengan <code>accept=".pdf,image/*"</code>).</li>
      </ul>
    `,
    anatomy: [
      { code: '<input id="berkas" name="berkas" type="file" accept=".pdf,image/*">', desc: 'Membatasi pemilihan file hanya PDF atau gambar.' },
      { code: '<input id="vol" name="vol" type="range" min="0" max="100" step="10">', desc: 'Slider kelipatan 10.' }
    ],
    tip: "Jika sebuah formulir berisi <input type=\"file\"> untuk unggah file ke server, ingatlah menambahkan enctype=\"multipart/form-data\" pada <form method=\"post\">!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Input Pemilih HTML5</title>
</head>
<body>
  <h1>Formulir Pengaturan Acara</h1>
  <form method="post" enctype="multipart/form-data">
    <p>
      <label for="tanggal">Tanggal Acara:</label><br>
      <input id="tanggal" name="tanggal" type="date">
    </p>
    <p>
      <label for="warna">Warna Tema:</label><br>
      <input id="warna" name="warna" type="color" value="#e44d26">
    </p>
  </form>
</body>
</html>`,
    challenge: {
      title: "Lengkapi Formulir Pemesanan dengan Range, Time, Number & File",
      description: "Tambahkan ke dalam form: input type=\"number\" (dengan step), input type=\"range\" (min & max), input type=\"time\", dan input type=\"file\" (dengan atribut accept).",
      checklist: [
        "Memiliki type=\"date\" dan type=\"color\"",
        "Memiliki type=\"number\" dengan atribut step",
        "Memiliki type=\"range\" dengan min dan max",
        "Memiliki type=\"time\" dan type=\"file\" dengan accept"
      ],
      hint: "Tambahkan masing-masing <label> + <input> untuk number, range, time, dan file (misal accept=\"image/*,.pdf\").",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Input Pemilih HTML5</title>
</head>
<body>
  <h1>Formulir Pengaturan Acara</h1>
  <form method="post" enctype="multipart/form-data">
    <p>
      <label for="tanggal">Tanggal Acara:</label><br>
      <input id="tanggal" name="tanggal" type="date">
    </p>
    <p>
      <label for="jam">Waktu Mulai:</label><br>
      <input id="jam" name="jam" type="time">
    </p>
    <p>
      <label for="peserta">Jumlah Kursi (kelipatan 5):</label><br>
      <input id="peserta" name="peserta" type="number" min="5" max="200" step="5">
    </p>
    <p>
      <label for="volume">Tingkat Kecerahan:</label><br>
      <input id="volume" name="volume" type="range" min="0" max="100">
    </p>
    <p>
      <label for="warna">Warna Tema:</label><br>
      <input id="warna" name="warna" type="color" value="#e44d26">
    </p>
    <p>
      <label for="lampiran">Unggah Proposal (PDF):</label><br>
      <input id="lampiran" name="lampiran" type="file" accept=".pdf">
    </p>
  </form>
</body>
</html>`,
      validate: ({ doc }) => {
        if (!doc.querySelector('input[type="date"]') || !doc.querySelector('input[type="color"]')) {
          return { ok: false, msg: "Pertahankan input type=\"date\" dan type=\"color\"." };
        }
        if (!doc.querySelector('input[type="number"][step]')) return { ok: false, msg: "Tambahkan input type=\"number\" dengan atribut step." };
        if (!doc.querySelector('input[type="range"][min][max]')) return { ok: false, msg: "Tambahkan input type=\"range\" dengan atribut min dan max." };
        if (!doc.querySelector('input[type="time"]')) return { ok: false, msg: "Tambahkan input type=\"time\"." };
        if (!doc.querySelector('input[type="file"][accept]')) return { ok: false, msg: "Tambahkan input type=\"file\" dengan atribut accept." };
        return { ok: true, msg: "Luar biasa! Seluruh tipe input pemilih HTML5 berfungsi dengan tepat." };
      }
    },
    quiz: [
      {
        q: "Atribut pada <input type=\"file\"> untuk menyaring jenis file yang boleh dipilih pengguna adalah...",
        options: ["filter", "accept", "allow"],
        answer: 1,
        explain: 'Contoh: accept=".pdf,image/*" membatasi dialog pemilihan file.'
      },
      {
        q: "Agar tombol naik/turun pada <input type=\"number\"> bertambah 10 setiap klik, gunakan atribut...",
        options: ['jump="10"', 'step="10"', 'increment="10"'],
        answer: 1,
        explain: "Atribut step menentukan kelipatan perubahan angka."
      },
      {
        q: "Saat form mengunggah file ke server dengan method=\"post\", nilai atribut enctype yang wajib dipasang pada <form> adalah...",
        options: ["text/plain", "multipart/form-data", "application/json"],
        answer: 1,
        explain: "multipart/form-data diperlukan agar data biner file dapat dikirim lewat POST."
      }
    ]
  },
  {
    id: 25,
    weekId: 4,
    title: "Radio, Checkbox, <fieldset> & <legend>",
    subtitle: "Mengelompokkan pilihan tunggal dan pilihan ganda secara rapi dan aksesibel.",
    theory: `
      <h3>Kelompok Pilihan dalam Formulir</h3>
      <ul>
        <li><code>&lt;fieldset&gt;</code> &amp; <code>&lt;legend&gt;</code>: Membungkus sekumpulan pilihan terkait dengan garis kotak dan judul semantik.</li>
        <li><code>type="radio"</code>: Memilih <strong>satu opsi</strong> saja dalam satu grup. Wajib memiliki <code>name</code> yang identik dan <code>value</code> berbeda.</li>
        <li><code>type="checkbox"</code>: Memilih <strong>lebih dari satu opsi</strong> (atau persetujuan syarat &amp; ketentuan).</li>
      </ul>
    `,
    anatomy: [
      { code: '<fieldset>\n  <legend>Metode Pembayaran</legend>\n  <label><input type="radio" name="bayar" value="transfer" checked> Transfer</label>\n</fieldset>', desc: 'Radio grup dengan nilai bawaan terpilih (checked).' }
    ],
    tip: "Selalu beri atribut value pada radio dan checkbox; jika tidak, browser hanya mengirim teks 'on' tanpa keterangan pilihan!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Radio, Checkbox &amp; Fieldset</title>
</head>
<body>
  <h1>Formulir Konfirmasi Kehadiran</h1>
  <form>
    <fieldset>
      <legend>Mode Kehadiran</legend>
      <label><input type="radio" name="mode" value="luring" checked> Hadir Langsung</label>
      <label><input type="radio" name="mode" value="daring"> Mengikuti Online</label>
    </fieldset>
  </form>
</body>
</html>`,
    challenge: {
      title: "Buat Formulir Survei dengan 2 Fieldset & Persetujuan",
      description: "Tambahkan <fieldset> kedua dengan <legend> berisi minimal 3 checkbox fasilitas/topik (masing-masing punya name dan value), dan tambahkan 1 checkbox persetujuan syarat di bawahnya yang memakai atribut required.",
      checklist: [
        "Memiliki minimal 2 elemen <fieldset> lengkap dengan <legend>",
        "Grup radio memakai name yang sama dan punya value",
        "Minimal 3 checkbox pilihan topik/fasilitas dengan value",
        "Ada 1 checkbox persetujuan dengan atribut required"
      ],
      hint: "Tambahkan <fieldset><legend>Topik Diminati</legend>...</fieldset> berisi 3 checkbox, lalu <label><input type=\"checkbox\" name=\"setuju\" value=\"ya\" required> Saya menyetujui ketentuan.</label>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Radio, Checkbox &amp; Fieldset</title>
</head>
<body>
  <h1>Formulir Konfirmasi Kehadiran</h1>
  <form>
    <fieldset>
      <legend>Mode Kehadiran</legend>
      <label><input type="radio" name="mode" value="luring" checked> Hadir Langsung</label>
      <label><input type="radio" name="mode" value="daring"> Mengikuti Online</label>
    </fieldset>
    <br>
    <fieldset>
      <legend>Sesi yang Diikuti</legend>
      <label><input type="checkbox" name="sesi" value="pagi"> Sesi Pagi</label>
      <label><input type="checkbox" name="sesi" value="siang"> Sesi Siang</label>
      <label><input type="checkbox" name="sesi" value="praktik"> Lokakarya Praktik</label>
    </fieldset>
    <p>
      <label><input type="checkbox" name="setuju" value="ya" required> Saya menyetujui tata tertib acara.</label>
    </p>
    <button type="submit">Kirim Konfirmasi</button>
  </form>
</body>
</html>`,
      validate: ({ doc }) => {
        const fsets = Array.from(doc.querySelectorAll("fieldset"));
        if (fsets.length < 2 || fsets.some(f => !f.querySelector("legend"))) {
          return { ok: false, msg: "Buat minimal 2 <fieldset> yang masing-masing punya <legend>." };
        }
        const radios = Array.from(doc.querySelectorAll('input[type="radio"]'));
        const rNames = new Set(radios.map(r => r.getAttribute("name")));
        if (radios.length < 2 || rNames.size !== 1 || radios.some(r => !r.getAttribute("value"))) {
          return { ok: false, msg: "Grup radio harus memiliki minimal 2 opsi dengan name sama dan value terisi." };
        }
        const checks = Array.from(doc.querySelectorAll('input[type="checkbox"]'));
        if (checks.length < 4 || checks.some(c => !c.getAttribute("value"))) {
          return { ok: false, msg: "Tambahkan minimal 3 checkbox topik + 1 checkbox persetujuan (semua memakai value)." };
        }
        if (!doc.querySelector('input[type="checkbox"][required]')) {
          return { ok: false, msg: "Tambahkan atribut required pada checkbox persetujuan." };
        }
        return { ok: true, msg: "Mantap! Pengelompokan opsi dan persetujuan formulir sudah tepat." };
      }
    },
    quiz: [
      {
        q: "Mengapa elemen radio button dalam satu pertanyaan harus memakai atribut name yang sama?",
        options: ["Agar hanya satu opsi yang bisa dipilih dalam satu waktu", "Supaya tampilannya berjajar horizontal", "Agar otomatis tercentang semua"],
        answer: 0,
        explain: "Browser mengelompokkan radio berdasarkan nilai atribut name."
      },
      {
        q: "Tag yang membungkus kotak grup input form beserta judulnya adalah...",
        options: ["<section> dan <h2>", "<fieldset> dan <legend>", "<details> dan <summary>"],
        answer: 1,
        explain: "<fieldset> dan <legend> dibuat khusus untuk mengelompokkan kontrol formulir."
      },
      {
        q: "Jika checkbox tidak diberi atribut value, nilai bawaan yang dikirim browser saat dicentang adalah...",
        options: ["true", "on", "1"],
        answer: 1,
        explain: "Secara default checkbox mengirim 'on' bila atribut value tidak ditentukan."
      }
    ]
  },
  {
    id: 26,
    weekId: 4,
    title: "Dropdown (<select>, <optgroup>), <textarea> & <datalist>",
    subtitle: "Menyediakan daftar pilihan terkelompok, kotak komentar panjang, dan saran ketik otomatis.",
    theory: `
      <h3>Daftar Pilihan Rapi</h3>
      <ul>
        <li><code>&lt;select&gt;</code> + <code>&lt;optgroup label="..."&gt;</code> + <code>&lt;option value="..."&gt;</code>: Dropdown terkelompok untuk daftar panjang (kota, provinsi, divisi).</li>
        <li><code>&lt;textarea rows="4" cols="40"&gt;</code>: Masukan teks panjang multi-baris.</li>
        <li><code>&lt;input list="id"&gt;</code> + <code>&lt;datalist id="id"&gt;</code>: Memberi saran otomatis saat pengguna mengetik namun tetap mengizinkan input bebas.</li>
      </ul>
    `,
    anatomy: [
      { code: '<select id="divisi" name="divisi">\n  <optgroup label="Teknis">\n    <option value="fe">Frontend</option>\n  </optgroup>\n</select>', desc: 'Mengelompokkan opsi di dalam dropdown.' }
    ],
    tip: "Berbeda dengan <input>, teks awal di dalam <textarea> ditulis di antara tag pembuka dan penutup, bukan di atribut value!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Select, Textarea &amp; Datalist</title>
</head>
<body>
  <h1>Formulir Pendaftaran Seminar</h1>
  <form>
    <p>
      <label for="kota">Asal Kota:</label><br>
      <select id="kota" name="kota">
        <option value="jakarta">Jakarta</option>
        <option value="bandung">Bandung</option>
      </select>
    </p>
  </form>
</body>
</html>`,
    challenge: {
      title: "Gunakan Optgroup, Datalist & Textarea Terlabel",
      description: "Kelompokkan <select> memakai minimal 2 <optgroup> (total minimal 4 <option>), tambahkan <input list=\"daftar-peran\"> yang terhubung ke <datalist id=\"daftar-peran\"> berisi minimal 3 <option>, dan tambahkan <textarea> ber-label.",
      checklist: [
        "<select> memiliki minimal 2 <optgroup> dan total minimal 4 <option>",
        "<input list=\"...\"> terhubung ke <datalist> berisi minimal 3 <option>",
        "<textarea> memiliki id, name, rows, dan <label for>"
      ],
      hint: "Tambahkan <optgroup label=\"Jawa\"> dan <optgroup label=\"Luar Jawa\"> di <select>, tambah <datalist> untuk peran/profesi, serta <textarea id=\"catatan\" name=\"catatan\" rows=\"4\"></textarea>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Select, Textarea &amp; Datalist</title>
</head>
<body>
  <h1>Formulir Pendaftaran Seminar</h1>
  <form>
    <p>
      <label for="kota">Asal Kota:</label><br>
      <select id="kota" name="kota">
        <optgroup label="Pulau Jawa">
          <option value="jakarta">Jakarta</option>
          <option value="bandung">Bandung</option>
          <option value="surabaya">Surabaya</option>
        </optgroup>
        <optgroup label="Luar Pulau Jawa">
          <option value="medan">Medan</option>
          <option value="makassar">Makassar</option>
        </optgroup>
      </select>
    </p>
    <p>
      <label for="peran">Profesi / Bidang:</label><br>
      <input id="peran" name="peran" list="daftar-peran" placeholder="Pilih atau ketik...">
      <datalist id="daftar-peran">
        <option value="Mahasiswa"></option>
        <option value="Pengembang Web"></option>
        <option value="Desainer UI/UX"></option>
      </datalist>
    </p>
    <p>
      <label for="catatan">Harapan Mengikuti Seminar:</label><br>
      <textarea id="catatan" name="catatan" rows="4" cols="38"></textarea>
    </p>
    <button type="submit">Kirim</button>
  </form>
</body>
</html>`,
      validate: ({ doc }) => {
        const sel = doc.querySelector("select");
        if (!sel || sel.querySelectorAll("optgroup").length < 2 || sel.querySelectorAll("option").length < 4) {
          return { ok: false, msg: "Pastikan <select> memiliki minimal 2 <optgroup> dan 4 <option>." };
        }
        const dlInp = doc.querySelector("input[list]");
        const dl = dlInp ? doc.querySelector(`datalist#${dlInp.getAttribute("list")}`) : null;
        if (!dl || dl.querySelectorAll("option").length < 3) {
          return { ok: false, msg: "Hubungkan <input list=\"...\"> ke <datalist> berisi minimal 3 <option>." };
        }
        const ta = doc.querySelector("textarea[rows]");
        if (!ta || !ta.id || !ta.getAttribute("name") || !doc.querySelector(`label[for="${ta.id}"]`)) {
          return { ok: false, msg: "Tambahkan <textarea> dengan id, name, rows, dan <label for>." };
        }
        return { ok: true, msg: "Sempurna! Dropdown terkelompok, datalist, dan textarea sudah benar." };
      }
    },
    quiz: [
      {
        q: "Tag untuk membuat sub-kelompok kategori di dalam menu dropdown <select> adalah...",
        options: ["<fieldset>", "<optgroup>", "<group>"],
        answer: 1,
        explain: "<optgroup label=\"...\"> mengelompokkan daftar <option> di dalam <select>."
      },
      {
        q: "Di manakah nilai teks bawaan untuk <textarea> diletakkan?",
        options: ["Di atribut value=\"...\"", "Di antara tag <textarea> dan </textarea>", "Di atribut placeholder"],
        answer: 1,
        explain: "<textarea> bukan void element; nilai defaultnya ditulis sebagai konten di antara tag pembuka dan penutup."
      },
      {
        q: "Keunggulan <datalist> dibanding <select> adalah...",
        options: ["Pengguna bisa memilih dari saran atau tetap mengetik opsi di luar daftar", "Bisa mengirim gambar", "Tidak butuh atribut id"],
        answer: 0,
        explain: "<datalist> bersifat fleksibel sebagai autocomplete."
      }
    ]
  },
  {
    id: 27,
    weekId: 4,
    title: "Validasi Formulir Bawaan HTML5",
    subtitle: "Menerapkan required, minlength, maxlength, min, max, dan pattern untuk menjaga kualitas data.",
    theory: `
      <h3>Validasi Sisi Klien Tanpa JavaScript</h3>
      <p>HTML5 memungkinkan kita mencegah data tidak valid sebelum dikirim:</p>
      <ul>
        <li><code>required</code>: Kolom wajib diisi.</li>
        <li><code>minlength</code> / <code>maxlength</code>: Panjang karakter minimum &amp; maksimum.</li>
        <li><code>min</code> / <code>max</code>: Batas angka atau tanggal (misal <code>min="17"</code>).</li>
        <li><code>pattern="..."</code>: Pola ekspresi reguler, misal <code>[A-Za-z0-9]{5,12}</code> untuk username 5–12 karakter huruf/angka.</li>
      </ul>
    `,
    anatomy: [
      { code: '<input id="kode" name="kode" type="text" required pattern="[A-Z]{3}-[0-9]{3}" title="Format: ABC-123">', desc: 'Memvalidasi kode berpola huruf kapital dan angka.' }
    ],
    tip: "Validasi HTML5 meningkatkan kenyamanan pengguna secara instan, namun sistem produksi tetap wajib memvalidasi ulang di server!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Validasi Formulir HTML5</title>
</head>
<body>
  <h1>Formulir Verifikasi Anggota</h1>
  <form>
    <p>
      <label for="username">Username (min 5 huruf/angka):</label><br>
      <input id="username" name="username" type="text" required minlength="5" maxlength="20">
    </p>
    <button type="submit">Verifikasi</button>
  </form>
</body>
</html>`,
    challenge: {
      title: "Bangun Formulir Validasi Ketat Multi-Aturan",
      description: "Lengkapi formulir dengan: (1) input teks ber-required + minlength + maxlength, (2) input number ber-required + min + max, (3) input teks ber-pattern + title petunjuk format, dan (4) input email ber-required.",
      checklist: [
        "Input text dengan required, minlength, dan maxlength",
        "Input number dengan required, min, dan max",
        "Input text dengan required, pattern, dan title",
        "Input email dengan required"
      ],
      hint: "Tambahkan input usia (min='17' max='65'), kode anggota (pattern='[A-Z]{2}[0-9]{4}' title='2 huruf kapital diikuti 4 angka'), dan input email required.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Validasi Formulir HTML5</title>
</head>
<body>
  <h1>Formulir Verifikasi Anggota</h1>
  <form>
    <p>
      <label for="username">Username (5–20 karakter):</label><br>
      <input id="username" name="username" type="text" required minlength="5" maxlength="20">
    </p>
    <p>
      <label for="email">Email Aktif:</label><br>
      <input id="email" name="email" type="email" required>
    </p>
    <p>
      <label for="usia">Usia (17–65 tahun):</label><br>
      <input id="usia" name="usia" type="number" required min="17" max="65">
    </p>
    <p>
      <label for="kode">Kode Anggota (contoh: ID2026):</label><br>
      <input id="kode" name="kode" type="text" required pattern="[A-Z]{2}[0-9]{4}" title="Gunakan 2 huruf kapital diikuti 4 angka, misal ID2026">
    </p>
    <button type="submit">Verifikasi</button>
  </form>
</body>
</html>`,
      validate: ({ doc }) => {
        if (!doc.querySelector('input[type="text"][required][minlength][maxlength]')) {
          return { ok: false, msg: "Pastikan ada input text dengan required, minlength, dan maxlength." };
        }
        if (!doc.querySelector('input[type="number"][required][min][max]')) {
          return { ok: false, msg: "Tambahkan input number dengan required, min, dan max." };
        }
        if (!doc.querySelector('input[required][pattern][title]')) {
          return { ok: false, msg: "Tambahkan input dengan required, pattern, dan title penjelas format." };
        }
        if (!doc.querySelector('input[type="email"][required]')) {
          return { ok: false, msg: "Tambahkan input type=\"email\" dengan required." };
        }
        return { ok: true, msg: "Hebat! Seluruh aturan validasi HTML5 telah diterapkan dengan tepat." };
      }
    },
    quiz: [
      {
        q: "Atribut untuk memvalidasi format kode tertentu menggunakan pola Regex adalah...",
        options: ["format", "pattern", "regex"],
        answer: 1,
        explain: "Atribut pattern menerima pola ekspresi reguler JavaScript."
      },
      {
        q: "Ketika pattern gagal dipenuhi, browser menampilkan isi atribut tambahan sebagai petunjuk yaitu...",
        options: ["alt", "title", "label"],
        answer: 1,
        explain: "Browser menyertakan isi atribut title saat pesan kesalahan pattern muncul."
      },
      {
        q: "Apakah validasi HTML5 saja sudah cukup menggantikan validasi di sisi server (backend)?",
        options: ["Ya, tidak perlu validasi server lagi", "Tidak, validasi server tetap wajib demi keamanan data", "Ya, jika memakai required"],
        answer: 1,
        explain: "Validasi sisi klien dapat dilewati pengguna teknis, sehingga backend wajib memvalidasi ulang."
      }
    ]
  },
  {
    id: 28,
    weekId: 4,
    title: "Struktur Semantik HTML5 Modern",
    subtitle: "Merancang arsitektur halaman memakai <header>, <nav>, <main>, <section>, <article>, <aside>, <footer>, dan <time>.",
    theory: `
      <h3>Meninggalkan "Div Soup"</h3>
      <p>Gunakan tag landmark HTML5 agar browser, mesin pencari, dan teknologi bantu memahami tata letak halaman Anda secara tepat:</p>
      <ul>
        <li><code>&lt;header&gt;</code> &amp; <code>&lt;nav&gt;</code>: Kepala halaman dan menu navigasi.</li>
        <li><code>&lt;main&gt;</code>: Konten inti utama yang unik di halaman (hanya 1 buah).</li>
        <li><code>&lt;section&gt;</code>: Bagian tematik halaman (sebaiknya diawali heading).</li>
        <li><code>&lt;article&gt;</code>: Konten mandiri yang utuh (berita, artikel blog, ulasan produk).</li>
        <li><code>&lt;aside&gt;</code>: Konten sampingan terkait (sidebar info, profil penulis).</li>
        <li><code>&lt;footer&gt;</code>: Kaki halaman berisi informasi hak cipta dan tautan pendukung.</li>
      </ul>
    `,
    anatomy: [
      { code: '<article>\n  <h3>Judul Berita</h3>\n  <p><time datetime="2026-12-10">10 Des 2026</time></p>\n</article>', desc: 'Artikel mandiri dengan tanggal terstandar mesin.' }
    ],
    tip: "Setiap <section> idealnya memiliki elemen heading (<h2> atau <h3>) sebagai judul bagiannya.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Majalah Web Semantik</title>
</head>
<body>
  <header>
    <h1>Warta Teknologi Indonesia</h1>
    <nav aria-label="Menu Utama">
      <a href="#terkini">Terkini</a> | <a href="#opini">Opini</a>
    </nav>
  </header>
  <main>
    <section id="terkini">
      <h2>Berita Terkini</h2>
      <article>
        <h3>Standar Web Terbuka Terus Berkembang</h3>
        <p>Terbit: <time datetime="2026-12-10">10 Desember 2026</time></p>
      </article>
    </section>
  </main>
</body>
</html>`,
    challenge: {
      title: "Lengkapi Arsitektur Majalah Web Semantik",
      description: "Tambahkan <article> kedua di dalam <section id=\"terkini\"> (lengkap dengan <time datetime=\"...\">), tambahkan <aside> untuk topik populer/profil redaksi, dan lengkapi halaman dengan <footer>.",
      checklist: [
        "Memiliki seluruh 7 landmark: header, nav, main, section, article, aside, footer",
        "Memiliki minimal 2 <article> dengan tag <time datetime=\"...\">",
        "Memiliki 1 elemen <main> saja"
      ],
      hint: "Tambahkan <article> baru di <section>, lalu tambah <aside><h3>Topik Populer</h3>...</aside> dan <footer><p>&copy; 2026 Warta Teknologi.</p></footer>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Majalah Web Semantik</title>
</head>
<body>
  <header>
    <h1>Warta Teknologi Indonesia</h1>
    <nav aria-label="Menu Utama">
      <a href="#terkini">Terkini</a> | <a href="#opini">Opini</a>
    </nav>
  </header>
  <main>
    <section id="terkini">
      <h2>Berita Terkini</h2>
      <article>
        <h3>Standar Web Terbuka Terus Berkembang</h3>
        <p>Terbit: <time datetime="2026-12-10">10 Desember 2026</time></p>
        <p>Pengembang semakin memprioritaskan aksesibilitas dan performa.</p>
      </article>
      <article id="opini">
        <h3>Mengapa Fondasi HTML Tidak Pernah Usang</h3>
        <p>Terbit: <time datetime="2026-12-09">9 Desember 2026</time></p>
        <p>Semua framework web modern pada akhirnya menghasilkan markup HTML.</p>
      </article>
    </section>
    <aside>
      <h3>Tentang Redaksi</h3>
      <p>Menyajikan artikel teknologi yang mudah dipahami pembaca umum.</p>
    </aside>
  </main>
  <footer>
    <p>&copy; 2026 Warta Teknologi Indonesia.</p>
  </footer>
</body>
</html>`,
      validate: ({ doc }) => {
        for (const t of ["header", "nav", "main", "section", "article", "aside", "footer"]) {
          if (!doc.querySelector(t)) return { ok: false, msg: `Elemen semantik <${t}> belum ada.` };
        }
        if (doc.querySelectorAll("main").length !== 1) return { ok: false, msg: "Hanya boleh ada 1 elemen <main>." };
        if (doc.querySelectorAll("article").length < 2) return { ok: false, msg: "Tambahkan minimal 2 <article>." };
        if (doc.querySelectorAll("time[datetime]").length < 2) return { ok: false, msg: "Setiap artikel harus memakai <time datetime=\"...\">." };
        return { ok: true, msg: "Sempurna! Arsitektur HTML5 semantik Anda sudah standar industri." };
      }
    },
    quiz: [
      {
        q: "Tag semantik yang tepat untuk membungkus satu kartu artikel blog atau berita mandiri adalah...",
        options: ["<aside>", "<article>", "<nav>"],
        answer: 1,
        explain: "<article> merepresentasikan konten mandiri yang tetap masuk akal meski didistribusikan terpisah (seperti RSS)."
      },
      {
        q: "Berapa banyak elemen <main> yang boleh tampil secara bersamaan pada satu halaman?",
        options: ["Sebanyak mungkin", "Maksimal 1 elemen <main>", "Minimal 3 elemen <main>"],
        answer: 1,
        explain: "Halaman web hanya memiliki satu konten utama unik yang dibungkus <main>."
      },
      {
        q: "Format tanggal di dalam atribut datetime pada tag <time> sebaiknya ditulis...",
        options: ["YYYY-MM-DD (misal 2026-12-10)", "DD/MM/YY", "Teks bebas saja"],
        answer: 0,
        explain: "Format ISO 8601 (YYYY-MM-DD) mudah dipahami oleh browser dan mesin pencari."
      }
    ]
  },
  {
    id: 29,
    weekId: 4,
    title: "Aksesibilitas (a11y), ARIA & Metadata Open Graph",
    subtitle: "Menerapkan skip link, aria-label, role, serta meta Open Graph untuk pratinjau media sosial.",
    theory: `
      <h3>Standar Web Inklusif &amp; Siap Dibagikan</h3>
      <ul>
        <li><strong>Skip Link</strong>: Tautan pertama di dalam <code>&lt;body&gt;</code> menuju <code>#konten-utama</code> agar pengguna keyboard bisa melompati menu header.</li>
        <li><strong>Atribut ARIA</strong>: Gunakan <code>aria-label</code> pada beberapa <code>&lt;nav&gt;</code> atau tombol ikon, dan <code>role="status"</code> untuk pesan notifikasi.</li>
        <li><strong>Metadata Open Graph</strong>: Tag <code>&lt;meta property="og:title"&gt;</code> dan <code>og:description</code> agar tautan website tampil cantik saat dibagikan di WhatsApp/media sosial.</li>
      </ul>
    `,
    anatomy: [
      { code: '<meta property="og:title" content="Judul Bagikan">', desc: 'Menentukan judul kartu pratinjau saat link dibagikan.' },
      { code: '<a href="#konten-utama">Lewati ke konten utama</a>', desc: 'Skip link untuk navigasi keyboard cepat.' }
    ],
    tip: "Gunakan landmark asli HTML (<nav>, <main>, <button>) terlebih dahulu sebelum menambahkan role ARIA.",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="description" content="Portal panduan HTML5 inklusif untuk umum.">
  <meta property="og:title" content="Portal Panduan HTML5">
  <title>Aksesibilitas &amp; SEO HTML5</title>
</head>
<body>
  <a href="#konten-utama">Lewati ke konten utama</a>
  <header>
    <h1>Portal Informasi Publik</h1>
    <nav aria-label="Navigasi Atas">
      <a href="#konten-utama">Beranda</a>
    </nav>
  </header>
  <main id="konten-utama">
    <h2>Prinsip Aksesibilitas</h2>
    <p>Semua pengguna memiliki hak akses informasi yang setara.</p>
  </main>
</body>
</html>`,
    challenge: {
      title: "Audit Aksesibilitas & Open Graph Lengkap",
      description: "Tambahkan <meta property=\"og:description\"> dan <meta property=\"og:type\" content=\"website\"> di <head>, tambahkan tombol ikon ber-aria-label, tambahkan elemen ber-role=\"status\", dan buat <footer> dengan <nav aria-label=\"Navigasi Bawah\">.",
      checklist: [
        "Memiliki meta og:title, og:description, dan og:type",
        "Memiliki skip link ke #konten-utama",
        "Memiliki minimal 2 <nav> dengan aria-label berbeda",
        "Memiliki tombol ber-aria-label dan elemen ber-role=\"status\""
      ],
      hint: "Tambahkan meta og:description & og:type di <head>, tambah <button type=\"button\" aria-label=\"Cetak halaman\">Cetak</button> dan <p role=\"status\">Halaman terverifikasi.</p>, serta <footer><nav aria-label=\"Navigasi Bawah\">...</nav></footer>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Portal panduan HTML5 inklusif untuk umum.">
  <meta property="og:title" content="Portal Panduan HTML5">
  <meta property="og:description" content="Panduan lengkap menyusun website yang ramah aksesibilitas dan mesin pencari.">
  <meta property="og:type" content="website">
  <title>Aksesibilitas &amp; SEO HTML5</title>
</head>
<body>
  <a href="#konten-utama">Lewati ke konten utama</a>
  <header>
    <h1>Portal Informasi Publik</h1>
    <nav aria-label="Navigasi Atas">
      <a href="#konten-utama">Beranda</a>
    </nav>
  </header>
  <main id="konten-utama">
    <h2>Prinsip Aksesibilitas</h2>
    <p>Semua pengguna memiliki hak akses informasi yang setara.</p>
    <button type="button" aria-label="Buka informasi bantuan">?</button>
    <p role="status">Status: Dokumen memenuhi standar aksesibilitas dasar.</p>
  </main>
  <footer>
    <nav aria-label="Navigasi Bawah">
      <a href="#konten-utama">Kembali ke Atas</a>
    </nav>
  </footer>
</body>
</html>`,
      validate: ({ doc }) => {
        if (!doc.querySelector('meta[property="og:title"]') || !doc.querySelector('meta[property="og:description"]') || !doc.querySelector('meta[property="og:type"]')) {
          return { ok: false, msg: "Lengkapi <head> dengan meta og:title, og:description, dan og:type." };
        }
        if (!doc.querySelector('a[href="#konten-utama"]') || !doc.getElementById("konten-utama")) {
          return { ok: false, msg: "Pertahankan skip link dan id=\"konten-utama\"." };
        }
        const navs = Array.from(doc.querySelectorAll("nav[aria-label]")).map(n => n.getAttribute("aria-label"));
        if (navs.length < 2 || new Set(navs).size < 2) {
          return { ok: false, msg: "Buat minimal 2 <nav> dengan nilai aria-label yang berbeda." };
        }
        if (!doc.querySelector("button[aria-label]") || !doc.querySelector('[role="status"]')) {
          return { ok: false, msg: "Tambahkan <button aria-label=\"...\"> dan elemen dengan role=\"status\"." };
        }
        return { ok: true, msg: "Brilian! Halaman Anda ramah aksesibilitas dan siap dibagikan di media sosial." };
      }
    },
    quiz: [
      {
        q: "Fungsi utama metadata Open Graph (og:title, og:description) adalah...",
        options: ["Mengatur tampilan kartu pratinjau saat URL dibagikan di media sosial/chat", "Mempercepat rendering tabel", "Mengubah font halaman"],
        answer: 0,
        explain: "Protokol Open Graph dibaca oleh WhatsApp, Telegram, Facebook, dan LinkedIn untuk membuat preview tautan."
      },
      {
        q: "Apa kegunaan Skip Link di bagian paling atas <body>?",
        options: ["Menghapus menu navigasi", "Memungkinkan pengguna keyboard melompat langsung ke konten utama", "Menutup tab browser"],
        answer: 1,
        explain: "Skip link menghemat puluhan ketukan tombol Tab bagi pengguna keyboard atau screen reader."
      },
      {
        q: "Jika halaman memiliki navigasi di header dan footer, cara membedakannya bagi pembaca layar adalah...",
        options: ["Memberi atribut aria-label yang jelas pada masing-masing <nav>", "Mengganti salah satu menjadi <p>", "Menghapus semua tautan"],
        answer: 0,
        explain: "aria-label membedakan dua landmark sejenis di dalam satu halaman."
      }
    ]
  },
  {
    id: 30,
    weekId: 4,
    title: "Proyek Akhir Hari 30: Situs Portofolio & Layanan Lengkap",
    subtitle: "Menyatukan seluruh materi 30 hari ke dalam satu dokumen HTML5 tingkat mahir yang utuh.",
    theory: `
      <h3>Selamat Memasuki Hari ke-30!</h3>
      <p>Pada proyek puncak kelulusan ini, Anda membangun halaman <strong>Portofolio &amp; Layanan Profesional</strong> secara utuh hanya dengan HTML5 murni. Pastikan seluruh kompetensi selama 30 hari hadir dalam satu halaman harmonis:</p>
      <ul>
        <li>Dokumen HTML5 lengkap + metadata SEO &amp; Open Graph.</li>
        <li>Struktur semantik lengkap (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;footer&gt;</code>).</li>
        <li>Visual ber-caption (<code>&lt;figure&gt;</code> + <code>&lt;img alt&gt;</code>), daftar keahlian (<code>&lt;ul&gt;</code>), dan FAQ interaktif (<code>&lt;details&gt;</code>).</li>
        <li>Tabel paket layanan terstruktur (<code>&lt;table&gt;</code> + <code>&lt;caption&gt;</code> + <code>&lt;thead&gt;</code> + <code>&lt;tbody&gt;</code>).</li>
        <li>Formulir konsultasi bervalidasi HTML5 (<code>&lt;form&gt;</code>, <code>&lt;label&gt;</code>, <code>required</code>, tombol submit).</li>
      </ul>
    `,
    anatomy: [
      { code: '<!DOCTYPE html> -> <header> -> <main> (<section> + <article> + <table> + <form>) -> <aside> -> <footer>', desc: 'Cetak biru lengkap sebuah dokumen web HTML5 profesional.' }
    ],
    tip: "Setelah proyek akhir ini lulus pemeriksaan, kunjungi tab 'Sertifikat' di atas untuk mencetak Sertifikat Penyelesaian 30 Hari Belajar HTML!",
    starterCode: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Portofolio resmi dan layanan pembuatan solusi digital.">
  <meta property="og:title" content="Studio Digital Nusantara">
  <title>Proyek Akhir — Studio Digital Nusantara</title>
</head>
<body>
  <a href="#konten">Lewati ke konten utama</a>
  <header>
    <h1>Studio Digital Nusantara</h1>
    <nav aria-label="Navigasi Utama">
      <a href="#layanan">Layanan</a> |
      <a href="#harga">Paket Harga</a> |
      <a href="#konsultasi">Konsultasi</a>
    </nav>
  </header>

  <main id="konten">
    <section id="layanan">
      <h2>Profil &amp; Layanan</h2>
      <figure>
        <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='95'><rect width='260' height='95' rx='10' fill='%23e44d26'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='16' font-weight='bold'>STUDIO DIGITAL</text></svg>" alt="Identitas Studio Digital Nusantara" width="260" height="95">
        <figcaption>Identitas visual layanan pengembangan web.</figcaption>
      </figure>
      <article>
        <h3>Pengembangan Struktur Web Standar Industri</h3>
        <p>Mengutamakan kecepatan, aksesibilitas, dan kerapian kode HTML5.</p>
        <ul>
          <li>Audit Struktur Semantik</li>
          <li>Optimasi Aksesibilitas &amp; Formulir</li>
        </ul>
      </article>
    </section>

    <section id="harga">
      <h2>Tabel Paket Layanan</h2>
      <table border="1" cellpadding="8">
        <caption>Estimasi Paket Tahun 2026</caption>
        <thead>
          <tr><th scope="col">Paket</th><th scope="col">Estimasi Waktu</th><th scope="col">Biaya</th></tr>
        </thead>
        <tbody>
          <tr><td>Dasar</td><td>3 Hari</td><td>Rp750.000</td></tr>
          <tr><td>Profesional</td><td>7 Hari</td><td>Rp1.500.000</td></tr>
        </tbody>
      </table>
    </section>

    <section id="konsultasi">
      <h2>Formulir Konsultasi</h2>
      <!-- Lengkapi formulir konsultasi dengan label dan validasi required di sini -->
    </section>

    <aside>
      <h3>Tanya Jawab Singkat</h3>
      <details>
        <summary>Apakah tersedia garansi revisi struktur?</summary>
        <p>Ya, termasuk dukungan peninjauan kode selama 14 hari.</p>
      </details>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Studio Digital Nusantara.</p>
  </footer>
</body>
</html>`,
    challenge: {
      title: "Proyek Kelulusan: Lengkapi Formulir Konsultasi & Verifikasi Total",
      description: "Lengkapi <section id=\"konsultasi\"> dengan <form> yang memiliki minimal 3 bidang terlabel (Nama text required, Email email required, dan Pesan <textarea> required) serta tombol <button type=\"submit\">.",
      checklist: [
        "Kerangka HTML5 lengkap + meta description + og:title",
        "Seluruh landmark semantik lengkap (header, nav, main, section, article, aside, footer)",
        "Terdapat <figure> ber-alt, <ul>, <table> lengkap, dan <details>",
        "Di dalam #konsultasi ada <form> dengan input Nama (required), Email (required), <textarea> (required), label terhubung, dan tombol submit"
      ],
      hint: "Tambahkan di #konsultasi: <form><p><label for=\"nama\">Nama:</label><br><input id=\"nama\" name=\"nama\" type=\"text\" required></p><p><label for=\"email\">Email:</label><br><input id=\"email\" name=\"email\" type=\"email\" required></p><p><label for=\"pesan\">Kebutuhan:</label><br><textarea id=\"pesan\" name=\"pesan\" rows=\"3\" required></textarea></p><button type=\"submit\">Kirim Permintaan</button></form>.",
      solution: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Portofolio resmi dan layanan pembuatan solusi digital.">
  <meta property="og:title" content="Studio Digital Nusantara">
  <title>Proyek Akhir — Studio Digital Nusantara</title>
</head>
<body>
  <a href="#konten">Lewati ke konten utama</a>
  <header>
    <h1>Studio Digital Nusantara</h1>
    <nav aria-label="Navigasi Utama">
      <a href="#layanan">Layanan</a> |
      <a href="#harga">Paket Harga</a> |
      <a href="#konsultasi">Konsultasi</a>
    </nav>
  </header>

  <main id="konten">
    <section id="layanan">
      <h2>Profil &amp; Layanan</h2>
      <figure>
        <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='95'><rect width='260' height='95' rx='10' fill='%23e44d26'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='16' font-weight='bold'>STUDIO DIGITAL</text></svg>" alt="Identitas Studio Digital Nusantara" width="260" height="95">
        <figcaption>Identitas visual layanan pengembangan web.</figcaption>
      </figure>
      <article>
        <h3>Pengembangan Struktur Web Standar Industri</h3>
        <p>Mengutamakan kecepatan, aksesibilitas, dan kerapian kode HTML5.</p>
        <ul>
          <li>Audit Struktur Semantik</li>
          <li>Optimasi Aksesibilitas &amp; Formulir</li>
        </ul>
      </article>
    </section>

    <section id="harga">
      <h2>Tabel Paket Layanan</h2>
      <table border="1" cellpadding="8">
        <caption>Estimasi Paket Tahun 2026</caption>
        <thead>
          <tr><th scope="col">Paket</th><th scope="col">Estimasi Waktu</th><th scope="col">Biaya</th></tr>
        </thead>
        <tbody>
          <tr><td>Dasar</td><td>3 Hari</td><td>Rp750.000</td></tr>
          <tr><td>Profesional</td><td>7 Hari</td><td>Rp1.500.000</td></tr>
        </tbody>
      </table>
    </section>

    <section id="konsultasi">
      <h2>Formulir Konsultasi</h2>
      <form action="#" method="post">
        <p>
          <label for="nama">Nama Lengkap:</label><br>
          <input id="nama" name="nama" type="text" required minlength="3">
        </p>
        <p>
          <label for="email">Email:</label><br>
          <input id="email" name="email" type="email" required>
        </p>
        <p>
          <label for="pesan">Ringkasan Kebutuhan:</label><br>
          <textarea id="pesan" name="pesan" rows="3" required></textarea>
        </p>
        <button type="submit">Kirim Permintaan</button>
      </form>
    </section>

    <aside>
      <h3>Tanya Jawab Singkat</h3>
      <details>
        <summary>Apakah tersedia garansi revisi struktur?</summary>
        <p>Ya, termasuk dukungan peninjauan kode selama 14 hari.</p>
      </details>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Studio Digital Nusantara.</p>
  </footer>
</body>
</html>`,
      validate: ({ raw, doc }) => {
        if (!/<!doctype\s+html>/i.test(raw)) return { ok: false, msg: "Sertakan <!DOCTYPE html>." };
        for (const t of ["header", "nav", "main", "section", "article", "aside", "footer", "figure", "table", "details"]) {
          if (!doc.querySelector(t)) return { ok: false, msg: `Elemen <${t}> harus tersedia di proyek akhir.` };
        }
        const form = doc.querySelector("#konsultasi form");
        if (!form) return { ok: false, msg: "Tambahkan <form> di dalam bagian #konsultasi." };
        if (!form.querySelector('input[type="text"][required]') || !form.querySelector('input[type="email"][required]') || !form.querySelector('textarea[required]')) {
          return { ok: false, msg: "Formulir wajib memiliki input text (required), input email (required), dan <textarea> (required)." };
        }
        if (!form.querySelector('button[type="submit"]')) return { ok: false, msg: "Tambahkan tombol <button type=\"submit\">." };
        return { ok: true, msg: "Selamat! Anda telah menyelesaikan seluruh 30 Hari Belajar HTML dengan sangat gemilang!" };
      }
    },
    quiz: [
      {
        q: "Mengapa HTML5 semantik penting sebelum mempelajari CSS dan JavaScript?",
        options: [
          "Karena struktur yang bersih memudahkan penataan CSS, interaksi JS, SEO, dan aksesibilitas",
          "Karena CSS tidak bisa berjalan tanpa tag <article>",
          "Karena JavaScript hanya membaca <aside>"
        ],
        answer: 0,
        explain: "HTML semantik yang kokoh menjadi pondasi utama bagi CSS dan JavaScript."
      },
      {
        q: "Kombinasi manakah yang menunjukkan praktik terbaik formulir HTML5?",
        options: [
          "Input tanpa label dan hanya memakai placeholder",
          "Label terhubung via for/id, tipe input sesuai, dan atribut validasi seperti required",
          "Menaruh form di dalam <head>"
        ],
        answer: 1,
        explain: "Formulir profesional memadukan label eksplisit, tipe input tepat, dan validasi bawaan."
      },
      {
        q: "Langkah terbaik setelah menuntaskan seluruh 30 hari HTML adalah...",
        options: [
          "Melanjutkan belajar CSS untuk tata letak visual lalu JavaScript untuk interaktivitas",
          "Menghapus seluruh tag semantik",
          "Tidak pernah memakai <!DOCTYPE html>"
        ],
        answer: 0,
        explain: "Urutan belajar web yang ideal adalah HTML (struktur) -> CSS (tampilan) -> JavaScript (logika)."
      }
    ]
  }
];

window.PLAYGROUND_PRESETS = {
  portofolio: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Profil Portofolio</title>
</head>
<body>
  <header>
    <h1>Nadia Kusuma — Penulis &amp; Desainer Web</h1>
    <nav aria-label="Menu">
      <a href="#tentang">Tentang</a> | <a href="#karya">Karya</a> | <a href="#kontak">Kontak</a>
    </nav>
  </header>
  <main>
    <section id="tentang">
      <h2>Tentang Saya</h2>
      <p>Membangun pengalaman baca web yang bersih dan terstruktur.</p>
    </section>
    <section id="karya">
      <h2>Keahlian Utama</h2>
      <ul>
        <li>Arsitektur Informasi HTML5</li>
        <li>Audit Aksesibilitas Web</li>
      </ul>
    </section>
    <section id="kontak">
      <h2>Hubungi</h2>
      <p>Email: <a href="mailto:halo@nadiakusuma.id">halo@nadiakusuma.id</a></p>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 Nadia Kusuma.</p>
  </footer>
</body>
</html>`,
  laporan: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Laporan Penjualan</title>
</head>
<body>
  <h1>Laporan Penjualan Kuartal I</h1>
  <table border="1" cellpadding="8">
    <caption>Rekap Penjualan Produk Digital</caption>
    <thead>
      <tr>
        <th scope="col">Produk</th>
        <th scope="col">Unit Terjual</th>
        <th scope="col">Pendapatan</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">E-Book Panduan HTML</th>
        <td>140</td>
        <td>Rp7.000.000</td>
      </tr>
      <tr>
        <th scope="row">Template Dokumen</th>
        <td>85</td>
        <td>Rp4.250.000</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">Total</th>
        <td>225</td>
        <td>Rp11.250.000</td>
      </tr>
    </tfoot>
  </table>
</body>
</html>`,
  registrasi: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Formulir Pendaftaran Acara</title>
</head>
<body>
  <h1>Registrasi Lokakarya Web</h1>
  <form action="#" method="post">
    <fieldset>
      <legend>Identitas Peserta</legend>
      <p>
        <label for="nama">Nama Lengkap:</label><br>
        <input id="nama" name="nama" type="text" required minlength="3">
      </p>
      <p>
        <label for="email">Email:</label><br>
        <input id="email" name="email" type="email" required>
      </p>
      <p>
        <label for="sesi">Pilih Sesi:</label><br>
        <select id="sesi" name="sesi">
          <option value="dasar">Sesi Dasar HTML</option>
          <option value="mahir">Sesi Semantik &amp; Aksesibilitas</option>
        </select>
      </p>
      <button type="submit">Daftar Sekarang</button>
    </fieldset>
  </form>
</body>
</html>`,
  artikel: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Artikel Blog Semantik</title>
</head>
<body>
  <header>
    <h1>Jurnal Web Terbuka</h1>
  </header>
  <main>
    <article>
      <h2>Mengapa Struktur HTML Menentukan Kualitas Situs?</h2>
      <p>Diterbitkan pada <time datetime="2026-12-10">10 Desember 2026</time></p>
      <p>Struktur dokumen yang jelas membantu pembaca, mesin pencari, serta teknologi bantu menavigasi konten dengan mudah.</p>
      <details>
        <summary>Ringkasan Poin Utama</summary>
        <p>Gunakan tag semantik sesuai fungsinya, jaga urutan heading, dan lengkapi atribut aksesibilitas.</p>
      </details>
    </article>
  </main>
  <footer>
    <p>&copy; 2026 Jurnal Web Terbuka.</p>
  </footer>
</body>
</html>`
};

