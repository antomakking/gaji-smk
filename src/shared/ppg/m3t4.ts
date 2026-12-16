import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Buku Ajar Pembelajaran Mendalam dan Asesmen Umum (PPG 2025), Topik 4';

export const TOPIK: Topik = {
  id: 'm3t4',
  judul: 'Menerapkan Pendekatan Culturally Responsive Teaching (CRT)',
  ringkas:
    'Menjadikan budaya, pengalaman, dan perspektif murid sebagai sumber daya utama pembelajaran: tujuh aspek CRT menurut Geneva Gay, lima langkah pembelajaran CRT, studi kasus dengan siklus inkuiri kolaboratif, dan kaitannya dengan UbD, diferensiasi, serta TaRL.',
  tujuan: [
    'Menelaah prinsip dan konsep pendekatan Culturally Responsive Teaching (CRT).',
    'Memecahkan kasus pembelajaran dengan CRT melalui siklus inkuiri kolaboratif.',
    'Merancang pembelajaran berbasis pendekatan CRT.',
  ],
  sesi: [
    // ───────────────────────── S1 MULAI ─────────────────────────
    {
      id: 'm3t4s1',
      alur: 'mulai',
      judul: 'Menjembatani Perbedaan Budaya Murid',
      menit: 25,
      tujuan: [
        'Memahami tujuh aspek utama CRT menurut Geneva Gay.',
        'Merefleksikan sejauh mana praktik mengajar Anda sudah responsif budaya.',
      ],
      pemantik: ['Sejauh mana latar belakang budaya, bahasa, dan pengalaman murid Anda sudah hadir dalam pembelajaran di kelas?'],
      bacaan: [
        p('Murid membawa keunikan masing-masing ke kelas: bahasa, kebiasaan, nilai, dan cara berpikir yang berakar dari budayanya. Pembelajaran yang bermakna harus mampu merespons keberagaman ini. Teori **funds of knowledge** (Moll dkk., 1992) menekankan pemanfaatan latar belakang budaya dan pengalaman murid sebagai dasar belajar, sehingga materi terhubung dengan kehidupan nyata dan motivasi meningkat.'),
        p('**Culturally Responsive Teaching (CRT)** adalah pendekatan yang memakai karakteristik budaya, pengalaman, dan perspektif murid dari beragam latar sebagai pondasi untuk mengajar lebih efektif. Geneva Gay (2000) menguraikan aspek-aspek utamanya.'),
        daftar([
          '**Mengakui dan menghargai keberagaman budaya** — bukan sekadar toleransi, tetapi aktif menghormati budaya, bahasa, dan pengalaman murid; aset budaya ini sering diabaikan bahkan dianggap kekurangan.',
          '**Guru sebagai pembelajar** — terus belajar tentang gaya komunikasi, preferensi belajar, nilai, dan norma budaya murid, serta merefleksikan bias budayanya sendiri.',
          '**Kurikulum yang relevan secara budaya** — memasukkan sejarah, perspektif, sastra, seni, musik, dan kontribusi kelompok budaya yang beragam agar murid merasa memiliki.',
          '**Komunikasi yang sesuai** — peka terhadap perbedaan komunikasi langsung/tidak langsung, verbal/nonverbal, dan waktu tunggu respons.',
          '**Manajemen kelas yang responsif** — melampaui pendekatan hukuman; membangun komunitas belajar, hubungan positif, dan regulasi diri.',
          '**Ekspektasi tinggi untuk semua murid** — menolak model defisit yang mengaitkan kesulitan akademik dengan latar budaya.',
          '**Membangun dari pengalaman awal murid** — sengaja memakai pengetahuan dan kerangka acuan murid sebagai dasar pembelajaran baru.',
        ], 'Tujuh aspek utama CRT (Gay, 2000)', true),
        p('Buku ajar menyediakan **instrumen refleksi awal** berisi 20 pernyataan yang dikelompokkan sesuai aspek di atas, dinilai dengan skala 1–5.'),
        tabel(['Skala', 'Arti'], [
          ['1 – Belum pernah', 'Belum pernah dilakukan atau belum terpikirkan'],
          ['2 – Jarang', 'Hanya sesekali, insidental'],
          ['3 – Kadang-kadang', 'Berkala, tetapi belum konsisten'],
          ['4 – Sering', 'Cukup sering dan konsisten'],
          ['5 – Kebiasaan', 'Sudah menjadi bagian integral pengajaran'],
        ], 'Skala refleksi (Tabel 4.1)'),
        p('Contoh pernyataannya: "Saya memandang keberagaman budaya murid sebagai aset, bukan hambatan"; "Saya merefleksikan bias yang mungkin memengaruhi penilaian saya terhadap murid"; "Saya mempertimbangkan bahwa perilaku murid mungkin berakar pada norma budayanya sebelum mengambil tindakan disipliner". Refleksi ini menjadi umpan balik pribadi menuju kelas yang inklusif dan saling menghargai.'),
      ],
      poin: [
        'CRT menjadikan budaya murid sebagai sumber daya, bukan hambatan.',
        'Funds of knowledge: latar belakang dan pengalaman murid adalah dasar belajar.',
        'Tujuh aspek CRT: menghargai keberagaman, guru pembelajar, kurikulum relevan, komunikasi, manajemen kelas, ekspektasi tinggi, membangun dari pengalaman awal.',
        'CRT menolak model defisit.',
        'Instrumen refleksi awal memakai skala 1–5.',
      ],
      tugas: {
        petunjuk: 'Isilah refleksi awal secara jujur berdasarkan tujuh aspek CRT. Gunakan skala 1–5 untuk menilai diri Anda.',
        isian: [
          'Beri skor 1–5 untuk diri Anda pada tiap aspek CRT (contoh: menghargai keberagaman = 4, guru pembelajar = 3, ...). Aspek mana skor tertinggi dan terendah?',
          'Ceritakan keragaman budaya, bahasa, atau latar belakang murid di kelas Anda. Bagaimana selama ini Anda menanggapinya?',
          'Bias atau asumsi apa yang mungkin pernah memengaruhi cara Anda memperlakukan atau menilai murid tertentu?',
        ],
      },
      cek: [
        Q('Apa yang dimaksud teori funds of knowledge?', [
          'Memanfaatkan latar belakang budaya dan pengalaman murid sebagai dasar pembelajaran',
          'Mengukur pengetahuan murid dengan tes standar',
          'Menyediakan dana untuk sumber belajar',
          'Mengutamakan pengetahuan dari buku teks',
        ], 'Moll dkk. (1992) menekankan pengalaman dan budaya murid sebagai modal belajar.'),
        Q('Sikap CRT terhadap "model defisit" adalah...', [
          'Menolaknya, karena semua murid mampu berprestasi tinggi bila diajar secara relevan budaya',
          'Menerimanya sebagai penjelasan kesulitan belajar murid',
          'Menggunakannya untuk mengelompokkan murid',
          'Menerapkannya hanya pada murid pendatang',
        ], 'Aspek ekspektasi tinggi: CRT tegas menolak mengaitkan kesulitan akademik dengan latar budaya.'),
        Q('Manajemen kelas yang responsif budaya menekankan...', [
          'Pembangunan komunitas belajar, hubungan positif, dan regulasi diri, melampaui pendekatan hukuman',
          'Hukuman yang tegas dan seragam bagi semua',
          'Pemisahan murid berdasarkan suku',
          'Larangan penggunaan bahasa daerah di kelas',
        ], 'Gay (2000) menekankan manajemen kelas yang melampaui pendekatan hukuman.'),
      ],
      sumber: `${SUMBER} subbab 4.1`,
    },

    // ───────────────────────── S2 KONSEP ─────────────────────────
    {
      id: 'm3t4s2',
      alur: 'konsep',
      judul: 'Penerapan Culturally Responsive Teaching pada Pembelajaran',
      menit: 20,
      tujuan: [
        'Menjelaskan peran budaya dan kesadaran multikultural dalam CRT.',
        'Menguraikan lima langkah pembelajaran CRT.',
      ],
      bacaan: [
        p('Guru perlu merancang kegiatan yang tidak hanya mencapai tujuan akademik, tetapi juga menciptakan lingkungan belajar yang **nyaman, aman, dan mendukung partisipasi aktif**, terlebih ketika keberagaman budaya hadir dalam kehidupan murid.'),
        p('CRT menyatukan kebiasaan, karakteristik, pengalaman, dan perspektif budaya murid sebagai **sumber daya utama** pembelajaran. Budaya menjadi **lensa** dalam menyampaikan pengetahuan dan keterampilan, sekaligus mendorong perkembangan pribadi, sosial, budaya, dan kewarganegaraan. CRT juga membangun **ruang dialog** agar setiap murid merasa diakui dan dihargai, apa pun latar belakangnya.'),
        kotak('penting', 'Guru CRT memerlukan kesadaran multikultural yang kritis: kemampuan menguji secara objektif nilai, kepercayaan, dan persepsi dirinya sendiri. Refleksi ini menumbuhkan kepekaan dan apresiasi terhadap budaya lain, memperkuat keterampilan interpersonal, dan membantu guru menantang stereotip serta prasangka (Aceves & Orosco, 2014).', 'Kesadaran multikultural'),
        p('Jadi, selain untuk capaian akademik, CRT diterapkan untuk menciptakan lingkungan belajar yang **aman, nyaman, inklusif, dan berpihak pada murid**.'),
        daftar([
          '**Identitas diri murid** — murid diajak mengenal identitas budayanya yang berkaitan dengan materi.',
          '**Pemahaman budaya** — murid mengonstruksi pemahaman budaya bersama ilmu pengetahuan baru dari berbagai sumber.',
          '**Kolaborasi** — murid bekerja dalam kelompok membahas konsep dan perspektif budaya.',
          '**Berpikir kritis untuk refleksi** — murid membandingkan hasil diskusinya dengan teori, dibimbing guru.',
          '**Konstruksi transformatif** — murid menyajikan pemahamannya melalui sebuah proyek.',
        ], 'Lima langkah pembelajaran CRT (Gay, 2000)', true),
        kotak('contoh', 'Materi pemasaran digital (Bisnis Digital). (1) Identitas: murid menceritakan produk khas daerah asal atau usaha keluarganya. (2) Pemahaman budaya: mencari informasi tentang cara produk itu dipasarkan secara tradisional dan daring. (3) Kolaborasi: kelompok lintas daerah membandingkan pola promosi. (4) Refleksi kritis: membandingkan temuan dengan konsep bauran pemasaran. (5) Konstruksi transformatif: membuat konten promosi digital untuk produk lokal tersebut.', 'Ilustrasi konteks SMK (bukan isi dokumen)'),
      ],
      poin: [
        'Budaya murid adalah sumber daya utama dan lensa pembelajaran.',
        'CRT membangun ruang dialog agar murid merasa diakui.',
        'Kesadaran multikultural kritis membantu guru menantang stereotip dan prasangka.',
        'Lima langkah: identitas diri, pemahaman budaya, kolaborasi, berpikir kritis untuk refleksi, konstruksi transformatif.',
      ],
      cek: [
        Q('Urutan langkah pembelajaran CRT menurut Gay (2000) yang benar adalah...', [
          'Identitas diri – pemahaman budaya – kolaborasi – berpikir kritis untuk refleksi – konstruksi transformatif',
          'Kolaborasi – identitas diri – proyek – pemahaman budaya – refleksi',
          'Pemahaman budaya – konstruksi transformatif – identitas diri – kolaborasi – refleksi',
          'Refleksi – kolaborasi – identitas diri – proyek – pemahaman budaya',
        ], 'Langkah dimulai dari mengenal identitas budaya dan diakhiri dengan proyek.'),
        Q('Pada langkah "konstruksi transformatif", murid...', [
          'Menyajikan pemahamannya melalui sebuah proyek',
          'Mengenal identitas budayanya',
          'Berdiskusi dalam kelompok',
          'Menghafal teori dari buku',
        ], 'Konstruksi transformatif adalah tahap akhir berupa proyek.'),
        Q('Manfaat kesadaran multikultural kritis bagi guru adalah...', [
          'Membantu guru menguji nilai dan persepsinya sendiri serta menantang stereotip',
          'Membuat guru menyeragamkan budaya kelas',
          'Membuat guru menghindari topik budaya',
          'Mempercepat penyelesaian materi',
        ], 'Aceves & Orosco (2014) dikutip buku ajar tentang manfaat kesadaran multikultural.'),
      ],
      sumber: `${SUMBER} subbab 4.2`,
    },

    // ───────────────────────── S3 KOLABORASI ─────────────────────────
    {
      id: 'm3t4s3',
      alur: 'kolaborasi',
      judul: 'Studi Kasus Pembelajaran dengan Pendekatan CRT',
      menit: 25,
      tujuan: [
        'Menganalisis kasus pembelajaran dengan sudut pandang CRT.',
        'Menggunakan siklus inkuiri kolaboratif untuk menyusun solusi.',
      ],
      bacaan: [
        p('Studi kasus memperluas wawasan guru dalam merancang pembelajaran yang responsif budaya. Menurut Mezirow (1991), pengalaman reflektif seperti studi kasus memungkinkan guru **mengkaji asumsi** yang mendasari praktiknya lalu mengadaptasinya agar lebih kontekstual, sekaligus menumbuhkan empati terhadap perspektif berbeda.'),
        kotak('kasus', 'Pak Surya, guru matematika, akan mengajarkan perkalian. Sekolahnya dekat pasar dan sebagian besar orang tua murid adalah pedagang. Bagaimana kegiatan pembelajaran yang sebaiknya ia rancang dengan pendekatan CRT?', 'Kasus 1'),
        kotak('kasus', 'Ibu Nisa, guru Bahasa Sunda, mendapati muridnya berasal dari berbagai suku dan hanya sebagian kecil Suku Sunda. Banyak yang kesulitan mengikuti pelajaran. Strategi CRT apa yang dapat membuat pembelajarannya menyenangkan?', 'Kasus 2'),
        p('Untuk memecahkan kasus, buku ajar menyarankan **siklus inkuiri kolaboratif**: proses berkelanjutan empat tahap yang menjadi kerangka kerja komunitas belajar di sekolah.'),
        tabel(['Tahap', 'Yang dilakukan guru/tim'], [
          ['1. Assess (Identifikasi)', 'Memahami secara mendalam siapa murid dan apa masalahnya, bersama tim sejawat, dengan informasi yang komprehensif.'],
          ['2. Design (Perancangan)', 'Berdiskusi tentang strategi dan pendekatan paling relevan agar pembelajaran tetap bermakna, adaptif, dan menantang.'],
          ['3. Implementation (Pelaksanaan)', 'Menjalankan rencana tindakan bersama, disertai kerja sama, pemantauan, dan refleksi aktif antaranggota tim.'],
          ['4. Measure, Reflect, Change', 'Mengukur hasil dengan instrumen penilaian, merefleksikan proses dan dampak, lalu merencanakan perubahan untuk siklus berikutnya.'],
        ], 'Siklus inkuiri kolaboratif'),
        p('Tahap **identifikasi** adalah pondasi seluruh siklus, sebab keputusan pedagogis yang bermakna harus berakar pada pemahaman utuh tentang murid. Pada tahap ini guru tidak bekerja sendiri, melainkan menggali informasi bersama tim sejawat. Tahap **pelaksanaan** pun bukan sekadar menjalankan rencana, tetapi juga saling memantau dan merefleksikan. Pada tahap **pengukuran, refleksi, dan perubahan**, guru menyiapkan rencana serta instrumen penilaian untuk melihat apakah CRT benar-benar menjawab masalah pembelajaran, lalu menyusun agenda perubahan ke depan.'),
        p('Hasil analisis dapat disajikan dalam bentuk **peta atau tabel pemecahan masalah** dengan kolom: tahap, kegiatan, peran guru/tim, dan hasil/output.'),
      ],
      poin: [
        'Studi kasus membantu guru mengkaji asumsi di balik praktiknya (Mezirow, 1991).',
        'Siklus inkuiri kolaboratif: Identifikasi – Perancangan – Pelaksanaan – Pengukuran, Refleksi, dan Perubahan.',
        'Tahap identifikasi menjadi pondasi: keputusan pedagogis berakar pada pemahaman utuh tentang murid.',
        'Tahap akhir memerlukan instrumen untuk mengukur keberhasilan CRT.',
      ],
      tugas: {
        petunjuk: 'Pilih Kasus 1 (Pak Surya) atau Kasus 2 (Ibu Nisa). Analisis bersama satu atau dua rekan guru bila memungkinkan, mengikuti empat tahap siklus inkuiri kolaboratif.',
        isian: [
          'Identifikasi: kasus mana yang Anda pilih? Apa permasalahan utamanya dan informasi apa tentang murid yang perlu digali?',
          'Perancangan: strategi CRT apa yang Anda usulkan? Kaitkan dengan langkah-langkah pembelajaran CRT.',
          'Pelaksanaan: bagaimana rencana tindakan dijalankan dan siapa berperan apa?',
          'Pengukuran, refleksi, dan perubahan: bagaimana Anda mengukur keberhasilannya dan apa rencana perbaikan berikutnya?',
        ],
      },
      cek: [
        Q('Tahap pertama siklus inkuiri kolaboratif adalah...', [
          'Assess (Identifikasi): memahami secara mendalam murid dan permasalahannya',
          'Design (Perancangan): menyusun strategi',
          'Implementation: menjalankan rencana',
          'Measure: mengukur hasil belajar',
        ], 'Identifikasi menjadi pondasi seluruh siklus.'),
        Q('Dalam Kasus 1, pendekatan CRT paling sesuai bagi Pak Surya adalah...', [
          'Mengaitkan perkalian dengan pengalaman jual beli di pasar yang dekat dengan kehidupan murid',
          'Memberikan latihan perkalian dari buku tanpa konteks',
          'Melarang murid membicarakan pekerjaan orang tuanya',
          'Mengajarkan perkalian hanya dengan hafalan tabel',
        ], 'CRT membangun pembelajaran dari pengalaman dan latar budaya murid.'),
      ],
      sumber: `${SUMBER} subbab 4.3`,
    },

    // ───────────────────────── S4 DEMONSTRASI ─────────────────────────
    {
      id: 'm3t4s4',
      alur: 'demonstrasi',
      judul: 'Hasil Analisis Studi Kasus Pembelajaran Berbasis CRT',
      menit: 20,
      tujuan: [
        'Menerapkan siklus inkuiri kolaboratif pada masalah nyata di kelas sendiri.',
        'Membagikan hasil analisis kepada rekan sejawat.',
      ],
      bacaan: [
        p('Setelah mengerjakan studi kasus, guru perlu **membagikan hasil pemikirannya** sebagai bagian dari refleksi dan pembelajaran berkelanjutan. Dalam pembelajaran mendalam, kolaborasi dan pertukaran ide antarpendidik menjadi pondasi praktik yang bermakna dan kontekstual.'),
        daftar([
          'Mempublikasikan di media sosial dan meminta pendapat rekan sejawat.',
          'Membagikan di grup jejaring sejawat dan meminta 1–2 rekan menanggapi.',
          'Menulis di blog pribadi dengan ruang komentar.',
          'Mempresentasikan di rapat guru disertai diskusi terbuka.',
        ], 'Bentuk diseminasi menurut buku ajar', true),
        p('Diseminasi bukan sekadar memamerkan hasil kerja. Saat menjelaskan analisis kepada rekan, Anda menguji kembali logika solusi Anda, dan tanggapan rekan dapat memperlihatkan sudut pandang budaya yang belum Anda pertimbangkan. Susun ringkasan secara runtut: kasus atau masalah, temuan pada tahap identifikasi, strategi yang dirancang, cara pelaksanaan, serta cara mengukur keberhasilan.'),
        p('Diseminasi diharapkan membuat makin banyak pendidik mengenal CRT dan **siklus inkuiri kolaboratif** sebagai cara memecahkan masalah pembelajaran.'),
        p('Agar lebih kontekstual, cobalah terapkan siklus yang sama pada **masalah nyata di kelas Anda sendiri**, bukan hanya pada kasus di buku. Pikirkan: adakah murid yang kesulitan karena materi terasa jauh dari pengalaman hidupnya? Adakah perbedaan bahasa, kebiasaan, atau latar ekonomi yang belum Anda manfaatkan sebagai aset?'),
        kotak('contoh', 'Identifikasi: banyak murid kelas X RPL berasal dari luar kota dan tinggal di asrama; mereka pasif saat pelajaran desain antarmuka. Perancangan: proyek membuat aplikasi sederhana yang memperkenalkan kuliner atau tempat khas daerah asal masing-masing. Pelaksanaan: kelompok lintas daerah, guru memantau dan memberi umpan balik bersama satu rekan. Pengukuran: rubrik proyek plus angket singkat keterlibatan murid; hasilnya dibahas di rapat guru untuk perbaikan.', 'Ilustrasi konteks SMK (bukan isi dokumen)'),
        kotak('penting', 'Di aplikasi ini, hasil analisis Anda ditulis di kotak jawaban. Untuk mendapat umpan balik nyata, bawalah ke rapat guru atau diskusi dengan rekan sejawat di sekolah.', 'Catatan pelaksanaan'),
      ],
      poin: [
        'Diseminasi hasil studi kasus adalah bagian dari refleksi berkelanjutan.',
        'Pilihan diseminasi: media sosial, grup sejawat, blog, rapat guru.',
        'Siklus inkuiri kolaboratif dapat dipakai untuk masalah nyata di kelas sendiri.',
        'Lihat keragaman murid sebagai aset yang bisa dihubungkan dengan materi.',
      ],
      tugas: {
        petunjuk: 'Terapkan siklus inkuiri kolaboratif pada satu masalah nyata terkait keragaman budaya/latar belakang murid di kelas Anda, lalu siapkan ringkasan untuk dibagikan.',
        isian: [
          'Masalah nyata apa di kelas Anda yang berkaitan dengan keragaman latar belakang murid? Siapa murid yang terdampak?',
          'Uraikan solusi Anda singkat per tahap: identifikasi, perancangan, pelaksanaan, pengukuran/refleksi/perubahan.',
          'Dengan cara apa Anda akan membagikan hasil ini kepada rekan, dan masukan apa yang ingin Anda minta?',
        ],
      },
      cek: [
        Q('Apa yang diharapkan dari diseminasi hasil studi kasus CRT?', [
          'Makin banyak pendidik mengenal CRT dan siklus inkuiri kolaboratif untuk memecahkan masalah pembelajaran',
          'Guru memperoleh penghargaan individual',
          'Kasus diselesaikan tanpa perlu refleksi',
          'Murid mengetahui nilai guru',
        ], 'Buku ajar menyebut tujuan diseminasi memperluas pemahaman CRT dan siklus inkuiri kolaboratif.'),
        Q('Mengapa siklus inkuiri kolaboratif disebut "berkelanjutan"?', [
          'Karena tahap terakhir menghasilkan perubahan yang menjadi dasar siklus berikutnya',
          'Karena hanya dilakukan satu kali per tahun',
          'Karena tidak memerlukan pengukuran',
          'Karena dikerjakan guru seorang diri',
        ], 'Tahap Measure, Reflect, Change menyiapkan perbaikan untuk siklus berikutnya.'),
      ],
      sumber: `${SUMBER} subbab 4.3 dan 4.4`,
    },

    // ───────────────────────── S5 ELABORASI ─────────────────────────
    {
      id: 'm3t4s5',
      alur: 'elaborasi',
      judul: 'Tantangan Merancang Pembelajaran Berbasis CRT',
      menit: 20,
      tujuan: [
        'Mengenali batas pemahaman dan celah pengetahuan tentang CRT.',
        'Menyusun strategi pengembangan diri untuk memperkuat praktik CRT.',
      ],
      bacaan: [
        p('Memahami CRT secara mendalam bukan hanya menguasai teori, tetapi juga **refleksi kritis** terhadap praktik mengajar. Guru diharapkan mampu mengenali batas pemahamannya, menemukan celah pengetahuan, dan merumuskan langkah konkret untuk memperkaya kompetensinya.'),
        p('Aktivitas ini mendorong guru mengintegrasikan prinsip pembelajaran mendalam, yaitu pembelajaran yang **berkesadaran, bermakna, dan menggembirakan**. Tujuannya membangun siklus belajar berkelanjutan: guru tidak hanya memahami keberagaman budaya murid, tetapi juga mampu merancang pembelajaran mendalam yang berlandaskan keberagaman itu.'),
        tabel(['Komponen', 'Pertanyaan refleksi'], [
          ['Tujuan pembelajaran', 'Apa yang saya ketahui? Apa yang ingin saya ketahui? Bagaimana saya mengetahuinya? Apa yang telah saya pelajari?'],
          ['Asesmen awal', 'Empat pertanyaan yang sama'],
          ['Asesmen formatif', 'Empat pertanyaan yang sama'],
          ['Asesmen sumatif', 'Empat pertanyaan yang sama'],
          ['Kegiatan pembelajaran', 'Empat pertanyaan yang sama'],
        ], 'Struktur refleksi pemahaman CRT (diadaptasi dari Tabel 4.3)'),
        p('Refleksi ini dapat dihubungkan dengan hasil **instrumen refleksi awal** pada sesi pertama. Aspek CRT yang skornya masih rendah (misalnya komunikasi lintas budaya atau kurikulum yang relevan) adalah kandidat kuat untuk diperdalam. Pertanyaan pentingnya: bagaimana budaya murid dapat masuk ke tujuan, asesmen, dan kegiatan, bukan hanya menjadi "hiasan" di awal pelajaran?'),
        kotak('contoh', 'Pada baris "Asesmen sumatif", seorang guru menulis: Saya tahu proyek bisa menjadi asesmen sumatif. Saya ingin tahu cara membuat rubrik yang adil bila murid menyajikan proyek dengan latar budaya berbeda. Saya akan mencari tahu dengan berdiskusi bersama tim kurikulum. Setelahnya, saya belajar untuk menilai ketercapaian tujuan, bukan tema budaya yang dipilih murid.', 'Ilustrasi pengisian (bukan isi dokumen)'),
        p('Gunakan empat pertanyaan tersebut seperti tangga. Mulai dari yang sudah Anda ketahui, lalu rumuskan apa yang belum jelas, tentukan cara mencari tahu (membaca literatur, mengikuti pelatihan, atau berdiskusi dengan rekan), dan akhirnya catat apa yang benar-benar Anda pelajari serta dampaknya pada cara Anda mengajar.'),
        p('Dengan rutin melakukan refleksi semacam ini, guru membangun kebiasaan belajar sepanjang hayat, sejalan dengan aspek CRT "guru sebagai pembelajar".'),
      ],
      poin: [
        'Kenali batas pemahaman dan celah pengetahuan tentang CRT.',
        'Pembelajaran mendalam: berkesadaran, bermakna, menggembirakan.',
        'Refleksi mencakup tujuan, asesmen awal, formatif, sumatif, dan kegiatan.',
        'Gunakan skor rendah pada refleksi awal sebagai prioritas pengembangan.',
      ],
      tugas: {
        petunjuk: 'Isi refleksi pemahaman CRT Anda. Fokuskan pada dua komponen yang paling menantang.',
        isian: [
          'Apa yang sudah Anda ketahui tentang merancang pembelajaran berbasis CRT?',
          'Apa yang masih ingin Anda ketahui? Komponen mana (tujuan, asesmen awal, formatif, sumatif, kegiatan) yang paling menantang?',
          'Bagaimana dan kapan Anda akan mencari tahu (literatur, pelatihan, diskusi dengan siapa)?',
        ],
      },
      cek: [
        Q('Tiga karakteristik pembelajaran mendalam yang disebut dalam subbab ini adalah...', [
          'Berkesadaran, bermakna, dan menggembirakan',
          'Cepat, tuntas, dan seragam',
          'Terstruktur, kaku, dan terukur',
          'Individual, kompetitif, dan teoretis',
        ], 'Buku ajar menyebut pembelajaran yang berkesadaran, bermakna, dan menggembirakan.'),
        Q('Tujuan refleksi pemahaman CRT adalah...', [
          'Mengenali celah pengetahuan dan merancang strategi pengembangan diri',
          'Membandingkan nilai guru dengan rekan lain',
          'Melengkapi berkas administrasi',
          'Menentukan murid yang perlu remedial',
        ], 'Refleksi membantu guru memperkuat pemahaman dan praktik CRT.'),
      ],
      sumber: `${SUMBER} subbab 4.5`,
    },

    // ───────────────────────── S6 KONEKSI ─────────────────────────
    {
      id: 'm3t4s6',
      alur: 'koneksi',
      judul: 'Kaitan CRT dengan UbD, Pembelajaran Terdiferensiasi, dan TaRL',
      menit: 20,
      tujuan: [
        'Menjelaskan peran khas CRT, UbD, pembelajaran terdiferensiasi, dan TaRL.',
        'Memetakan keterkaitan keempat pendekatan dalam pembelajaran mendalam.',
      ],
      bacaan: [
        p('Memahami keterkaitan **CRT, UbD, Pembelajaran Terdiferensiasi, dan TaRL** adalah kunci merancang pembelajaran mendalam. Keempatnya **saling melengkapi**.'),
        tabel(['Pendekatan', 'Fokus', 'Peran dalam rancangan'], [
          ['CRT', 'Mengakui dan menghargai latar budaya murid', 'Membangun relasi dan koneksi makna antara pengetahuan baru dan pengalaman hidup murid'],
          ['UbD', 'Kerangka sistematis menuju pemahaman mendalam', 'Landasan struktur: tujuan jelas, asesmen autentik, pengalaman belajar bermakna'],
          ['Pembelajaran terdiferensiasi', 'Keberagaman kemampuan, minat, dan kesiapan', 'Menyediakan berbagai jalur belajar sesuai profil murid'],
          ['TaRL', 'Kemampuan awal murid', 'Strategi praktis menyesuaikan tingkat pembelajaran dengan kondisi aktual murid'],
        ], 'Empat pendekatan yang saling melengkapi'),
        p('CRT selaras dengan prinsip pembelajaran mendalam yang menuntut **koneksi antara pengetahuan baru dan pengalaman hidup murid**. Pembelajaran terdiferensiasi sejalan dengan CRT karena sama-sama memosisikan **keberagaman sebagai kekuatan**. TaRL memastikan setiap murid belajar sesuai tingkat perkembangannya.'),
        kotak('penting', 'Teori perkembangan kognitif sosiokultural Vygotsky, yang berakar pada konstruktivisme sosial, mendukung gagasan ini melalui zone of proximal development: pembelajaran efektif terjadi ketika guru memfasilitasi perkembangan murid dalam zona potensialnya dengan dukungan yang disesuaikan.', 'Benang merah: ZPD Vygotsky'),
        p('Bayangkan keempatnya bekerja dalam satu rancangan: UbD menjawab ke mana pembelajaran diarahkan dan bagaimana bukti pemahaman dikumpulkan; TaRL memastikan titik mulai sesuai kemampuan aktual; diferensiasi membuka beragam jalur menuju tujuan; dan CRT membuat seluruh perjalanan itu terasa dekat dengan kehidupan dan identitas murid.'),
        p('Guru perlu menginternalisasi hubungan antarpendekatan ini agar mampu merancang pembelajaran yang tidak hanya efektif, tetapi juga **bermakna, menghargai keberagaman, dan mendorong keterlibatan mendalam** murid. Buku ajar menyarankan guru menyusun **peta konsep** yang menggambarkan hubungan keempat pendekatan, sekaligus mengidentifikasi peran dan strategi praktis untuk menerapkannya sehari-hari.'),
        kotak('contoh', 'Satu unit "aplikasi kasir sederhana" (RPL): UbD menetapkan tujuan dan asesmen proyek; TaRL memetakan dulu siapa yang sudah menguasai logika dasar; diferensiasi menyediakan jalur latihan berbeda; CRT menghubungkan proyek dengan usaha keluarga atau warung di lingkungan murid.', 'Ilustrasi konteks SMK (bukan isi dokumen)'),
      ],
      poin: [
        'CRT = relasi dan koneksi makna; UbD = struktur; diferensiasi = jalur belajar; TaRL = penyesuaian tingkat.',
        'CRT dan diferensiasi sama-sama memandang keberagaman sebagai kekuatan.',
        'ZPD Vygotsky menjadi benang merah keempat pendekatan.',
        'Peta konsep membantu menginternalisasi keterkaitan dan strategi praktisnya.',
      ],
      tugas: {
        petunjuk: 'Susun peta konsep (di kertas atau dalam bentuk teks) yang menghubungkan CRT, UbD, pembelajaran terdiferensiasi, dan TaRL.',
        isian: [
          'Tuliskan peta konsep Anda dalam bentuk teks: peran tiap pendekatan dan hubungan antarpendekatan.',
          'Pilih satu topik yang akan Anda ajarkan. Bagaimana keempat pendekatan bekerja bersama pada topik itu?',
        ],
      },
      cek: [
        Q('Menurut buku ajar, peran khas CRT di antara keempat pendekatan adalah...', [
          'Membangun relasi dan koneksi makna',
          'Menyusun struktur rancangan pembelajaran',
          'Menyesuaikan tingkat pembelajaran dengan kemampuan awal',
          'Menyediakan jalur belajar berdasarkan profil murid',
        ], 'CRT membangun relasi dan koneksi makna; UbD struktur; diferensiasi jalur; TaRL tingkat.'),
        Q('Kesamaan pandangan CRT dan pembelajaran terdiferensiasi adalah...', [
          'Keduanya memosisikan keberagaman murid sebagai kekuatan',
          'Keduanya mengelompokkan murid berdasarkan suku',
          'Keduanya hanya berfokus pada asesmen sumatif',
          'Keduanya mengabaikan kemampuan awal murid',
        ], 'Buku ajar menyebut keduanya sejalan dalam menghargai keberagaman.'),
        Q('Teori yang menjadi benang merah keempat pendekatan adalah...', [
          'Zone of proximal development dari teori sosiokultural Vygotsky',
          'Teori pengondisian operan',
          'Teori belajar mekanistik',
          'Teori hierarki kebutuhan',
        ], 'ZPD menekankan fasilitasi perkembangan murid di zona potensialnya dengan dukungan yang sesuai.'),
      ],
      sumber: `${SUMBER} subbab 4.6`,
    },

    // ───────────────────────── S7 AKSI ─────────────────────────
    {
      id: 'm3t4s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Merancang Pembelajaran Berbasis CRT',
      menit: 25,
      tujuan: [
        'Menyusun rencana pembelajaran yang menerapkan prinsip CRT.',
        'Menetapkan langkah awal, tindakan konkret, dan cara mengukur keberhasilan.',
      ],
      bacaan: [
        p('Dalam pembelajaran mendalam, guru dituntut menciptakan lingkungan belajar yang **inklusif**, menghubungkan materi dengan **latar belakang budaya murid**, dan menumbuhkan **rasa memiliki** terhadap proses belajar. Refleksi yang sudah Anda lakukan memperkuat pemahaman kaitan teori dan praktik, melatih metakognisi, dan menyadarkan peran guru sebagai fasilitator yang responsif.'),
        p('Aksi nyata memastikan CRT benar-benar dipahami dan **diterapkan secara konsisten**, bukan berhenti sebagai pengetahuan konseptual.'),
        daftar([
          'Tuliskan **langkah awal** yang akan Anda lakukan setelah mempelajari prinsip dasar CRT.',
          'Tuliskan **tindakan konkret** untuk menerapkan CRT dalam perencanaan pembelajaran.',
          'Susun **rencana pembelajaran** yang berorientasi pada penerapan CRT.',
        ], 'Tiga langkah aksi nyata dari buku ajar', true),
        p('Saat menyusun rencana, manfaatkan yang telah Anda pelajari: tujuh aspek CRT sebagai daftar periksa; lima langkah pembelajaran CRT (identitas diri, pemahaman budaya, kolaborasi, berpikir kritis untuk refleksi, konstruksi transformatif) sebagai alur kegiatan; dan siklus inkuiri kolaboratif untuk mengukur, merefleksikan, dan memperbaiki.'),
        kotak('contoh', 'Topik: Etika dan keamanan bermedia sosial (kelas X). Identitas diri: murid berbagi kebiasaan berkomunikasi di keluarga dan daerahnya. Pemahaman budaya: menelusuri bagaimana norma sopan santun itu tampak di dunia digital. Kolaborasi: kelompok lintas latar menyusun "kode etik grup kelas". Refleksi kritis: membandingkan dengan materi etika digital. Proyek: poster atau konten edukasi untuk adik kelas. Ukuran keberhasilan: rubrik proyek dan angket rasa dihargai di kelas.', 'Ilustrasi rencana konteks SMK (bukan isi dokumen)'),
        p('Mulailah dari aspek CRT yang skornya paling rendah pada refleksi awal Anda. Langkah awal tidak harus besar: misalnya mengenal latar belakang murid melalui obrolan atau angket singkat, lalu mencari satu topik yang dapat dihubungkan dengan pengalaman hidup mereka. Langkah kecil yang konsisten lebih bermakna daripada rencana besar yang tidak berjalan.'),
        p('Tetapkan sejak awal **ukuran keberhasilan** dan **jadwal refleksi**, lalu bandingkan hasilnya dengan skor refleksi awal Anda di sesi pertama untuk melihat perkembangan praktik CRT Anda.'),
      ],
      poin: [
        'CRT menuntut lingkungan inklusif, koneksi dengan budaya murid, dan rasa memiliki.',
        'Aksi nyata: langkah awal, tindakan konkret, rencana pembelajaran CRT.',
        'Gunakan tujuh aspek, lima langkah, dan siklus inkuiri kolaboratif sebagai alat bantu.',
        'Ukur keberhasilan dan jadwalkan refleksi.',
      ],
      tugas: {
        petunjuk: 'Susun rencana aksi nyata CRT Anda sekonkret mungkin agar bisa langsung dijalankan di kelas.',
        isian: [
          'Langkah awal: apa yang akan Anda lakukan pertama kali setelah mempelajari CRT, dan kapan?',
          'Rencana pembelajaran CRT: mapel/kelas/topik dan kegiatan pada tiap langkah (identitas diri, pemahaman budaya, kolaborasi, refleksi kritis, proyek).',
          'Bagaimana Anda mengukur keberhasilannya (indikator, instrumen, waktu pengecekan)?',
          'Kapan dan dengan siapa Anda akan merefleksikan pelaksanaannya, dan perubahan apa yang mungkin dilakukan?',
        ],
      },
      cek: [
        Q('Mengapa aksi nyata CRT penting menurut buku ajar?', [
          'Agar CRT benar-benar dipahami dan diterapkan secara konsisten, bukan sekadar pengetahuan konseptual',
          'Agar guru memiliki dokumen tambahan untuk pengawas',
          'Agar murid tidak perlu belajar teori',
          'Agar pembelajaran tidak memerlukan asesmen',
        ], 'Aksi nyata menjembatani pemahaman konseptual dengan praktik sehari-hari.'),
        Q('Manakah yang termasuk tiga langkah aksi nyata CRT?', [
          'Menyusun rencana pembelajaran yang berorientasi pada penerapan CRT',
          'Mengelompokkan murid berdasarkan suku',
          'Menghapus materi yang tidak sesuai budaya murid',
          'Memberi nilai tambahan bagi murid dari budaya mayoritas',
        ], 'Langkahnya: langkah awal, tindakan konkret, dan rencana pembelajaran CRT.'),
      ],
      sumber: `${SUMBER} subbab 4.7`,
    },
  ],
  tes: [
    Q('Pernyataan yang paling tepat menggambarkan CRT adalah...', [
      'Pendekatan yang menjadikan budaya, pengalaman, dan perspektif murid sebagai pondasi mengajar',
      'Pendekatan yang mengajarkan budaya daerah sebagai mata pelajaran tersendiri',
      'Pendekatan yang menyeragamkan budaya kelas agar tertib',
      'Pendekatan yang hanya berlaku di sekolah dengan murid satu suku',
    ], 'CRT memakai karakteristik budaya murid sebagai dasar pembelajaran yang lebih efektif.'),
    Q('Seorang guru menilai murid dari daerah tertentu "memang lambat" karena latar budayanya. Menurut CRT, sikap ini...', [
      'Keliru, karena mencerminkan model defisit yang ditolak CRT',
      'Benar, karena budaya memengaruhi kecerdasan',
      'Wajar, asalkan tidak diucapkan',
      'Tepat, sebagai dasar pengelompokan',
    ], 'CRT menolak model defisit dan menuntut ekspektasi tinggi bagi semua murid.'),
    Q('Seorang murid jarang menatap mata guru saat ditegur. Sikap guru yang responsif budaya adalah...', [
      'Mempertimbangkan bahwa perilaku itu mungkin berakar pada norma budayanya sebelum menindak',
      'Langsung memberi sanksi karena dianggap tidak sopan',
      'Mengabaikan murid tersebut',
      'Meminta murid berpindah kelas',
    ], 'Instrumen refleksi menekankan mempertimbangkan akar budaya perilaku sebelum tindakan disipliner.'),
    Q('Aspek "guru sebagai pembelajar" dalam CRT berarti guru...', [
      'Terus mempelajari budaya murid dan merefleksikan bias budayanya sendiri',
      'Mengikuti ujian kompetensi setiap tahun',
      'Belajar dari murid hanya saat jam istirahat',
      'Menyerahkan penentuan materi sepenuhnya kepada murid',
    ], 'Gay (2000): guru responsif budaya adalah pembelajar berkelanjutan tentang budaya murid.'),
    Q('Murid diajak menceritakan tradisi keluarganya yang terkait dengan materi sebelum pelajaran dimulai. Ini merupakan langkah CRT...', [
      'Identitas diri murid',
      'Konstruksi transformatif',
      'Berpikir kritis untuk refleksi',
      'Kolaborasi',
    ], 'Langkah pertama CRT mengajak murid mengenal identitas budayanya yang berkaitan dengan materi.'),
    Q('Murid membandingkan hasil diskusi kelompok dengan teori yang ada dengan bimbingan guru. Ini langkah...', [
      'Berpikir kritis untuk refleksi',
      'Identitas diri murid',
      'Pemahaman budaya',
      'Konstruksi transformatif',
    ], 'Langkah keempat CRT: membandingkan hasil diskusi dengan teori.'),
    Q('Dalam siklus inkuiri kolaboratif, merancang instrumen untuk mengukur keberhasilan CRT dilakukan pada tahap...', [
      'Measure, Reflect, Change',
      'Assess (Identifikasi)',
      'Design (Perancangan)',
      'Implementation (Pelaksanaan)',
    ], 'Tahap terakhir mengukur hasil, merefleksikan, dan merencanakan perubahan.'),
    Q('Mengapa studi kasus bermanfaat bagi pengembangan guru menurut Mezirow (1991)?', [
      'Memungkinkan guru mengkaji asumsi di balik praktiknya lalu mengadaptasinya',
      'Menggantikan kebutuhan observasi kelas',
      'Mempercepat penyelesaian kurikulum',
      'Mengurangi kebutuhan kolaborasi',
    ], 'Pengalaman reflektif membantu guru menguji asumsi dan menjadikan praktik lebih kontekstual.'),
    Q('Pasangan pendekatan dan perannya yang tepat adalah...', [
      'CRT – koneksi makna; UbD – struktur; diferensiasi – jalur belajar; TaRL – tingkat aktual',
      'CRT – struktur; UbD – koneksi makna; diferensiasi – tingkat; TaRL – jalur',
      'CRT – tingkat; UbD – jalur; diferensiasi – struktur; TaRL – koneksi makna',
      'CRT – asesmen; UbD – budaya; diferensiasi – nilai; TaRL – proyek',
    ], 'Buku ajar memaparkan peran saling melengkapi keempat pendekatan.'),
    Q('Lingkungan belajar yang ingin diwujudkan CRT selain capaian akademik adalah...', [
      'Aman, nyaman, inklusif, dan berpihak pada murid',
      'Kompetitif dan berorientasi peringkat',
      'Seragam dan bebas perbedaan pendapat',
      'Terpusat pada guru sebagai sumber tunggal',
    ], 'Buku ajar menyebut CRT menciptakan lingkungan yang aman, nyaman, inklusif, dan berpihak pada murid.'),
  ],
};
