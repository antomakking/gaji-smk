import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Buku Ajar Pembelajaran Mendalam dan Asesmen Umum (PPG 2025), Topik 3';

export const TOPIK: Topik = {
  id: 'm3t3',
  judul: 'Menerapkan Pendekatan Teaching at the Right Level (TaRL)',
  ringkas:
    'Mengajar mulai dari tingkat kemampuan murid yang sebenarnya, bukan dari asumsi kelas atau usia: asesmen awal, pengelompokan fleksibel, pengajaran sesuai tingkat, dan pelacakan kemajuan sebagai siklus.',
  tujuan: [
    'Menelaah konsep pendekatan pembelajaran Teaching at the Right Level (TaRL).',
    'Menganalisis rancangan pembelajaran dengan kerangka TaRL.',
    'Merancang pembelajaran berbasis pendekatan TaRL.',
  ],
  sesi: [
    // ───────────────────────── S1 MULAI ─────────────────────────
    {
      id: 'm3t3s1',
      alur: 'mulai',
      judul: 'Mengajar Sesuai Tingkat Belajar Murid yang Sebenarnya',
      menit: 15,
      tujuan: [
        'Menyadari keragaman kemampuan murid dalam satu kelas.',
        'Menjelaskan mengapa mengajar sesuai tingkat belajar menjadi prasyarat pembelajaran mendalam.',
      ],
      pemantik: [
        'Pernahkah Anda mendapati murid di kelas yang sama berada pada tingkat kemampuan yang sangat berbeda?',
        'Apa yang terjadi bila pelajaran selalu dimulai dari materi kelas, tanpa memeriksa kesiapan murid?',
      ],
      bacaan: [
        p('Dalam satu kelas, kemampuan murid bisa sangat beragam. Sebagian sudah lancar, sebagian lain masih kesulitan pada keterampilan dasar, padahal sudah duduk di kelas tinggi. Masalahnya, sistem pendidikan sering **berasumsi semua murid di kelas yang sama memiliki pondasi yang setara**, sehingga pelajaran langsung dimulai dari kurikulum jenjang itu tanpa memeriksa kesiapan murid.'),
        kotak('penting', 'Buku ajar mengibaratkannya seperti memasang atap rumah ketika pondasinya belum kuat atau belum ada. Bangunannya rapuh: murid makin tertinggal, kehilangan motivasi, dan frustrasi.', 'Ibarat membangun rumah'),
        p('Inilah inti pendekatan **Teaching at the Right Level (TaRL)**: guru tidak terpaku pada usia atau kelas formal murid, tetapi pada **kemampuan aktual** mereka. Guru "bertemu murid di mana pun mereka berada" dalam perjalanan belajarnya. Buku ajar menyebut TaRL telah terbukti membantu jutaan anak menguasai keterampilan dasar membaca dan berhitung.'),
        daftar([
          '**Relevansi meningkat** — materi tidak terlalu mudah (bosan) dan tidak terlalu sulit (putus asa); murid melihat kaitan materi baru dengan pengetahuan awalnya, sehingga lebih aktif terlibat.',
          '**Pondasi kuat, kesenjangan dicegah** — celah pemahaman dasar dikenali dan ditangani segera, sehingga pemahaman bisa dibangun berlapis dan tidak mudah terlupakan.',
          '**Percaya diri dan motivasi intrinsik** — murid yang merasakan kemajuan akan termotivasi; murid yang terus menghadapi materi terlalu sulit cenderung menyerah.',
          '**Keterlibatan kognitif optimal** — pembelajaran mendalam terjadi di Zona Perkembangan Proksimal (ZPD) Vygotsky: sedikit di atas kemampuan mandiri murid, tetapi dapat dicapai dengan dukungan.',
          '**Dukungan yang tepat (scaffolding)** — dengan tahu tingkat aktual murid, guru bisa memberi penjelasan tambahan, contoh, petunjuk bertahap, atau pertanyaan pemandu yang pas.',
        ], 'Lima alasan mendasar mengajar sesuai tingkat belajar'),
        p('Jadi, menurut buku ajar, mengajar sesuai tingkat belajar bukan sekadar strategi, melainkan **filosofi dasar dan prasyarat pembelajaran mendalam**. Guru bergeser dari penyampai informasi menjadi **arsitek pengalaman belajar**.'),
        kotak('contoh', 'Di kelas X RPL, guru akan mengajarkan perulangan (looping). Ternyata sebagian murid belum paham variabel dan percabangan. Bila guru langsung masuk ke looping, murid tersebut akan "membangun atap tanpa pondasi". Memeriksa dulu pemahaman variabel dan percabangan adalah langkah awal ala TaRL.', 'Ilustrasi konteks SMK (bukan isi dokumen)'),
      ],
      poin: [
        'Murid satu kelas tidak otomatis memiliki pondasi yang setara.',
        'TaRL berfokus pada kemampuan aktual murid, bukan usia atau kelas formal.',
        'Mengajar di tingkat yang tepat meningkatkan relevansi, pondasi, motivasi, dan keterlibatan kognitif.',
        'ZPD: tantangan sedikit di atas kemampuan mandiri, dicapai dengan scaffolding.',
        'Guru berperan sebagai arsitek pengalaman belajar.',
      ],
      tugas: {
        petunjuk: 'Refleksikan pengalaman mengajar Anda sendiri. Jawab dengan jujur dan konkret.',
        isian: [
          'Ceritakan satu situasi ketika Anda mendapati kemampuan murid dalam satu kelas sangat beragam. Apa yang Anda lakukan saat itu?',
          'Keterampilan dasar apa di mata pelajaran Anda yang paling sering belum dikuasai murid, sehingga mereka kesulitan mengikuti materi berikutnya?',
          'Dari lima alasan mengajar sesuai tingkat belajar, mana yang paling Anda rasakan dampaknya di kelas? Jelaskan.',
        ],
      },
      cek: [
        Q('Apa fokus utama pendekatan Teaching at the Right Level?', [
          'Kemampuan aktual murid, bukan usia atau kelas formalnya',
          'Ketuntasan materi sesuai kurikulum jenjang kelas',
          'Pengelompokan murid berdasarkan usia',
          'Kecepatan guru menyelesaikan silabus',
        ], 'TaRL mengajak guru "bertemu murid di mana pun mereka berada", yaitu pada kemampuan aktualnya.'),
        Q('Menurut buku ajar, Zona Perkembangan Proksimal (ZPD) adalah...', [
          'Wilayah sedikit di atas kemampuan mandiri murid yang dapat dicapai dengan dukungan',
          'Materi yang sudah dikuasai murid sepenuhnya',
          'Materi yang jauh di atas kemampuan murid agar ia tertantang',
          'Tingkat kemampuan rata-rata kelas',
        ], 'Pembelajaran mendalam terjadi bila murid ditantang secara optimal tanpa terbebani, yaitu di ZPD.'),
        Q('Apa akibat bila murid terus-menerus diberi materi yang terlalu sulit?', [
          'Merasa tidak mampu, kehilangan minat, dan akhirnya menyerah',
          'Motivasi intrinsiknya meningkat karena tertantang',
          'Pondasi pengetahuannya menjadi lebih kuat',
          'Ia otomatis masuk ke Zona Perkembangan Proksimal',
        ], 'Buku ajar menyebut materi yang terus terlalu sulit membuat murid merasa tidak mampu dan menyerah.'),
      ],
      sumber: `${SUMBER} subbab 3.1`,
    },

    // ───────────────────────── S2 KONSEP ─────────────────────────
    {
      id: 'm3t3s2',
      alur: 'konsep',
      judul: 'Penerapan Teaching at the Right Level pada Pembelajaran',
      menit: 20,
      tujuan: [
        'Menjelaskan alur perancangan dan pelaksanaan pembelajaran berbasis TaRL.',
        'Memahami peran asesmen awal dan pengelompokan fleksibel dalam TaRL.',
      ],
      pemantik: ['Bagaimana Anda mengetahui tingkat kemampuan awal setiap murid sebelum mulai mengajar?'],
      bacaan: [
        p('Setiap murid datang dengan kemampuan awal yang berbeda terhadap materi, sementara kegiatan yang guru rancang harus mampu memfasilitasi semuanya. Untuk mengungkap kemampuan awal itu, guru melakukan **asesmen awal**. Hasilnya dipakai memetakan murid, lalu merancang aktivitas berbeda yang sesuai tingkat capaian masing-masing.'),
        kotak('kasus', 'Seorang murid kelas VIII SMP kesulitan menghitung perkalian dasar seperti 7 x 8. Sekilas ia tampak "tertinggal". Namun bila ditelusuri, bisa jadi pengalaman belajar sebelumnya tidak sesuai dengan kemampuan awalnya, sehingga kesulitannya terus berlanjut. Di sinilah TaRL membantu: pembelajaran dirancang bertumpu pada kemampuan awal murid.', 'Contoh dari buku ajar'),
        daftar([
          '**Merancang pembelajaran**: tujuan pembelajaran, asesmen, dan kegiatan.',
          '**Asesmen awal**: dilakukan secara personal, cepat, dan sederhana kepada setiap murid. Tujuannya **bukan memberi nilai**, melainkan mengidentifikasi tingkat kemampuan aktual, misalnya pada literasi dan numerasi dasar.',
          '**Memperbaiki rancangan** dengan mempertimbangkan hasil asesmen awal dan diferensiasi pembelajaran.',
          '**Pengelompokan fleksibel**: murid dengan tingkat kemampuan serupa dikelompokkan. Kelompok tidak statis; murid dapat pindah kapan saja setelah menunjukkan penguasaan.',
          '**Pengajaran sesuai tingkat**: aktivitas disesuaikan untuk membangun dan memperkuat keterampilan dasar tiap kelompok.',
          '**Melacak kemajuan** setiap murid secara individu dan memutuskan kapan ia siap naik tingkat.',
          '**Memindahkan murid** yang konsisten menguasai keterampilan ke kelompok tingkat berikutnya, dengan tantangan baru yang sesuai.',
          '**Mengulang alur** sehingga menjadi siklus.',
        ], 'Alur perancangan dan pelaksanaan TaRL', true),
        p('Asesmen tidak hanya dilakukan di awal, tetapi **berkala sepanjang program** agar pengelompokan tetap relevan dan pengajaran selalu sesuai tingkat belajar murid.'),
        p('Dalam pembelajaran mendalam, asesmen awal memberi gambaran menyeluruh tentang tingkat penguasaan, latar belakang pengetahuan, dan kesiapan belajar murid. Prosesnya mencakup **pengumpulan data, analisis informasi, dan identifikasi kebutuhan belajar** individu maupun kelompok. Asesmen awal bukan sekadar pengukuran, melainkan **jembatan** menuju pengalaman belajar yang mengembangkan pemahaman mendalam dan berpikir kritis.'),
        p('Guru diharapkan tidak hanya menjadi pemberi materi, tetapi **fasilitator** yang aktif membangun pemahaman bermakna, memberdayakan murid, dan menumbuhkan semangat belajar sepanjang hayat.'),
      ],
      poin: [
        'Asesmen awal TaRL bersifat personal, cepat, sederhana, dan bukan untuk memberi nilai.',
        'Hasil asesmen awal dipakai memperbaiki rancangan dan membentuk kelompok.',
        'Kelompok bersifat fleksibel: murid pindah begitu menunjukkan penguasaan.',
        'Kemajuan dilacak terus; asesmen dilakukan berkala, bukan hanya di awal.',
        'Seluruh alur berulang sebagai siklus.',
      ],
      cek: [
        Q('Apa tujuan asesmen awal dalam pendekatan TaRL?', [
          'Mengidentifikasi secara akurat tingkat kemampuan aktual setiap murid',
          'Memberi nilai rapor awal semester',
          'Menyeleksi murid yang layak naik kelas',
          'Membandingkan murid dengan rata-rata nasional',
        ], 'Buku ajar menegaskan asesmen awal TaRL bukan untuk memberi nilai, tetapi memetakan kemampuan aktual.'),
        Q('Pernyataan yang tepat tentang pengelompokan dalam TaRL adalah...', [
          'Kelompok tidak statis; murid dapat pindah saat menunjukkan penguasaan',
          'Kelompok ditetapkan sekali di awal tahun dan tidak berubah',
          'Kelompok dibentuk berdasarkan urutan absen',
          'Murid yang lemah selalu digabung dengan murid yang kuat',
        ], 'Pengelompokan TaRL bersifat fleksibel mengikuti perkembangan penguasaan murid.'),
        Q('Kapan asesmen dilakukan dalam siklus TaRL?', [
          'Di awal dan secara berkala sepanjang program',
          'Hanya di awal program',
          'Hanya di akhir program',
          'Hanya ketika murid meminta remedial',
        ], 'Asesmen berkala memastikan pengelompokan tetap relevan dan pengajaran tetap sesuai tingkat.'),
      ],
      sumber: `${SUMBER} subbab 3.2`,
    },

    // ───────────────────────── S3 KOLABORASI ─────────────────────────
    {
      id: 'm3t3s3',
      alur: 'kolaborasi',
      judul: 'Analisis Rancangan Pembelajaran dengan Pendekatan TaRL',
      menit: 25,
      tujuan: [
        'Menelaah rencana pembelajaran sendiri dengan kerangka TaRL.',
        'Menggunakan rubrik analisis rancangan pembelajaran berbasis TaRL.',
      ],
      bacaan: [
        p('Kolaborasi profesional penting untuk meningkatkan mutu pembelajaran. Melalui diskusi dengan rekan sejawat, kepala sekolah, atau pengawas, guru dapat menganalisis rancangan pembelajaran yang sudah disusun.'),
        p('Buku ajar mencatat bahwa istilah TaRL mungkin belum sepenuhnya dikenal di Indonesia, tetapi praktiknya sejatinya **sudah banyak diterapkan** dan terbukti meningkatkan literasi dan numerasi dasar. Karena itu perlu dicek: sejauh mana rancangan yang kita buat selama ini sudah mengakomodasi TaRL?'),
        daftar([
          'Pilih satu rencana pembelajaran yang sudah Anda susun.',
          'Telaah secara kritis dengan kerangka TaRL: periksa kesesuaian antara tujuan pembelajaran, asesmen awal, asesmen formatif, asesmen sumatif, dan kegiatan pembelajaran.',
          'Dokumentasikan hasil telaah (misalnya dalam tabel) untuk memudahkan analisis dan perbaikan.',
        ], 'Langkah analisis', true),
        tabel(['Aspek', 'Indikator dalam rencana', 'Penilaian'], [
          ['A1. Asesmen awal', 'Ada instrumen untuk mengenali kemampuan awal (tes diagnostik singkat, kuis, observasi awal, pertanyaan pemantik)?', 'Ya / Tidak / Sebagian + bukti'],
          ['A2. Asesmen formatif berkelanjutan', 'Ada strategi memantau pemahaman selama proses (pertanyaan, kuis cepat, observasi partisipasi)?', 'Ya / Tidak / Sebagian + bukti'],
          ['B3. Dasar pengelompokan', 'Kelompok dibentuk dari hasil asesmen, bukan teman sebangku atau abjad?', 'Ya / Tidak / Sebagian + bukti'],
          ['B4. Fleksibilitas kelompok', 'Kelompok dapat disesuaikan seiring perkembangan pemahaman?', 'Ya / Tidak / Sebagian + bukti'],
          ['C5. Variasi materi', 'Materi bervariasi untuk level berbeda (teks bertingkat, media visual/audio, alat peraga)?', 'Ya / Tidak / Sebagian + bukti'],
          ['C6. Variasi aktivitas', 'Ada tugas berbeda per tingkat (remedial, penguatan, pengayaan)?', 'Ya / Tidak / Sebagian + bukti'],
          ['C7. Scaffolding berjenjang', 'Dukungan (bimbingan, petunjuk visual, contoh) dikurangi bertahap seiring pemahaman meningkat?', 'Ya / Tidak / Sebagian + bukti'],
          ['D8. Guru sebagai fasilitator', 'Guru memandu dan menyesuaikan pengajaran, bukan hanya menyampaikan?', 'Ya / Tidak / Sebagian + bukti'],
          ['D9. Lingkungan belajar', 'Ada unsur yang membangun suasana aman, kolaboratif, dan saling membantu?', 'Ya / Tidak / Sebagian + bukti'],
        ], 'Ringkasan rubrik analisis rancangan berbasis TaRL (diadaptasi dari Tabel 3.1)'),
        p('Analisis ini bukan sekadar memperbaiki dokumen, tetapi **membangun budaya reflektif dan kolaboratif**. Harapannya lahir rancangan yang adaptif terhadap keragaman kemampuan murid dan membuat murid mengalami pembelajaran yang bermakna, relevan, dan berkesinambungan.'),
      ],
      poin: [
        'Praktik TaRL sering sudah ada, meski istilahnya belum dikenal.',
        'Telaah kesesuaian tujuan, asesmen awal, formatif, sumatif, dan kegiatan.',
        'Rubrik mencakup empat area: asesmen, pengelompokan, diferensiasi materi/aktivitas, peran guru dan lingkungan.',
        'Analisis sebaiknya dilakukan bersama rekan sejawat, kepala sekolah, atau pengawas.',
      ],
      tugas: {
        petunjuk: 'Ambil satu rencana pembelajaran (modul ajar/RPP) yang pernah Anda buat. Telaah dengan rubrik di atas, idealnya bersama satu rekan guru, lalu tuliskan hasilnya.',
        isian: [
          'Sebutkan rencana pembelajaran yang Anda telaah (mapel, kelas, topik) dan siapa rekan diskusi Anda (bila ada).',
          'Aspek rubrik mana yang sudah terpenuhi (Ya)? Tuliskan bukti dari rencana Anda.',
          'Aspek mana yang belum atau baru sebagian terpenuhi? Jelaskan temuan Anda.',
          'Perbaikan apa yang akan Anda lakukan pada rencana tersebut agar lebih sesuai prinsip TaRL?',
        ],
      },
      cek: [
        Q('Dalam rubrik TaRL, pengelompokan yang tepat didasarkan pada...', [
          'Tingkat kemampuan atau kebutuhan belajar hasil asesmen',
          'Teman sebangku',
          'Urutan abjad nama murid',
          'Pilihan bebas murid tanpa data',
        ], 'Rubrik menegaskan pengelompokan berdasarkan hasil asesmen, bukan teman sebangku atau abjad.'),
        Q('Scaffolding berjenjang dalam rubrik TaRL berarti dukungan yang...', [
          'Disesuaikan lalu dikurangi bertahap seiring meningkatnya pemahaman',
          'Diberikan sama besar kepada semua murid sepanjang waktu',
          'Hanya diberikan kepada murid berprestasi',
          'Diberikan setelah asesmen sumatif selesai',
        ], 'Scaffolding adalah dukungan sementara yang berkurang ketika murid makin mandiri.'),
      ],
      sumber: `${SUMBER} subbab 3.3`,
    },

    // ───────────────────────── S4 DEMONSTRASI ─────────────────────────
    {
      id: 'm3t3s4',
      alur: 'demonstrasi',
      judul: 'Diseminasi Hasil Analisis Rancangan Pembelajaran TaRL',
      menit: 15,
      tujuan: [
        'Membagikan hasil analisis rancangan TaRL kepada rekan sejawat.',
        'Memanfaatkan umpan balik rekan untuk refleksi lanjutan.',
      ],
      bacaan: [
        p('Setelah menganalisis rancangan pembelajaran, langkah berikutnya adalah **membagikan hasil pemikiran** Anda. Buku ajar menempatkan ini sebagai bagian dari refleksi dan pembelajaran berkelanjutan. Dalam pembelajaran mendalam, **kolaborasi dan pertukaran ide antarpendidik** menjadi pondasi praktik pendidikan yang bermakna dan kontekstual.'),
        daftar([
          'Mempublikasikan hasil telaah di media sosial dan meminta pendapat rekan sejawat.',
          'Membagikannya di grup jejaring rekan sejawat dan meminta 1–2 rekan memberi tanggapan.',
          'Menulisnya di blog pribadi dengan ruang komentar untuk masukan.',
          'Mempresentasikannya dalam rapat guru, disertai diskusi terbuka untuk umpan balik.',
        ], 'Pilihan bentuk diseminasi menurut buku ajar', true),
        p('Melalui diseminasi, pandangan kritis dan konstruktif guru dapat dinikmati khalayak pendidikan yang lebih luas, dan makin banyak pendidik yang mengenal pendekatan TaRL. Diseminasi juga menguji pemikiran Anda sendiri: ketika menjelaskan hasil analisis kepada orang lain, Anda dipaksa merumuskannya dengan jelas, dan tanggapan rekan sering membuka sudut pandang yang belum terpikirkan.'),
        kotak('penting', 'Di aplikasi ini, diseminasi Anda tuliskan di kotak jawaban. Untuk mendapat umpan balik nyata, Anda dapat membawanya ke rapat guru, forum MGMP sekolah, atau grup diskusi guru di sekolah.', 'Catatan pelaksanaan'),
        p('Agar diseminasi bermanfaat, susun hasil analisis secara ringkas: apa rencana yang ditelaah, temuan utamanya berdasarkan rubrik (asesmen, pengelompokan, diferensiasi, peran guru dan lingkungan), serta usulan perbaikannya. Lalu ajukan pertanyaan spesifik kepada rekan, misalnya bagian mana yang menurut mereka paling perlu dibenahi.'),
        kotak('contoh', 'Guru produktif Bisnis Digital menelaah rencana materi "menghitung harga pokok penjualan". Temuannya: belum ada asesmen awal tentang operasi persentase, dan semua murid mengerjakan tugas yang sama. Usulannya: kuis 5 soal persentase di awal, lalu tiga kelompok (penguatan persentase, latihan HPP terbimbing, studi kasus toko daring untuk yang sudah mahir). Ia mempresentasikannya 10 menit di rapat guru dan meminta masukan tentang cara memindahkan murid antarkelompok.', 'Ilustrasi konteks SMK (bukan isi dokumen)'),
      ],
      poin: [
        'Diseminasi adalah bagian dari refleksi dan pembelajaran berkelanjutan.',
        'Ada empat pilihan: media sosial, grup jejaring sejawat, blog, atau rapat guru.',
        'Mintalah umpan balik spesifik dari 1–2 rekan.',
        'Diseminasi memperluas pemahaman tentang TaRL di kalangan pendidik.',
      ],
      tugas: {
        petunjuk: 'Siapkan ringkasan diseminasi hasil analisis Anda dari sesi sebelumnya. Bila memungkinkan, bagikan ke rekan guru dan catat tanggapannya.',
        isian: [
          'Tuliskan ringkasan hasil analisis rancangan Anda (rencana yang ditelaah, temuan utama, usulan perbaikan) dalam 5–8 kalimat.',
          'Bentuk diseminasi apa yang Anda pilih (rapat guru, grup sejawat, blog, dll.) dan mengapa?',
          'Tuliskan umpan balik yang Anda terima dari rekan (atau pertanyaan yang ingin Anda ajukan kepada mereka) dan bagaimana Anda akan menindaklanjutinya.',
        ],
      },
      cek: [
        Q('Mengapa guru perlu mendiseminasikan hasil analisis rancangan TaRL?', [
          'Sebagai bagian dari refleksi dan pembelajaran berkelanjutan melalui pertukaran ide',
          'Agar rencana pembelajaran mendapat nilai dari pengawas',
          'Sebagai syarat administrasi kenaikan pangkat',
          'Supaya guru lain cukup menyalin rencana tersebut',
        ], 'Buku ajar menempatkan diseminasi sebagai bagian refleksi dan kolaborasi antarpendidik.'),
        Q('Manakah yang termasuk bentuk diseminasi yang disebut buku ajar?', [
          'Mempresentasikan di rapat guru disertai diskusi terbuka',
          'Menyimpan hasil analisis di arsip pribadi',
          'Mengirim hasil analisis hanya kepada murid',
          'Mencetak hasil analisis untuk ditempel di kelas',
        ], 'Rapat guru dengan diskusi terbuka adalah salah satu dari empat bentuk diseminasi.'),
      ],
      sumber: `${SUMBER} subbab 3.4`,
    },

    // ───────────────────────── S5 ELABORASI ─────────────────────────
    {
      id: 'm3t3s5',
      alur: 'elaborasi',
      judul: 'Tantangan dalam Merancang Pembelajaran Berbasis TaRL',
      menit: 20,
      tujuan: [
        'Mengidentifikasi bagian TaRL yang sudah dan belum dikuasai.',
        'Menyusun strategi pengembangan diri untuk memperdalam TaRL.',
      ],
      bacaan: [
        p('Memperdalam TaRL membutuhkan **refleksi kritis dan kolaborasi profesional**. Guru perlu mengenali aspek yang belum dipahami lalu menyusun tindak lanjut yang sistematis.'),
        daftar([
          '**Identifikasi pemahaman saat ini** — apa yang sudah dikuasai dan apa yang masih perlu diperkuat.',
          '**Rumuskan pertanyaan reflektif** untuk menggali area yang perlu diperdalam.',
          '**Tentukan strategi pengembangan** — studi literatur, pelatihan, atau diskusi profesional.',
          '**Catat pembelajaran baru** dan implikasinya terhadap praktik mengajar.',
        ], 'Empat langkah konkret', true),
        p('Buku ajar menyediakan tabel refleksi dengan empat pertanyaan yang diterapkan pada lima komponen pembelajaran. Pola ini mirip tabel KWL: apa yang saya ketahui, apa yang ingin saya ketahui, bagaimana mengetahuinya, dan apa yang telah saya pelajari.'),
        tabel(['Komponen', 'Pertanyaan refleksi'], [
          ['Tujuan pembelajaran', 'Apa yang saya ketahui? Apa yang ingin saya ketahui? Bagaimana saya mengetahuinya? Apa yang telah saya pelajari?'],
          ['Asesmen awal', 'Empat pertanyaan yang sama'],
          ['Asesmen formatif', 'Empat pertanyaan yang sama'],
          ['Asesmen sumatif', 'Empat pertanyaan yang sama'],
          ['Kegiatan pembelajaran', 'Empat pertanyaan yang sama'],
        ], 'Struktur refleksi pemahaman (diadaptasi dari Tabel 3.2)'),
        p('Tantangan yang muncul wajar. Misalnya, guru bisa saja masih ragu bagaimana merancang asesmen awal yang cepat untuk kelas besar, bagaimana mengatur kelompok yang terus berpindah, atau bagaimana menyelaraskan asesmen formatif dan sumatif dengan tujuan. Justru dengan menuliskannya, tantangan itu berubah menjadi agenda belajar yang jelas.'),
        p('Aktivitas ini bukan sebatas mengisi tabel. Ia adalah praktik pembelajaran yang **reflektif, kolaboratif, dan berorientasi perbaikan berkelanjutan**. Guru tidak hanya memperkuat pemahaman teori, tetapi juga mengembangkan keterampilan merancang pembelajaran yang **adaptif dan responsif** terhadap kebutuhan murid yang beragam.'),
        kotak('contoh', 'Seorang guru menulis pada baris "Asesmen awal": Saya tahu asesmen awal tidak untuk nilai. Saya ingin tahu cara membuat asesmen awal yang cepat untuk 36 murid. Saya akan mencari tahu lewat diskusi dengan guru matematika dan mencoba kuis 3 soal di aplikasi. Setelah mencoba, saya belajar bahwa 3 soal bertingkat sudah cukup memetakan murid ke tiga kelompok.', 'Ilustrasi pengisian (bukan isi dokumen)'),
      ],
      poin: [
        'Kenali dulu apa yang sudah dan belum Anda kuasai tentang TaRL.',
        'Rumuskan pertanyaan reflektif untuk area yang perlu diperdalam.',
        'Pilih strategi: studi literatur, pelatihan, atau diskusi profesional.',
        'Refleksi mencakup lima komponen: tujuan, asesmen awal, formatif, sumatif, kegiatan.',
      ],
      tugas: {
        petunjuk: 'Gunakan pola tabel refleksi. Fokuskan jawaban pada komponen yang paling menantang bagi Anda.',
        isian: [
          'Apa yang sudah Anda ketahui tentang merancang pembelajaran TaRL (tujuan, asesmen, kegiatan)?',
          'Apa yang masih ingin Anda ketahui atau masih membingungkan? Rumuskan dalam 2–3 pertanyaan reflektif.',
          'Bagaimana Anda akan mencari tahu (literatur, pelatihan, diskusi dengan siapa) dan kapan?',
        ],
      },
      cek: [
        Q('Langkah pertama memperdalam pemahaman TaRL menurut buku ajar adalah...', [
          'Mengidentifikasi pemahaman saat ini, yang sudah dikuasai maupun yang perlu diperkuat',
          'Langsung mengikuti pelatihan',
          'Menyusun rencana pembelajaran baru',
          'Mencatat pembelajaran baru',
        ], 'Urutannya: identifikasi pemahaman, rumuskan pertanyaan, tentukan strategi, catat pembelajaran baru.'),
        Q('Komponen apa saja yang direfleksikan dalam tabel refleksi TaRL?', [
          'Tujuan, asesmen awal, asesmen formatif, asesmen sumatif, dan kegiatan pembelajaran',
          'Sarana, prasarana, anggaran, dan jadwal',
          'Minat, profil belajar, dan kesiapan murid saja',
          'Nilai rapor, absensi, dan sikap murid',
        ], 'Tabel 3.2 memuat lima komponen pembelajaran tersebut.'),
      ],
      sumber: `${SUMBER} subbab 3.5`,
    },

    // ───────────────────────── S6 KONEKSI ─────────────────────────
    {
      id: 'm3t3s6',
      alur: 'koneksi',
      judul: 'Kaitan TaRL dengan UbD dan Pembelajaran Terdiferensiasi',
      menit: 20,
      tujuan: [
        'Menjelaskan peran masing-masing UbD, TaRL, dan pembelajaran terdiferensiasi.',
        'Memetakan keterkaitan ketiganya dalam pembelajaran mendalam.',
      ],
      pemantik: ['"Di mana posisi setiap murid dalam keterampilan dasar yang akan dipelajari, saat ini?"'],
      bacaan: [
        p('UbD, TaRL, dan pembelajaran terdiferensiasi memiliki fokus berbeda, tetapi **tujuan akhirnya sama**: membangun pemahaman mendalam yang memfasilitasi penguasaan pengetahuan, berpikir kritis, dan kemampuan adaptif murid.'),
        tabel(['Pendekatan', 'Menjawab', 'Peran'], [
          ['UbD (Understanding by Design)', '"Ke mana?" — tujuan', 'Memastikan tujuan yang jelas, relevan, menantang, dan berfokus pada pemahaman mendalam sebagai kompas; lewat tiga tahap: tujuan, asesmen, kegiatan.'],
          ['TaRL', '"Dari mana mulai?" — titik mulai', 'Memastikan titik mulai yang tepat sehingga tak ada murid tertinggal karena pondasi lemah.'],
          ['Pembelajaran terdiferensiasi', '"Bagaimana?" — jalan tiap murid', 'Menyesuaikan konten, proses, produk, dan lingkungan belajar sesuai kesiapan, minat, dan profil belajar.'],
        ], 'Pembagian peran ketiga pendekatan'),
        p('UbD mengarahkan guru agar pengalaman belajar tidak berhenti pada konten dangkal, tetapi mendorong **transfer pengetahuan** ke konteks yang lebih luas.'),
        p('TaRL berangkat dari pertanyaan mendasar tentang posisi setiap murid dalam keterampilan dasar saat ini, selaras dengan prinsip ZPD Vygotsky. Buku ajar mengibaratkannya seperti memastikan semua pejalan kaki punya sepatu yang layak dan tahu cara berjalan sebelum menempuh perjalanan jauh.'),
        p('Pembelajaran terdiferensiasi menjadi **alat fleksibel** untuk mempersonalisasi perjalanan belajar. Urutannya dapat dibayangkan begini: **UbD menentukan tujuan, TaRL memastikan pondasi, diferensiasi mengakomodasi keragaman** sambil memberi dukungan yang tepat (scaffolding) agar setiap murid mencapai pemahaman mendalam.'),
        p('Ketiga pendekatan bertemu pada gagasan yang sama: pembelajaran efektif terjadi ketika tantangan disesuaikan dengan zona perkembangan murid dan murid mendapat dukungan yang pas. Tanpa tujuan yang jelas, guru kehilangan arah; tanpa titik mulai yang tepat, banyak murid tertinggal; tanpa diferensiasi, keragaman murid tidak terlayani.'),
        p('Untuk menginternalisasi hubungan ini, buku ajar menyarankan guru membuat **representasi visual** seperti peta konsep, diagram, atau poster. Visualisasi bukan sekadar alat bantu, melainkan sarana memahami hubungan logis antara teori dan praktik, sehingga guru dapat menyusun tujuan yang bermakna, asesmen awal yang efektif, dan kegiatan yang adaptif serta kontekstual.'),
      ],
      poin: [
        'UbD = tujuan (kompas), TaRL = titik mulai (pondasi), diferensiasi = cara (jalur tiap murid).',
        'Ketiganya bermuara pada pemahaman mendalam.',
        'TaRL selaras dengan ZPD Vygotsky.',
        'Peta konsep atau diagram membantu menginternalisasi keterkaitan ketiganya.',
      ],
      tugas: {
        petunjuk: 'Buat peta konsep sederhana (di kertas atau dalam bentuk teks) yang menghubungkan UbD, TaRL, dan pembelajaran terdiferensiasi, lalu jawab pertanyaan berikut.',
        isian: [
          'Tuliskan peta konsep Anda dalam bentuk teks (misalnya: UbD → ..., TaRL → ..., Diferensiasi → ..., hubungan antarketiganya).',
          'Pada satu topik yang akan Anda ajarkan, bagaimana ketiga pendekatan ini bekerja bersama?',
        ],
      },
      cek: [
        Q('Dalam keterkaitan ketiga pendekatan, peran khas TaRL adalah...', [
          'Memastikan titik mulai yang tepat sehingga pondasi murid kuat',
          'Menentukan tujuan pembelajaran jangka panjang',
          'Menyediakan pilihan produk akhir bagi murid',
          'Menyusun asesmen sumatif berskala besar',
        ], 'Buku ajar: UbD menentukan tujuan, TaRL memastikan pondasi, diferensiasi mengakomodasi keragaman.'),
        Q('Pembelajaran terdiferensiasi menjawab aspek...', [
          '"Bagaimana" setiap murid mencapai tujuan sesuai kesiapan, minat, dan profilnya',
          '"Ke mana" arah tujuan pembelajaran',
          '"Kapan" asesmen sumatif dilakukan',
          '"Siapa" yang berhak naik kelas',
        ], 'Diferensiasi menyesuaikan konten, proses, produk, dan lingkungan belajar.'),
        Q('Mengapa buku ajar menyarankan guru membuat peta konsep atau diagram?', [
          'Untuk menginternalisasi hubungan logis antara teori dan praktik ketiga pendekatan',
          'Sebagai hiasan dinding kelas',
          'Sebagai pengganti rencana pembelajaran',
          'Untuk dinilai oleh murid',
        ], 'Visualisasi adalah sarana menginternalisasi keterkaitan konsep, bukan sekadar alat bantu.'),
      ],
      sumber: `${SUMBER} subbab 3.6`,
    },

    // ───────────────────────── S7 AKSI ─────────────────────────
    {
      id: 'm3t3s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Merancang Pembelajaran Berbasis TaRL',
      menit: 25,
      tujuan: [
        'Menyusun rencana pembelajaran yang menerapkan TaRL.',
        'Menetapkan langkah awal, tindakan konkret, dan cara mengukur keberhasilan.',
      ],
      bacaan: [
        p('Pendekatan TaRL menekankan penyesuaian pembelajaran dengan **tingkat kemampuan aktual** murid agar mereka dapat mengonstruksi pengetahuan baru, berpijak pada teori ZPD Vygotsky. Guru bukan hanya menyampaikan materi, tetapi memahami perbedaan kemampuan dan kebutuhan murid.'),
        p('Dalam TaRL, guru berperan sebagai **aktivator dan kolaborator**, menjadi partner belajar murid. Guru membantu murid menemukan kembali kegembiraan belajar, membangun pondasi yang kuat, dan aktif berpartisipasi. Dengan begitu pembelajaran bukan sekadar transfer informasi, tetapi transformasi bagi setiap individu.'),
        daftar([
          'Tuliskan **langkah awal** yang akan Anda lakukan setelah mempelajari prinsip dasar TaRL.',
          'Tuliskan **tindakan konkret** untuk menerapkan TaRL dalam perencanaan pembelajaran.',
          'Susun **rencana pembelajaran** yang berorientasi pada penerapan TaRL.',
        ], 'Tiga langkah aksi nyata dari buku ajar', true),
        p('Saat menyusun rencana, gunakan alur yang sudah Anda pelajari: rancang tujuan, asesmen, dan kegiatan; lakukan asesmen awal yang cepat dan bukan untuk nilai; bentuk kelompok fleksibel; siapkan aktivitas sesuai tingkat; lacak kemajuan; pindahkan murid yang sudah menguasai; ulangi siklusnya. Periksa kembali dengan rubrik analisis dari sesi kolaborasi.'),
        kotak('contoh', 'Topik: Basis data (kelas XI RPL). Asesmen awal: 4 soal singkat tentang tabel, kolom, dan query SELECT sederhana. Kelompok: (1) penguatan konsep tabel dengan contoh data kelas, (2) latihan SELECT-WHERE terbimbing, (3) tantangan JOIN untuk yang sudah mahir. Kuis cepat tiap akhir pertemuan menentukan siapa yang naik kelompok. Ukuran keberhasilan: jumlah murid yang naik minimal satu tingkat dalam dua pekan.', 'Ilustrasi rencana konteks SMK (bukan isi dokumen)'),
        p('Jangan lupa menetapkan sejak awal **ukuran keberhasilan** dan waktu refleksi. Karena TaRL berjalan sebagai siklus, hasil refleksi pada putaran pertama menjadi bahan untuk memperbaiki asesmen, pengelompokan, dan aktivitas pada putaran berikutnya.'),
        p('Rencana yang Anda susun adalah bukti pergeseran peran dari penyampai materi menjadi **arsitek pembelajaran** sekaligus mitra murid. Ini komitmen awal untuk menciptakan lingkungan belajar yang **adaptif, menantang, dan kontekstual**.'),
      ],
      poin: [
        'Guru TaRL berperan sebagai aktivator, kolaborator, dan partner belajar murid.',
        'Aksi nyata: langkah awal, tindakan konkret, dan rencana pembelajaran TaRL.',
        'Gunakan alur siklus TaRL dan rubrik analisis untuk memeriksa rencana.',
        'Tetapkan ukuran keberhasilan dan jadwal refleksi.',
      ],
      tugas: {
        petunjuk: 'Susun rencana aksi nyata Anda. Tuliskan sekonkret mungkin agar bisa langsung dijalankan di kelas.',
        isian: [
          'Langkah awal: apa yang akan Anda lakukan pertama kali setelah mempelajari TaRL, dan kapan?',
          'Rencana pembelajaran TaRL: mapel/kelas/topik, bentuk asesmen awal, kelompok dan aktivitas tiap tingkat, serta cara melacak kemajuan.',
          'Bagaimana Anda mengukur keberhasilan rencana ini (indikator apa, kapan dicek)?',
          'Bagaimana dan kapan Anda akan merefleksikan pelaksanaannya (misalnya bersama rekan guru) untuk perbaikan siklus berikutnya?',
        ],
      },
      cek: [
        Q('Dalam TaRL, peran guru yang ditekankan buku ajar adalah...', [
          'Aktivator dan kolaborator yang menjadi partner belajar murid',
          'Penyampai informasi satu arah',
          'Penilai yang fokus pada ranking kelas',
          'Pengawas kedisiplinan semata',
        ], 'Buku ajar menyebut guru TaRL sebagai aktivator dan kolaborator, partner belajar murid.'),
        Q('Tiga langkah aksi nyata TaRL menurut buku ajar adalah...', [
          'Menulis langkah awal, menulis tindakan konkret, dan menyusun rencana pembelajaran TaRL',
          'Membuat soal ujian, menilai, dan membuat rapor',
          'Mengelompokkan murid permanen, memberi tugas, dan memberi nilai',
          'Membaca literatur, menonton video, dan membuat poster',
        ], 'Ketiga langkah itu menerjemahkan prinsip TaRL menjadi kerangka kerja operasional.'),
      ],
      sumber: `${SUMBER} subbab 3.7`,
    },
  ],
  tes: [
    Q('Asumsi keliru apa yang sering membuat murid makin tertinggal menurut buku ajar?', [
      'Semua murid di kelas yang sama dianggap memiliki pondasi pengetahuan yang setara',
      'Setiap murid memiliki kemampuan awal yang berbeda',
      'Asesmen awal diperlukan sebelum mengajar',
      'Kelompok belajar perlu bersifat fleksibel',
    ], 'Pembelajaran sering dimulai dari kurikulum jenjang tanpa memeriksa kesiapan murid.'),
    Q('Seorang guru memberi kuis singkat di awal untuk memetakan murid, lalu tidak memasukkan hasilnya ke rapor. Tindakan ini sesuai TaRL karena...', [
      'Asesmen awal TaRL bertujuan mengidentifikasi kemampuan aktual, bukan memberi nilai',
      'Semua asesmen sebaiknya tidak dinilai',
      'Asesmen awal hanya formalitas',
      'Nilai hanya boleh dari asesmen sumatif akhir tahun',
    ], 'Asesmen awal TaRL personal, cepat, sederhana, dan tidak untuk memberi nilai.'),
    Q('Murid di kelompok "penguatan" ternyata sudah konsisten menguasai keterampilannya pada pekan kedua. Apa langkah yang sesuai TaRL?', [
      'Memindahkan murid ke kelompok tingkat berikutnya dengan tantangan baru',
      'Menahannya di kelompok yang sama sampai akhir semester',
      'Memintanya membantu guru tanpa tantangan baru',
      'Menunggu asesmen sumatif sebelum mengubah kelompok',
    ], 'Kelompok TaRL fleksibel; murid naik tingkat saat menunjukkan penguasaan konsisten.'),
    Q('Mengapa mengajar di tingkat yang tepat meningkatkan motivasi intrinsik murid?', [
      'Murid merasakan kemajuan dan keberhasilan sehingga percaya diri',
      'Murid mendapat hadiah dari guru',
      'Materi menjadi lebih sedikit',
      'Murid tidak perlu mengikuti asesmen',
    ], 'Keberhasilan belajar memupuk percaya diri dan motivasi intrinsik.'),
    Q('Dalam rubrik analisis TaRL, rencana yang menyediakan aktivitas remedial, penguatan, dan pengayaan memenuhi aspek...', [
      'Variasi aktivitas/tugas',
      'Asesmen awal',
      'Dasar pengelompokan',
      'Peran guru sebagai fasilitator',
    ], 'Aspek C6 menanyakan adanya tugas berbeda untuk tingkat kemampuan berbeda.'),
    Q('Kelompok belajar dibentuk berdasarkan teman sebangku. Menurut rubrik TaRL, ini...', [
      'Belum sesuai, karena pengelompokan seharusnya berdasar hasil asesmen kemampuan atau kebutuhan',
      'Sudah sesuai, karena memudahkan pengelolaan kelas',
      'Sudah sesuai, asalkan kelompok tidak berubah',
      'Tidak relevan dengan TaRL',
    ], 'Rubrik menegaskan dasar pengelompokan adalah hasil asesmen, bukan teman sebangku atau abjad.'),
    Q('Tujuan utama analisis dan diseminasi rancangan TaRL bersama rekan sejawat adalah...', [
      'Membangun budaya reflektif dan kolaboratif untuk perbaikan pembelajaran',
      'Mengumpulkan dokumen untuk akreditasi',
      'Menilai kinerja rekan sejawat',
      'Mengganti rencana pembelajaran dengan milik rekan',
    ], 'Buku ajar menekankan analisis bukan sekadar memperbaiki dokumen, tetapi membangun budaya reflektif.'),
    Q('Pasangan pendekatan dan perannya yang tepat adalah...', [
      'UbD – tujuan; TaRL – titik mulai; diferensiasi – cara mencapai tujuan',
      'UbD – titik mulai; TaRL – tujuan; diferensiasi – asesmen',
      'UbD – cara; TaRL – produk; diferensiasi – tujuan',
      'UbD – pengelompokan; TaRL – kurikulum; diferensiasi – nilai',
    ], 'UbD menentukan tujuan, TaRL memastikan pondasi, diferensiasi mengakomodasi keragaman.'),
    Q('Teori yang menjadi pijakan TaRL dalam buku ajar adalah...', [
      'Zona Perkembangan Proksimal (ZPD) Vygotsky',
      'Teori behaviorisme stimulus-respons',
      'Teori kecerdasan majemuk',
      'Teori belajar hafalan',
    ], 'Buku ajar mengaitkan TaRL dengan ZPD dan scaffolding Vygotsky.'),
    Q('Guru yang menyusun rencana TaRL dan siap menjadi mitra murid menunjukkan pergeseran peran dari...', [
      'Penyampai materi menjadi arsitek pembelajaran, aktivator, dan kolaborator',
      'Fasilitator menjadi penceramah',
      'Perancang menjadi pelaksana kurikulum apa adanya',
      'Pendamping menjadi penilai semata',
    ], 'Buku ajar menyebut rencana TaRL sebagai bukti pergeseran peran guru menjadi arsitek pembelajaran.'),
  ],
};
