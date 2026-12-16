import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SB = 'Buku Ajar Filosofi Pendidikan dan Pendidikan Nilai (PPG 2025), Topik 3';

export const TOPIK: Topik = {
  id: 'm1t3',
  judul: 'Kode Etik Guru: Apakah Perilaku Guru sebagai Pendidik Perlu Diatur?',
  ringkas:
    'Menyadari pentingnya kode etik profesi, memahami 11 prinsip etika mengajar (Tomlinson dan Little) serta ketentuan kode etik guru dalam Permendikbudristek 67/2024, menelaah kasus pelanggaran, mengaitkan kode etik dengan pendidikan nilai, dan merancang aksi nyata.',
  tujuan: [
    'Menyadari pentingnya kode etik profesi sebagai panduan berperilaku pada semua profesi.',
    'Memahami dan memegang teguh kode etik guru.',
    'Menerapkan kode etik guru dalam menjalankan tugas mengajar.',
  ],
  sesi: [
    // ───────────────────────── S1 MULAI DARI DIRI
    {
      id: 'm1t3s1',
      alur: 'mulai',
      judul: 'Apa Perlunya Kode Etik Profesi Untukku?',
      menit: 15,
      tujuan: [
        'Merefleksikan kasus pelanggaran kode etik guru dengan kerangka 5R.',
        'Merumuskan alasan pribadi mengapa profesi guru memerlukan kode etik.',
      ],
      pemantik: ['Guru sudah memiliki kode etik, tetapi mengapa kasus pelanggaran masih sering terjadi?'],
      bacaan: [
        p('Topik 1 dan Topik 2 telah membuka mata kita bahwa setiap pendidik bertanggung jawab menanamkan nilai, **apa pun mata pelajaran yang diampunya**. Untuk itu guru memiliki pedoman agar berperilaku profesional, bertanggung jawab, dan menjunjung tinggi etika dalam berinteraksi dengan berbagai pihak. Pedoman inilah yang disebut **kode etik guru**.'),
        p('Kenyataannya, buku ajar mencatat masih banyak kasus pelanggaran kode etik yang melibatkan guru dan menjadi viral di media, misalnya guru yang **melakukan kekerasan**, **melanggar norma susila**, atau **menyalahgunakan profesi**. Mengapa hal ini bisa terjadi? Sebelum mempelajari isi kode etik, mari kita merenung dengan kerangka **5R**.'),
        tabel(
          ['Langkah', 'Yang Anda lakukan'],
          [
            ['Reporting (melaporkan)', 'Menuliskan kasus pelanggaran kode etik yang pernah Anda ketahui.'],
            ['Responding (menanggapi)', 'Memberikan tanggapan atas terjadinya kasus tersebut.'],
            ['Relating (mengaitkan)', 'Mengaitkan kasus itu dengan etika profesi yang Anda ketahui.'],
            ['Reasoning (menalar)', 'Menjelaskan apa yang menyebabkan kasus itu dapat terjadi.'],
            ['Reconstructing (merekonstruksi)', 'Bila waktu dapat diulang, apa yang harus diperbaiki agar pelanggaran tidak terjadi.'],
          ],
          'Refleksi pelanggaran kode etik dengan 5R',
        ),
        p('Kerangka 5R bergerak dari **fakta** (apa yang terjadi), ke **sikap** (tanggapan kita), ke **pengetahuan** (etika apa yang terkait), ke **analisis sebab**, lalu ke **perbaikan**. Dengan begitu, refleksi tidak berhenti pada menyalahkan pelaku, tetapi menjadi pelajaran bagi diri sendiri.'),
        kotak('penting', 'Dalam menuliskan kasus, jangan mencantumkan nama asli orang atau sekolah. Fokuslah pada perilakunya dan pelajaran yang bisa diambil.'),
        kotak(
          'contoh',
          'Reporting: seorang guru membagikan tangkapan layar nilai rendah siswa beserta namanya di grup orang tua. Responding: siswa merasa dipermalukan. Relating: guru semestinya menghormati martabat dan privasi peserta didik. Reasoning: guru ingin memotivasi, tetapi tanpa memikirkan dampaknya. Reconstructing: nilai disampaikan secara pribadi disertai rencana perbaikan.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        p('Setelah refleksi ini, tuliskan alasan Anda sendiri mengapa profesi, termasuk profesi guru, memerlukan kode etik. Jawaban Anda akan dibandingkan dengan lima alasan yang dirumuskan buku ajar pada sesi berikutnya.'),
      ],
      poin: [
        'Setiap guru bertanggung jawab menanamkan nilai, apa pun mata pelajarannya.',
        'Kode etik guru adalah pedoman berperilaku profesional, bertanggung jawab, dan etis.',
        'Pelanggaran yang sering muncul: kekerasan, pelanggaran norma susila, penyalahgunaan profesi.',
        '5R: Reporting, Responding, Relating, Reasoning, Reconstructing.',
      ],
      tugas: {
        petunjuk: 'Refleksikan satu kasus pelanggaran kode etik guru yang pernah Anda ketahui dengan kerangka 5R (tanpa menyebut nama asli).',
        isian: [
          'Reporting dan Responding: kasus apa yang Anda ketahui, dan bagaimana tanggapan Anda?',
          'Relating dan Reasoning: etika profesi apa yang terkait, dan apa penyebab kasus itu terjadi?',
          'Reconstructing: bila waktu dapat diulang, apa yang harus diperbaiki agar pelanggaran tidak terjadi?',
          'Mengapa profesi guru perlu kode etik, dan apa yang Anda harapkan dari mempelajari topik ini?',
        ],
      },
      cek: [
        Q(
          'Langkah 5R yang meminta guru menjelaskan penyebab terjadinya kasus adalah …',
          ['Reasoning', 'Reporting', 'Relating', 'Reconstructing'],
        ),
        Q(
          'Langkah Reconstructing dalam 5R berisi …',
          [
            'Apa yang harus diperbaiki agar pelanggaran tidak terjadi bila waktu dapat diulang',
            'Menuliskan kronologi kasus secara lengkap',
            'Mengaitkan kasus dengan etika profesi',
            'Menyampaikan tanggapan pribadi atas kasus',
          ],
        ),
      ],
      sumber: `${SB} Materi 1`,
    },
    // ───────────────────────── S2 EKSPLORASI KONSEP
    {
      id: 'm1t3s2',
      alur: 'konsep',
      judul: 'Apa Etika Dasar yang Harus Dijunjung Guru sebagai Pendidik?',
      menit: 25,
      tujuan: [
        'Menjelaskan lima alasan perlunya kode etik profesi.',
        'Menjelaskan 11 prinsip etika profesi mengajar menurut Tomlinson dan Little.',
      ],
      bacaan: [
        p('Setiap profesi memiliki kode etik karena kode etik menjaga standar moral dan profesionalisme, mencerminkan nilai inti profesi, dan menciptakan lingkungan kerja yang etis dan harmonis. Buku ajar menyebut **lima alasan** kode etik dibutuhkan:'),
        daftar(
          [
            '**Menjamin integritas:** anggota profesi bertindak jujur, adil, dan bertanggung jawab.',
            '**Membangun kepercayaan publik** melalui komitmen pada standar yang tinggi.',
            '**Mengatur perilaku profesional:** anggota tahu batasan yang harus diikuti untuk menjaga nama baik profesi.',
            '**Melindungi pihak yang dilayani**, yaitu hak dan kepentingan peserta didik.',
            '**Menghindari penyalahgunaan wewenang.**',
          ],
          undefined,
          true,
        ),
        p('Etika selalu muncul pada profesi yang memikul tanggung jawab atas kehidupan orang lain berdasarkan keahlian khusus, terlebih bila menyangkut anak dan remaja di bawah usia 20 tahun. Menurut **John Tomlinson dan Vivienne Little** (dalam buku *Education for Values*), pendidikan tidak hanya membekali pengetahuan dan keterampilan untuk mencari nafkah, tetapi juga membantu anak memakai waktu luang secara kreatif, menghormati orang lain serta budaya dan kepercayaan lain, menjadi warga negara yang baik, menyelesaikan masalahnya sendiri, hidup sehat, dan menghargai diri serta pencapaiannya.'),
        p('Karena nilai dianggap bisa berbeda antarkomunitas dan berubah seiring waktu, perlu dirumuskan **etika universal** bagi semua yang menjalankan profesi mengajar. Tomlinson dan Little merumuskan **11 prinsip** dalam tiga kelompok:'),
        tabel(
          ['Kelompok', 'Prinsip', 'Intinya'],
          [
            ['Etika terhadap ilmu pengetahuan', '1. Integritas intelektual', 'Menghormati hakikat ilmu dan cara pengetahuan diperoleh, diuji, dan dibuktikan.'],
            ['', '2. Integritas kejuruan', 'Terus mengikuti perkembangan ilmu, memperluas keterampilan, dan menyesuaikan pedagogi dengan keragaman peserta didik.'],
            ['', '3. Keberanian moral', 'Mandiri dalam berpikir dan bertindak, berani memakai materi atau metode yang tidak populer bila memang dibutuhkan.'],
            ['Etika terhadap peserta didik', '4. Altruisme', 'Mendahulukan kepentingan peserta didik di atas kepentingan pribadi dan menumbuhkan harga dirinya.'],
            ['', '5. Tidak berpihak', 'Menghindari dan mencegah eksploitasi terhadap individu atau kelompok mana pun.'],
            ['', '6. Wawasan kemanusiaan', 'Menghormati keluarga dan keadaan sosial peserta didik, peka keragaman, menghindari stereotip, mengupayakan kesetaraan kesempatan.'],
            ['', '7. Tanggung jawab pengaruh', 'Sadar pengalaman di kelas membekas lama, sehingga berhati-hati meninggalkan jejak positif.'],
            ['Etika terhadap profesi', '8. Kerendahan hati', 'Menyadari kekurangan diri dan bersedia mengakui kesalahan.'],
            ['', '9. Kolegialitas', 'Menghormati, mendengarkan, belajar dari, dan bekerja sama dengan rekan kerja.'],
            ['', '10. Kemitraan', 'Mengakui dan memanfaatkan kontribusi, bakat, serta situasi peserta didik dan rekan mengajar.'],
            ['', '11. Tanggung jawab dan aspirasi profesi', 'Berani menyampaikan pandangan secara terbuka tentang dampak kebijakan pendidikan.'],
          ],
          '11 prinsip etika profesi mengajar (Tomlinson dan Little)',
        ),
        kotak('penting', 'Sebelas prinsip ini berlaku untuk **semua guru tanpa terkecuali**. Coba tandai dalam hati: prinsip mana yang sudah kuat pada diri Anda, dan mana yang masih menjadi tantangan?'),
      ],
      poin: [
        'Lima alasan kode etik: integritas, kepercayaan publik, mengatur perilaku, melindungi peserta didik, mencegah penyalahgunaan wewenang.',
        'Pendidikan tidak hanya membekali kerja, tetapi juga membentuk pribadi dan warga negara yang baik.',
        'Tomlinson dan Little merumuskan 11 prinsip etika mengajar dalam tiga kelompok.',
        'Tiga kelompok: etika terhadap ilmu pengetahuan, terhadap peserta didik, dan terhadap profesi.',
      ],
      tugas: {
        petunjuk: 'Pahami dan resapi 11 prinsip etika di atas, lalu jawab dengan jujur.',
        isian: [
          'Prinsip mana yang menurut Anda sudah kuat Anda jalankan? Berikan contoh nyata.',
          'Prinsip mana yang masih menjadi tantangan untuk Anda wujudkan, dan mengapa?',
        ],
      },
      cek: [
        Q(
          'Guru terus memperbarui pengetahuan dan keterampilannya serta menyesuaikan cara mengajar dengan keragaman siswa. Prinsip yang dijalankan adalah …',
          ['Integritas kejuruan', 'Integritas intelektual', 'Kolegialitas', 'Kerendahan hati'],
        ),
        Q(
          'Prinsip “tanggung jawab pengaruh” (the responsibility of influence) menekankan bahwa …',
          [
            'Pengalaman di kelas membekas lama sehingga guru harus meninggalkan jejak positif',
            'Guru harus memengaruhi kebijakan pendidikan nasional',
            'Guru bertanggung jawab atas pengaruh media sosial siswa',
            'Guru harus memiliki pengaruh di organisasi profesi',
          ],
        ),
        Q(
          'Etika terhadap peserta didik dalam rumusan Tomlinson dan Little meliputi …',
          [
            'Altruisme, tidak berpihak, wawasan kemanusiaan, dan tanggung jawab pengaruh',
            'Integritas intelektual, integritas kejuruan, dan keberanian moral',
            'Kerendahan hati, kolegialitas, dan kemitraan',
            'Kejujuran, disiplin, dan kerapian',
          ],
        ),
      ],
      sumber: `${SB} Materi 2`,
    },
    // ───────────────────────── S3 RUANG KOLABORASI
    {
      id: 'm1t3s3',
      alur: 'kolaborasi',
      judul: 'Apa yang Dapat Aku Lakukan sebagai Guru?',
      menit: 25,
      tujuan: [
        'Merumuskan rencana tindakan untuk menegakkan prinsip-prinsip kode etik.',
        'Mengidentifikasi tantangan penegakan kode etik dan solusinya bersama rekan guru.',
      ],
      pemantik: ['Bagaimana bila dua prinsip etika saling bertentangan dalam praktik sehari-hari?'],
      bacaan: [
        p('Setelah mengenal 11 prinsip etika, saatnya merumuskan **apa yang dapat Anda lakukan** untuk menegakkannya. Buku ajar menyarankan agar rumusan ini didiskusikan dengan rekan sejawat, karena penegakan kode etik adalah kerja bersama.'),
        p('**Siapakah yang disebut guru?** Dalam semangat “dibutuhkan seluruh desa untuk mendidik seorang anak”, semua orang di lingkungan anak dapat berperan sebagai guru. Aristoteles bahkan berpendapat bahwa untuk menjadi berbudi luhur, seseorang harus hidup di lingkungan yang berbudi luhur. Namun dalam konteks kode etik, **guru** didefinisikan sebagai orang yang memiliki ikatan dengan negara atau pemilik sekolah swasta untuk memberikan pengajaran. Orang tua dan tenaga lain yang terlibat dalam layanan pendidikan tidak termasuk dalam pengertian ini.'),
        p('Tidak semua guru dengan sendirinya terdorong menerapkan prinsip-prinsip etika. Di sinilah **peran negara**: masyarakat sebagai penerima manfaat layanan pendidikan wajar mengharapkan kode praktik yang baik dan dapat mendorong pemerintah memberlakukan kode etik profesi guru, meskipun harapannya setiap guru menerimanya dengan sukarela.'),
        kotak(
          'penting',
          'Prinsip kode etik adalah **nilai dalam wujud tindakan**. Dalam praktik, prinsip bisa saling bertentangan. Contoh dari buku ajar: peserta didik membutuhkan konseling akademik atau kelas remedial, sementara guru muda juga masih membutuhkan banyak dukungan dan bimbingan, dan semua tuntutan itu melampaui jam kerja. Hakikat profesionalisme adalah kemampuan memahami hubungan dinamis antarprinsip, mau menerima tanggung jawab, dan memilih panduan yang paling relevan untuk situasi tertentu.',
          'Tantangan: dilema antarprinsip',
        ),
        p('Buku ajar menegaskan bahwa pilihan yang diambil guru dalam situasi dilema tentu sudah mempertimbangkan latar belakang masalahnya. Satu pilihan tidak serta-merta salah dan yang lain benar, karena semuanya adalah prinsip etika yang harus dijalankan. Yang penting, guru menimbangnya dengan sadar dan bertanggung jawab.'),
        tabel(
          ['Kode etik', 'Contoh rencana tindakan'],
          [
            ['Integritas kejuruan', 'Mengikuti satu pelatihan atau komunitas belajar per semester dan menerapkan hasilnya di kelas.'],
            ['Tidak berpihak', 'Membuat rubrik penilaian terbuka yang sama untuk semua siswa.'],
            ['Kolegialitas', 'Rutin berbagi praktik baik dengan rekan serumpun setiap bulan.'],
          ],
          'Ilustrasi format Tabel 3.1 (contoh isian bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Rencana tindakan untuk setiap prinsip lebih kuat bila dirumuskan bersama rekan sejawat.',
        'Dalam konteks kode etik, guru adalah orang yang memiliki ikatan dengan negara atau pemilik sekolah untuk mengajar.',
        'Negara dan masyarakat berperan mendorong berlakunya kode etik guru.',
        'Prinsip etika bisa saling bertentangan; profesionalisme berarti menimbang dan memilih panduan yang paling relevan secara bertanggung jawab.',
      ],
      tugas: {
        petunjuk: 'Bersama rekan sejawat, isi rencana tindakan untuk ke-11 prinsip (dikelompokkan), lalu identifikasi tantangannya.',
        isian: [
          'Rencana tindakan untuk etika terhadap ilmu pengetahuan: integritas intelektual, integritas kejuruan, dan keberanian moral.',
          'Rencana tindakan untuk etika terhadap peserta didik: altruisme, tidak berpihak, wawasan kemanusiaan, dan tanggung jawab pengaruh.',
          'Rencana tindakan untuk etika terhadap profesi: kerendahan hati, kolegialitas, kemitraan, serta tanggung jawab dan aspirasi profesi.',
          'Tuliskan paling sedikit 5 tantangan dalam menegakkan kode etik guru beserta solusi dan langkah aktif untuk mengatasinya.',
        ],
      },
      cek: [
        Q(
          'Menurut buku ajar, hakikat profesionalisme ketika prinsip-prinsip etika saling bertentangan adalah …',
          [
            'Memahami hubungan dinamis antarprinsip, menerima tanggung jawab, dan memilih panduan paling relevan',
            'Selalu mendahulukan prinsip yang paling mudah dijalankan',
            'Menganggap prinsip etika tidak berguna karena tidak memberi panduan jelas',
            'Menunggu keputusan atasan untuk setiap dilema',
          ],
        ),
        Q(
          'Dalam konteks kode etik guru menurut buku ajar, siapa yang termasuk pengertian guru?',
          [
            'Orang yang memiliki ikatan dengan negara atau pemilik sekolah untuk memberikan pengajaran',
            'Semua orang tua peserta didik',
            'Seluruh tenaga kesehatan yang membantu di sekolah',
            'Siapa saja yang pernah mengajar anak secara informal',
          ],
        ),
      ],
      sumber: `${SB} Materi 3; pengertian guru dan tantangan penegakan kode etik dari Materi 2`,
    },
    // ───────────────────────── S4 DEMONSTRASI KONTEKSTUAL
    {
      id: 'm1t3s4',
      alur: 'demonstrasi',
      judul: 'Mari Kita Junjung Kode Etik Guru',
      menit: 25,
      tujuan: [
        'Menjelaskan ketentuan kode etik guru dalam Permendikbudristek Nomor 67 Tahun 2024 Pasal 8 dan 9.',
        'Menyusun rangkuman kode etik guru untuk dipajang di ruang guru.',
      ],
      bacaan: [
        p('Selain prinsip universal dari Tomlinson dan Little, guru di Indonesia memiliki rujukan resmi: **Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 67 Tahun 2024** tentang Fasilitasi terhadap Organisasi Profesi Guru, terutama **Pasal 8 dan Pasal 9**.'),
        p('**Pasal 8 ayat (1)** menyatakan bahwa kode etik guru memuat **tanggung jawab moral guru** terhadap: profesi, peserta didik, rekan seprofesi, orang tua/wali peserta didik, masyarakat, serta peraturan perundang-undangan. **Ayat (2)** mengatur bahwa kode etik guru paling sedikit memuat ketentuan bahwa guru:'),
        daftar(
          [
            'setia dan patuh terhadap Pancasila, UUD 1945, serta peraturan perundang-undangan;',
            'menjalankan tugas dengan penuh tanggung jawab;',
            'memberikan keteladanan serta menumbuhkembangkan sikap bangga dan cinta tanah air;',
            'menjaga kebersamaan, hubungan profesional, kesetiakawanan, dan empati antarrekan seprofesi;',
            'mengedepankan musyawarah untuk mufakat, memiliki motivasi, serta menjaga harkat dan reputasi profesi;',
            'menegakkan prinsip keadilan, keberagaman, toleransi, fasilitatif, dan akomodatif;',
            'menciptakan lingkungan belajar yang nyaman, aman, menyenangkan, objektif, terbuka, edukatif, dan saling menghargai;',
            'membentuk pribadi peserta didik yang berkarakter dan memfasilitasi pembelajaran yang berorientasi pada peserta didik;',
            'memastikan keamanan dan kesehatan jiwa raga peserta didik dari tindak atau bentuk kekerasan;',
            'menjalin komunikasi yang harmonis dan demokratis serta bekerja sama dengan berbagai pihak untuk mengembangkan potensi peserta didik;',
            'menghormati privasi serta berempati atas kondisi dan kemampuan orang tua/wali peserta didik.',
          ],
          'Pasal 8 ayat (2), huruf a–k (diringkas)',
          true,
        ),
        daftar(
          [
            'tindakan yang melanggar Pancasila dan UUD 1945;',
            'tindakan yang dilarang pada organisasi kemasyarakatan sesuai peraturan perundang-undangan;',
            'ikut dalam politik praktis, politik transaksional, dan terafiliasi dengan partai politik;',
            'aktivitas di luar fungsi dan kewenangannya dalam mengatur hal yang berkaitan dengan tugas keprofesionalan guru.',
          ],
          'Pasal 9: tindakan atau perbuatan yang terlarang',
          true,
        ),
        p('Buku ajar meminta guru membuat **rangkuman kode etik guru** dari kedua sumber (11 prinsip Tomlinson dan Little serta Pasal 8–9) dalam bentuk **infografis atau poster**, mencetaknya, dan **menempelkannya di ruang guru** sebagai simbol komitmen bersama. Setelah itu, guru menuliskan refleksi dengan kerangka **4F**: *Facts, Feeling, Finding, Future*.'),
        kotak(
          'contoh',
          'Judul poster: “Kode Etik Kita”. Isinya enam ikon tanggung jawab moral (profesi, peserta didik, rekan, orang tua, masyarakat, aturan), lima janji singkat yang dipilih dari Pasal 8 (misalnya “Kelas kami aman dari kekerasan”), dan satu kotak “Yang tidak kami lakukan” dari Pasal 9.',
          'Ilustrasi poster (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Permendikbudristek 67/2024 Pasal 8 memuat tanggung jawab moral guru terhadap enam pihak.',
        'Kode etik paling sedikit memuat 11 ketentuan (huruf a–k), antara lain keteladanan, lingkungan belajar aman, dan bebas kekerasan.',
        'Pasal 9 melarang, antara lain, politik praktis dan aktivitas di luar kewenangan profesi guru.',
        'Rangkuman kode etik dipajang di ruang guru sebagai simbol komitmen bersama.',
      ],
      tugas: {
        petunjuk: 'Susun rancangan isi poster kode etik guru (boleh dikerjakan bersama rekan, lalu dicetak dan ditempel di ruang guru), kemudian tulis refleksi 4F.',
        isian: [
          'Rancangan isi poster: rangkum kode etik guru dari 11 prinsip Tomlinson dan Little serta Pasal 8–9 Permendikbudristek 67/2024 dalam 6–10 butir singkat.',
          'Facts dan Feeling: fakta atau konteks nyata di sekolah Anda yang terkait materi ini, dan perasaan Anda setelah mempelajarinya.',
          'Finding: hikmah atau pelajaran apa yang Anda dapat dari materi ini?',
          'Future: apa yang akan Anda lakukan ke depan dalam menjalankan profesi sebagai pendidik?',
        ],
      },
      cek: [
        Q(
          'Menurut Pasal 8 ayat (1) Permendikbudristek 67/2024, kode etik guru memuat tanggung jawab moral guru terhadap …',
          [
            'Profesi, peserta didik, rekan seprofesi, orang tua/wali, masyarakat, dan peraturan perundang-undangan',
            'Kepala sekolah, pengawas, dan dinas pendidikan saja',
            'Peserta didik dan orang tua saja',
            'Organisasi profesi dan partai politik',
          ],
        ),
        Q(
          'Tindakan berikut termasuk yang terlarang menurut Pasal 9 adalah …',
          [
            'Ikut dalam politik praktis dan terafiliasi dengan partai politik',
            'Menjalin kerja sama dengan orang tua untuk mengembangkan potensi siswa',
            'Menyampaikan pendapat tentang kebijakan pendidikan secara terbuka',
            'Mengikuti kegiatan organisasi profesi guru',
          ],
        ),
      ],
      sumber: `${SB} Materi 4`,
    },
    // ───────────────────────── S5 ELABORASI PEMAHAMAN
    {
      id: 'm1t3s5',
      alur: 'elaborasi',
      judul: 'Telaah Kasus Pelanggaran Kode Etik',
      menit: 25,
      tujuan: [
        'Mengidentifikasi prinsip kode etik yang dilanggar dalam sejumlah kasus.',
        'Merumuskan langkah pencegahan agar pelanggaran tidak terulang.',
      ],
      bacaan: [
        p('Pemahaman kode etik diuji ketika berhadapan dengan kasus nyata. Pelajari enam kasus dari buku ajar berikut (diringkas). Untuk setiap kasus, jawab tiga pertanyaan: **(1)** Apakah terjadi pelanggaran kode etik? **(2)** Prinsip kode etik apa yang dilanggar? **(3)** Langkah pencegahan apa yang dapat dilakukan?'),
        kotak('kasus', 'Bu Pupung, wali kelas 3A, menjalankan program menabung dan mencatat tabungan siswa dengan teliti. Menjelang lebaran, siswa ingin mencairkan tabungan, tetapi diberi tahu baru bisa diambil akhir tahun ajaran. Setelah ditelusuri kepala sekolah, ternyata Bu Pupung meminjam sebagian uang tabungan untuk keperluan pribadi dan berjanji mengembalikannya di akhir tahun.', 'Kasus 1: Tabungan kelas'),
        kotak('kasus', 'Pak Dudung, guru Geografi favorit, sering menerima bingkisan dari orang tua. Seorang orang tua membelikannya motor baru tanpa sepengetahuan kepala sekolah dan guru lain. Sebagai balasan, Pak Dudung memberi sesi belajar tambahan khusus untuk anak orang tua itu dan membantu menyelesaikan tugas-tugas sekolahnya.', 'Kasus 2: Hadiah motor'),
        kotak('kasus', 'Bu Tina, wali kelas senior, memiliki akses ke data orang tua dan sangat dipercaya. Untuk menambah biaya kuliah anaknya, ia bergabung dengan pemasaran berjenjang produk kesehatan. Saat berkunjung ke rumah orang tua untuk membahas perkembangan anak, ia sekaligus menawarkan produk dagangannya.', 'Kasus 3: Kunjungan rumah sambil berjualan'),
        kotak('kasus', 'Pak Bambang, guru honorer sekaligus anak kepala sekolah, mendatangi kelas tempat Pak Heru mengajar. Keduanya adu mulut di depan murid hingga terjadi pemukulan dan perkelahian. Setelah dipisahkan murid, Pak Bambang merusak motor dan membanting helm Pak Heru di parkiran.', 'Kasus 4: Perkelahian antarguru'),
        kotak('kasus', 'Setelah kepala sekolah mengingatkan kerapian rambut, Pak Eko memberi waktu seminggu kepada siswa laki-laki. Pekan berikutnya, ia menemukan lima siswa belum bercukur dan langsung memotong paksa rambut mereka dengan gunting kelas. Beberapa siswa terluka di kulit kepala dan telinga; para wali murid pun datang mempertanyakannya.', 'Kasus 5: Cukur paksa'),
        kotak('kasus', 'Pak Andri, guru konselor yang ramah, sering menjadi tempat curhat Melati yang orang tuanya kerap bertengkar. Karena kasihan, Pak Andri sering mengajak Melati jalan-jalan sepulang sekolah untuk menghiburnya.', 'Kasus 6: Konselor dan murid'),
        p('Gunakan dua alat analisis yang sudah Anda pelajari: **11 prinsip Tomlinson dan Little** (misalnya altruisme, tidak berpihak, tanggung jawab pengaruh) dan **Pasal 8–9 Permendikbudristek 67/2024** (misalnya tanggung jawab, keadilan, keamanan dari kekerasan, privasi orang tua, batas kewenangan). Perhatikan juga bahwa niat baik tidak selalu membuat tindakan menjadi tepat.'),
      ],
      poin: [
        'Analisis kasus: ada pelanggaran atau tidak, prinsip apa yang dilanggar, dan bagaimana mencegahnya.',
        'Kepentingan pribadi tidak boleh didahulukan di atas kepentingan peserta didik.',
        'Perlakuan istimewa karena pemberian melanggar prinsip tidak berpihak.',
        'Kekerasan dalam bentuk apa pun bertentangan dengan kewajiban menjamin keamanan jiwa raga peserta didik.',
        'Niat baik tetap perlu disertai batas profesional yang jelas.',
      ],
      tugas: {
        petunjuk: 'Untuk setiap kasus, jawab: (1) apakah ada pelanggaran, (2) prinsip apa yang dilanggar, (3) langkah pencegahannya. Diskusikan dengan rekan guru bila memungkinkan.',
        isian: [
          'Analisis Kasus 1 (tabungan kelas) dan Kasus 2 (hadiah motor).',
          'Analisis Kasus 3 (kunjungan rumah sambil berjualan) dan Kasus 4 (perkelahian antarguru).',
          'Analisis Kasus 5 (cukur paksa) dan Kasus 6 (konselor dan murid).',
          'Langkah pencegahan apa yang perlu diterapkan di sekolah Anda agar kasus serupa tidak terjadi?',
        ],
      },
      cek: [
        Q(
          'Pada Kasus 2, Pak Dudung memberi sesi tambahan khusus bagi siswa yang orang tuanya memberinya motor. Prinsip yang paling jelas dilanggar adalah …',
          ['Tidak berpihak (impartiality)', 'Integritas intelektual', 'Keberanian moral', 'Kolegialitas'],
          'Perlakuan istimewa kepada satu siswa karena pemberian orang tua berarti guru berpihak.',
        ),
        Q(
          'Pada Kasus 5, tindakan Pak Eko paling jelas bertentangan dengan ketentuan kode etik bahwa guru …',
          [
            'Memastikan keamanan dan kesehatan jiwa raga peserta didik dari tindak kekerasan',
            'Setia dan patuh terhadap Pancasila',
            'Tidak ikut dalam politik praktis',
            'Menghormati privasi orang tua/wali',
          ],
        ),
        Q(
          'Pada Kasus 1, Bu Pupung meminjam uang tabungan siswa untuk keperluan pribadi. Prinsip yang dilanggar adalah …',
          [
            'Mendahulukan kepentingan peserta didik di atas kepentingan pribadi (altruisme)',
            'Integritas kejuruan',
            'Kemitraan dengan rekan guru',
            'Tanggung jawab dan aspirasi profesi',
          ],
        ),
      ],
      sumber: `${SB} Materi 5`,
    },
    // ───────────────────────── S6 KONEKSI ANTAR MATERI
    {
      id: 'm1t3s6',
      alur: 'koneksi',
      judul: 'Kode Etik dalam Kerangka Pendidikan Nilai',
      menit: 20,
      tujuan: [
        'Mengaitkan kode etik profesi dengan peran guru dalam pendidikan nilai.',
        'Merumuskan komitmen terhadap keseluruhan materi Filosofi Pendidikan dan Pendidikan Nilai.',
      ],
      pemantik: ['Mengapa guru yang menjaga kode etik sebenarnya sedang menjalankan pendidikan nilai?'],
      bacaan: [
        p('Buku ajar meminta guru mengaitkan kode etik profesi dengan perannya dalam pendidikan nilai, sebagai upaya **melestarikan budaya dan nilai-nilai luhur bangsa**. Beberapa benang merah dapat ditarik dari seluruh materi:'),
        tabel(
          ['Dari kode etik', 'Terhubung dengan'],
          [
            ['Prinsip kode etik adalah nilai dalam wujud tindakan', 'Karakter sebagai perwujudan nilai dalam perilaku yang konsisten (Topik 2).'],
            ['Pasal 8: setia pada Pancasila; teladan cinta tanah air', 'Pancasila sebagai landasan filosofi pendidikan nasional (Topik 1).'],
            ['Pasal 8: membentuk pribadi berkarakter dan pembelajaran berorientasi pada peserta didik', 'Pendidikan yang berpihak pada anak dan menuntun kodratnya (Topik 1).'],
            ['Pasal 8: keadilan, keberagaman, toleransi', 'Asas Trikon dan sikap terhadap keberagaman (Topik 1).'],
            ['Tanggung jawab pengaruh; keteladanan', 'Keteladanan konsisten sebagai strategi internalisasi nilai (Topik 2).'],
            ['Kerja sama dengan orang tua dan berbagai pihak', 'Trisentra dan Catur Pusat Pendidikan (Topik 1).'],
          ],
          'Benang merah kode etik dan pendidikan nilai',
        ),
        p('Tomlinson dan Little juga mengingatkan bahwa guru, di mana pun ia mengajar, mau tidak mau menyampaikan gagasan dan prinsip moral. Rumusan tujuan sekolah yang mereka kutip (dokumen *Education in Schools*, 1977) menekankan pemenuhan sisi **kognitif, afektif, dan psikomotorik**: pengetahuan dan keterampilan di satu sisi; sikap pribadi, sikap sosial, perkembangan emosi, keyakinan, dan perilaku di sisi lain. Salah satunya adalah menanamkan rasa hormat terhadap nilai moral, orang lain, diri sendiri, serta toleransi terhadap ras, agama, dan cara hidup lain.'),
        kotak('kutipan', '“Dibutuhkan seluruh desa untuk mendidik seorang anak.”', 'Ungkapan yang dikutip buku ajar'),
        p('Buku ajar meminta hasil analisis disajikan dengan **diagram X** dan **kerangka 4C**. Di aplikasi ini, gunakan empat pertanyaan pemandu berikut: **Connections** (keterkaitan apa yang Anda temukan antara kode etik dan pendidikan nilai?), **Challenge** (gagasan apa yang ingin Anda pertanyakan atau masih menantang?), **Concepts** (konsep kunci apa yang paling penting?), dan **Changes** (perubahan sikap atau tindakan apa yang akan Anda lakukan?).'),
      ],
      poin: [
        'Kode etik adalah nilai dalam wujud tindakan; menjaganya berarti meneladankan nilai.',
        'Ketentuan kode etik guru selaras dengan Pancasila, pendidikan berpihak pada anak, dan sikap terhadap keberagaman.',
        'Tujuan sekolah mencakup aspek kognitif, afektif, dan psikomotorik.',
        'Kerangka 4C: Connections, Challenge, Concepts, Changes.',
      ],
      tugas: {
        petunjuk: 'Analisis keterkaitan kode etik profesi dengan pendidikan nilai menggunakan kerangka 4C, lalu tuliskan komitmen Anda.',
        isian: [
          'Connections: keterkaitan apa yang Anda temukan antara kode etik guru dan peran guru dalam pendidikan nilai?',
          'Challenge: gagasan apa yang masih ingin Anda pertanyakan atau terasa menantang untuk diterapkan?',
          'Concepts: konsep kunci apa dari seluruh mata kuliah ini yang paling penting bagi Anda?',
          'Changes: perubahan apa yang akan Anda lakukan, sebagai komitmen Anda terhadap mata kuliah Filosofi Pendidikan dan Pendidikan Nilai?',
        ],
      },
      cek: [
        Q(
          'Pernyataan “prinsip kode etik adalah nilai dalam wujud tindakan” paling sejalan dengan konsep …',
          [
            'Karakter sebagai perwujudan nilai dalam perilaku yang konsisten',
            'Etika sebagai kajian filosofis yang abstrak',
            'Nilai sebagai keyakinan yang tidak perlu diwujudkan',
            'Moral sebagai hafalan aturan',
          ],
        ),
        Q(
          'Ketentuan kode etik tentang kerja sama dengan orang tua dan berbagai pihak paling erat kaitannya dengan konsep …',
          ['Trisentra dan Catur Pusat Pendidikan', 'Asas Trikon', 'Ranah makna Phenix', 'Kerangka 5R'],
        ),
      ],
      sumber: `${SB} Materi 6; dikaitkan dengan Materi 2, Materi 4, serta Topik 1 dan Topik 2`,
    },
    // ───────────────────────── S7 AKSI NYATA
    {
      id: 'm1t3s7',
      alur: 'aksi',
      judul: 'Mari Lakukan Aksi Nyata',
      menit: 25,
      tujuan: [
        'Merancang tiga aksi nyata yang konsentris dengan diri sebagai pusatnya.',
        'Merefleksikan keseluruhan materi dengan kerangka lampu lalu lintas (Stop, Start, Continue).',
      ],
      bacaan: [
        p('Setelah menyelesaikan seluruh materi, semakin jelas bahwa profesi guru adalah profesi yang **mulia dan strategis**. Seluruh guru, tanpa terkecuali, menjadi ujung tombak dalam mewariskan nilai-nilai luhur budaya Indonesia yang terangkum dalam **Pancasila** kepada generasi penerus.'),
        p('Di abad informasi, peserta didik bisa belajar dari mana saja, sehingga guru bukan lagi sekadar sumber pengetahuan. Ada peran yang lebih besar: **menuntun peserta didik menjalani kodrat hidupnya sebaik mungkin**, yaitu dengan mengenal potensi minat dan bakatnya, memfasilitasi belajar sesuai kebutuhan dan karakter belajarnya, serta membimbingnya menjadi manusia yang berbudi pekerti mulia.'),
        p('Buku ajar meminta Anda merancang **tiga aksi nyata** yang **konsentris dengan Anda sebagai pusatnya**. Konsentris berarti sepusat: aksi dimulai dari diri sendiri, lalu meluas seperti lingkaran.'),
        tabel(
          ['Lingkaran', 'Contoh arah aksi'],
          [
            ['1. Diri sendiri (pusat)', 'Perilaku pribadi yang akan diubah atau dijaga sesuai kode etik.'],
            ['2. Kelas dan peserta didik', 'Pembelajaran yang berpihak pada anak dan menghidupkan nilai.'],
            ['3. Rekan guru dan sekolah', 'Berbagi, berkolaborasi, atau mempromosikan kode etik di lingkungan kerja.'],
          ],
          'Tiga aksi konsentris (penjabaran untuk aplikasi ini)',
        ),
        p('Lalu lakukan refleksi menyeluruh Topik 1 sampai 3 dengan kerangka **lampu lalu lintas**:'),
        daftar(
          [
            '**Stop (merah):** Saya akan berhenti melakukan …',
            '**Ready and Start (kuning):** Saya akan mulai melakukan …',
            '**Continue (hijau):** Saya akan terus melakukan …',
          ],
          'Refleksi Traffic Light',
        ),
        daftar(
          [
            'Menyusun rancangan pembelajaran yang berpusat pada peserta didik dengan menerapkan pokok-pokok pikiran Ki Hadjar Dewantara.',
            'Berbagi pemahaman tentang materi ini dalam komunitas belajar yang Anda ikuti.',
            'Mempromosikan kode etik guru di lingkungan kerja melalui berbagai media (audio/visual).',
          ],
          'Pilihan aksi nyata dari buku ajar (pilih salah satu)',
          true,
        ),
        kotak(
          'contoh',
          'Guru Bisnis Digital memilih aksi ketiga: bersama siswa kelas XII, ia membuat video pendek tentang kode etik guru untuk diputar saat rapat guru. Pusat: ia memulai dengan menepati janji waktu kepada siswa. Kelas: proyek video menjadi latihan produksi konten yang jujur. Sekolah: video dibagikan ke rekan guru.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Guru adalah ujung tombak pewarisan nilai-nilai luhur Pancasila.',
        'Peran guru: menuntun kodrat, mengenal minat dan bakat, memfasilitasi sesuai kebutuhan, membimbing budi pekerti.',
        'Aksi nyata dirancang konsentris: dari diri sendiri, ke kelas, ke sekolah.',
        'Refleksi Traffic Light: Stop, Start, Continue.',
      ],
      tugas: {
        petunjuk: 'Rancang aksi nyata Anda, jalankan, lalu catat hasilnya di sini. Bila memungkinkan, dokumentasikan pelaksanaannya dan bagikan kepada kepala sekolah atau rekan guru.',
        isian: [
          'Tiga aksi nyata konsentris (diri sendiri, kelas, rekan/sekolah): apa yang akan Anda lakukan dan kapan?',
          'Refleksi Traffic Light: apa yang akan Anda hentikan (Stop), mulai (Start), dan teruskan (Continue)?',
          'Aksi nyata pilihan Anda dari tiga pilihan buku ajar: apa, kapan, dan bagaimana pelaksanaannya?',
          'Bagaimana Anda mengukur keberhasilan aksi tersebut, dan apa hasil refleksi setelah menjalankannya?',
        ],
      },
      cek: [
        Q(
          'Aksi nyata yang “konsentris dengan guru sebagai pusatnya” berarti …',
          [
            'Aksi dimulai dari diri guru sendiri lalu meluas ke kelas dan sekolah',
            'Aksi hanya dilakukan oleh kepala sekolah',
            'Aksi dilakukan serentak oleh seluruh guru tanpa perencanaan pribadi',
            'Aksi difokuskan pada satu siswa saja',
          ],
        ),
        Q(
          'Dalam refleksi Traffic Light, bagian “Continue” berisi …',
          ['Hal yang akan terus dilakukan', 'Hal yang akan dihentikan', 'Hal yang akan mulai dilakukan', 'Hal yang perlu dilaporkan ke atasan'],
        ),
      ],
      sumber: `${SB} Materi 7`,
    },
  ],
  tes: [
    Q(
      'Mengapa profesi guru memerlukan kode etik meskipun sebagian besar guru berniat baik?',
      [
        'Karena kode etik menjamin integritas, membangun kepercayaan publik, melindungi peserta didik, dan mencegah penyalahgunaan wewenang',
        'Karena guru tidak dapat dipercaya tanpa pengawasan ketat',
        'Karena kode etik menggantikan peran kurikulum',
        'Karena kode etik hanya diperlukan untuk kenaikan pangkat',
      ],
    ),
    Q(
      'Seorang guru mengakui di depan kelas bahwa penjelasannya kemarin keliru dan memperbaikinya. Prinsip yang ia tunjukkan adalah …',
      ['Kerendahan hati', 'Keberanian moral', 'Kemitraan', 'Tidak berpihak'],
    ),
    Q(
      'Guru tetap menggunakan metode yang kurang populer karena secara keilmuan memang paling tepat untuk materi itu. Ini mencerminkan …',
      ['Keberanian moral', 'Altruisme', 'Kolegialitas', 'Tanggung jawab dan aspirasi profesi'],
    ),
    Q(
      'Guru menghindari stereotip terhadap siswa dari latar belakang keluarga tertentu dan mengupayakan kesempatan belajar yang setara. Prinsip yang dijalankan adalah …',
      ['Wawasan kemanusiaan', 'Integritas intelektual', 'Kerendahan hati', 'Kolegialitas'],
    ),
    Q(
      'Seorang guru menulis artikel terbuka tentang dampak sebuah kebijakan pendidikan terhadap praktik di kelas. Prinsip yang sesuai adalah …',
      ['Tanggung jawab dan aspirasi profesi', 'Tidak berpihak', 'Integritas kejuruan', 'Altruisme'],
    ),
    Q(
      'Menurut Permendikbudristek 67/2024, ketentuan “memastikan keamanan dan kesehatan jiwa raga peserta didik terkait tindak kekerasan” paling relevan untuk menilai kasus …',
      ['Guru yang mencukur paksa rambut siswa hingga terluka', 'Guru yang menabung bersama siswa', 'Guru yang mengikuti komunitas belajar', 'Guru yang menyampaikan kritik kebijakan'],
    ),
    Q(
      'Dalam Kasus 3, Bu Tina menawarkan produk dagangan saat kunjungan rumah untuk membahas perkembangan siswa. Masalah utamanya adalah …',
      [
        'Memanfaatkan kepercayaan dan akses sebagai wali kelas untuk kepentingan pribadi',
        'Melakukan kunjungan rumah kepada orang tua',
        'Membahas perkembangan akademik siswa dengan orang tua',
        'Memiliki pekerjaan sampingan di luar jam sekolah',
      ],
      'Kunjungan rumah itu baik; yang bermasalah adalah menyalahgunakan akses dan kepercayaan profesional untuk berjualan.',
    ),
    Q(
      'Ketika dua prinsip etika saling bertentangan (misalnya kebutuhan remedial siswa dan kebutuhan bimbingan guru muda di luar jam kerja), sikap profesional menurut buku ajar adalah …',
      [
        'Menimbang hubungan antarprinsip dengan sadar, menerima tanggung jawab, dan memilih panduan paling relevan',
        'Mengabaikan kedua kebutuhan karena melampaui jam kerja',
        'Selalu memilih yang paling sedikit menyita waktu',
        'Menyimpulkan bahwa prinsip etika tidak berguna',
      ],
    ),
    Q(
      'Hubungan kode etik guru dengan pendidikan nilai yang paling tepat adalah …',
      [
        'Guru yang menjaga kode etik sedang meneladankan nilai, sehingga kode etik menjadi bagian dari pendidikan nilai',
        'Kode etik hanya mengatur administrasi, terpisah dari pendidikan nilai',
        'Pendidikan nilai hanya untuk siswa, kode etik hanya untuk guru, keduanya tidak berkaitan',
        'Kode etik menggantikan kebutuhan akan pendidikan nilai',
      ],
    ),
    Q(
      'Menurut Pasal 9 Permendikbudristek 67/2024, yang termasuk tindakan terlarang bagi guru adalah …',
      [
        'Aktivitas di luar fungsi dan kewenangannya dalam mengatur hal yang berkaitan dengan tugas keprofesionalan guru',
        'Menjalin komunikasi yang harmonis dengan orang tua',
        'Menegakkan prinsip keadilan dan toleransi',
        'Memberikan keteladanan cinta tanah air',
      ],
    ),
  ],
};
