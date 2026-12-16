import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Naskah Akademik Pembelajaran Mendalam (Kemendikdasmen 2025)';

export const TOPIK: Topik = {
  id: 'm2t2',
  judul: 'Kerangka Kerja Pembelajaran Mendalam',
  ringkas:
    'Mengenal empat komponen kerangka kerja PM: dimensi profil lulusan, prinsip pembelajaran, pengalaman belajar, dan kerangka pembelajaran, lalu memakainya untuk merancang pembelajaran.',
  tujuan: [
    'Menjelaskan empat komponen kerangka kerja PM dan keterkaitannya.',
    'Menguraikan delapan dimensi profil lulusan dan tiga prinsip pembelajaran.',
    'Menjelaskan pengalaman belajar memahami, mengaplikasi, dan merefleksi.',
    'Merancang satu pembelajaran dengan empat kerangka pembelajaran.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm2t2s1',
      alur: 'mulai',
      judul: 'Gambaran Utuh Kerangka Kerja PM',
      menit: 15,
      tujuan: [
        'Menyebutkan empat komponen kerangka kerja PM.',
        'Merefleksikan gambaran lulusan yang ingin Anda hasilkan.',
      ],
      pemantik: ['Seperti apa lulusan SMK yang Anda harapkan lima tahun setelah mereka lulus?'],
      bacaan: [
        p(
          'Pada topik sebelumnya Anda telah memahami mengapa PM diperlukan. Sekarang kita masuk ke **kerangka kerjanya**, yaitu peta yang menghubungkan tujuan akhir pendidikan dengan apa yang terjadi di kelas setiap hari.',
        ),
        tabel(
          ['Komponen', 'Isi', 'Fungsi'],
          [
            ['1. Dimensi profil lulusan', 'Delapan dimensi', 'Tujuan akhir: kompetensi utuh yang dimiliki murid setelah menyelesaikan pendidikan'],
            ['2. Prinsip pembelajaran', 'Berkesadaran, bermakna, menggembirakan', 'Dasar karakteristik PM'],
            ['3. Pengalaman belajar', 'Memahami, mengaplikasi, merefleksi', 'Proses yang dialami murid'],
            ['4. Kerangka pembelajaran', 'Praktik pedagogis, kemitraan pembelajaran, lingkungan pembelajaran, pemanfaatan teknologi digital', 'Panduan sistematis menyusun desain pembelajaran'],
          ],
          'Empat komponen kerangka kerja PM',
        ),
        p(
          'Cara membacanya: **profil lulusan** adalah tujuan. Tujuan itu dicapai melalui **prinsip** berkesadaran, bermakna, dan menggembirakan. Prinsip tersebut diwujudkan dalam **pengalaman belajar** memahami, mengaplikasi, dan merefleksi. Semua itu didukung **praktik pedagogis progresif** oleh guru, **lingkungan belajar** yang aman dan nyaman, **pemanfaatan digital**, dan **kemitraan pembelajaran** yang optimal.',
        ),
        p(
          'Naskah menggambarkan kerangka ini dalam bentuk lingkaran berlapis: delapan dimensi profil lulusan di tengah, dikelilingi prinsip pembelajaran, lalu pengalaman belajar, dan lapisan terluar adalah kerangka pembelajaran. Empat kerangka pembelajaran tersebut diadaptasi dari *Four Elements of Learning Design* (New Pedagogies for Deep Learning).',
        ),
        kotak(
          'penting',
          'Paparan resmi PM menekankan kata **memuliakan**: dalam penerapan PM semua pihak yang terlibat saling menghargai dan menghormati dengan mempertimbangkan potensi, martabat, dan nilai-nilai kemanusiaan. Kata ini menjadi "jiwa" yang mengikat seluruh komponen kerangka.',
          'Memuliakan',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): Bayangkan kerangka ini seperti merancang aplikasi. Profil lulusan adalah tujuan produk, prinsip adalah standar kualitas, pengalaman belajar adalah alur pengguna, dan kerangka pembelajaran adalah infrastruktur pendukungnya. Tanpa salah satunya, produk tidak berjalan utuh.',
          'Analogi untuk guru RPL',
        ),
      ],
      poin: [
        'Kerangka kerja PM terdiri atas empat komponen: dimensi profil lulusan, prinsip pembelajaran, pengalaman belajar, dan kerangka pembelajaran.',
        'Profil lulusan adalah tujuan; prinsip, pengalaman belajar, dan kerangka pembelajaran adalah jalannya.',
        'Empat kerangka pembelajaran: praktik pedagogis, kemitraan pembelajaran, lingkungan pembelajaran, pemanfaatan teknologi digital.',
        'Memuliakan berarti saling menghargai potensi, martabat, dan nilai kemanusiaan.',
      ],
      tugas: {
        petunjuk: 'Sebelum mempelajari tiap komponen, tuliskan pemahaman dan harapan awal Anda.',
        isian: [
          'Tuliskan tiga ciri lulusan SMK yang Anda harapkan. Mengapa ketiganya penting?',
          'Dari empat komponen kerangka kerja PM, mana yang menurut Anda paling sulit diterapkan di sekolah Anda? Jelaskan alasannya.',
        ],
      },
      cek: [
        Q(
          'Empat komponen kerangka kerja PM adalah …',
          [
            'Dimensi profil lulusan, prinsip pembelajaran, pengalaman belajar, kerangka pembelajaran',
            'Kurikulum, silabus, RPP, dan asesmen',
            'Guru, murid, orang tua, dan pengawas',
            'Memahami, mengaplikasi, merefleksi, dan mengevaluasi',
          ],
          'Naskah menyebut keempat komponen tersebut secara eksplisit.',
        ),
        Q(
          'Komponen yang menjadi tujuan akhir atau kompetensi utuh murid setelah menyelesaikan pendidikan adalah …',
          ['Dimensi profil lulusan', 'Kerangka pembelajaran', 'Pengalaman belajar', 'Praktik pedagogis'],
          'Dimensi profil lulusan adalah kompetensi utuh yang harus dimiliki setiap murid.',
        ),
      ],
      sumber: `${SUMBER}, Bab III (pengantar dan Gambar 3.1); Paparan Pembelajaran Mendalam (Hal. 9 dan 13)`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm2t2s2',
      alur: 'konsep',
      judul: 'Delapan Dimensi Profil Lulusan',
      menit: 20,
      tujuan: [
        'Menyebutkan dan menjelaskan delapan dimensi profil lulusan.',
        'Membedakan profil lulusan delapan dimensi dengan Profil Pelajar Pancasila enam dimensi.',
      ],
      bacaan: [
        p(
          'PM di Indonesia difokuskan untuk mewujudkan **delapan dimensi profil lulusan**. Dimensi ini tidak hanya menekankan aspek kognitif, tetapi juga karakter dan keterampilan yang dibutuhkan dalam kehidupan sehari-hari. Naskah merekomendasikan perubahan dari **Profil Pelajar Pancasila (enam dimensi)** menjadi **Profil Lulusan (delapan dimensi)** untuk memenuhi tujuan pendidikan nasional dan tuntutan keterampilan abad ke-21.',
        ),
        tabel(
          ['No', 'Dimensi', 'Inti deskripsi'],
          [
            ['1', 'Keimanan dan ketakwaan terhadap Tuhan YME', 'Keyakinan teguh akan Tuhan dan penghayatan nilai spiritual; tercermin dalam akhlak mulia, kasih, dan tanggung jawab; harmonis dengan Tuhan, sesama, dan lingkungan'],
            ['2', 'Kewargaan', 'Cinta tanah air, menaati aturan dan norma, peduli dan bertanggung jawab sosial, berkomitmen menyelesaikan masalah nyata terkait keberlanjutan; berkontribusi sebagai warga negara dan warga dunia; selaras nilai Pancasila'],
            ['3', 'Penalaran kritis', 'Berpikir logis, analitis, reflektif; menganalisis masalah, mengevaluasi argumen, menghasilkan solusi rasional berbasis bukti'],
            ['4', 'Kreativitas', 'Berpikir inovatif, fleksibel, orisinal; menghasilkan banyak gagasan dan solusi yang unik serta bermanfaat'],
            ['5', 'Kolaborasi', 'Bekerja sama secara gotong royong melalui pembagian peran dan tanggung jawab; menghargai kontribusi dan perbedaan'],
            ['6', 'Kemandirian', 'Bertanggung jawab atas proses dan hasil belajar; berinisiatif, mengatasi hambatan, gigih; pembelajar sepanjang hayat'],
            ['7', 'Kesehatan', 'Kebiasaan hidup sehat, fisik bugar, seimbang kesehatan mental dan fisik (well-being)'],
            ['8', 'Komunikasi', 'Menyampaikan ide dengan jelas, berinteraksi efektif dua arah, menjembatani perbedaan, membangun pemahaman bersama'],
          ],
          'Delapan dimensi profil lulusan',
        ),
        p(
          'Paparan resmi PM menambahkan dua penekanan. Pada **kewargaan**, ada unsur menghargai keberagaman budaya dan harmoni antarbangsa dalam konteks kebinekaan global. Pada **komunikasi**, ada komunikasi **intrapribadi** (untuk refleksi diri) dan **antarpribadi** (menyampaikan ide secara lisan maupun tulisan).',
        ),
        p(
          'Bandingkan dengan enam dimensi Profil Pelajar Pancasila dalam Kurikulum Merdeka: beriman, bertakwa kepada Tuhan YME dan berakhlak mulia; bergotong royong; bernalar kritis; berkebinekaan global; mandiri; dan kreatif. Pada profil lulusan, muncul dimensi yang berdiri sendiri seperti **kesehatan** dan **komunikasi**.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): dalam proyek membuat toko daring untuk UMKM sekitar sekolah, murid Bisnis Digital melatih **kolaborasi** (membagi peran tim), **komunikasi** (wawancara pemilik usaha), **kreativitas** (desain promosi), **penalaran kritis** (membaca data penjualan), dan **kewargaan** (membantu ekonomi lingkungan sekitar).',
          'Satu kegiatan, banyak dimensi',
        ),
      ],
      poin: [
        'Delapan dimensi: keimanan dan ketakwaan terhadap Tuhan YME, kewargaan, penalaran kritis, kreativitas, kolaborasi, kemandirian, kesehatan, komunikasi.',
        'Profil lulusan adalah kompetensi utuh, bukan hanya kognitif.',
        'Naskah merekomendasikan perubahan Profil Pelajar Pancasila enam dimensi menjadi profil lulusan delapan dimensi.',
        'Kesehatan menekankan keseimbangan fisik dan mental (well-being).',
        'Satu kegiatan belajar dapat menumbuhkan beberapa dimensi sekaligus.',
      ],
      cek: [
        Q(
          'Berikut yang termasuk delapan dimensi profil lulusan adalah …',
          ['Kesehatan dan komunikasi', 'Ketangkasan dan kepemimpinan', 'Kedisiplinan dan kepatuhan', 'Kecepatan dan ketepatan'],
          'Kesehatan dan komunikasi termasuk delapan dimensi profil lulusan.',
        ),
        Q(
          'Dimensi "kemandirian" dalam naskah menggambarkan murid yang …',
          [
            'Bertanggung jawab atas proses dan hasil belajarnya serta menjadi pembelajar sepanjang hayat',
            'Selalu bekerja sendiri dan menolak bantuan teman',
            'Hanya belajar ketika diperintah guru',
            'Menghafal materi tanpa bimbingan',
          ],
          'Kemandirian meliputi inisiatif, mengatasi hambatan, gigih, dan pembelajar sepanjang hayat.',
        ),
        Q(
          'Murid yang menilai beberapa argumen lalu mengambil keputusan berdasarkan bukti sedang menunjukkan dimensi …',
          ['Penalaran kritis', 'Kesehatan', 'Kewargaan', 'Keimanan dan ketakwaan'],
          'Penalaran kritis meliputi mengevaluasi argumen dan solusi rasional berbasis bukti.',
        ),
      ],
      sumber: `${SUMBER}, Bab III bagian A (Dimensi Profil Lulusan), Bab II bagian E.1, dan Bab V butir 3; Paparan Pembelajaran Mendalam (Hal. 14–15)`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm2t2s3',
      alur: 'kolaborasi',
      judul: 'Prinsip Berkesadaran, Bermakna, Menggembirakan dan Empat Olah',
      menit: 25,
      tujuan: [
        'Menjelaskan tiga prinsip pembelajaran PM beserta indikator penerapannya.',
        'Menjelaskan olah pikir, olah hati, olah rasa, dan olah raga.',
        'Menganalisis kasus pembelajaran berdasarkan tiga prinsip bersama rekan.',
      ],
      bacaan: [
        p(
          'Tiga prinsip utama PM saling melengkapi. Berikut pengertian menurut naskah dan indikator penerapannya menurut paparan resmi PM.',
        ),
        tabel(
          ['Prinsip', 'Pengertian (naskah)', 'Indikator penerapan (paparan)'],
          [
            ['Berkesadaran (mindful)', 'Murid sadar menjadi pembelajar aktif yang mampu meregulasi diri: memahami tujuan, termotivasi dari dalam, aktif mengembangkan strategi belajar', 'Nyaman belajar; fokus dan konsentrasi; sadar proses berpikir; terbuka pada perspektif baru; ingin tahu'],
            ['Bermakna (meaningful)', 'Murid menerapkan pengetahuan secara kontekstual; terhubung dengan lingkungan; melibatkan isu nyata personal, lokal, nasional, global; melibatkan orang tua dan masyarakat', 'Kontekstual atau relevan dengan kehidupan; terkait pengalaman sebelumnya; bisa diterapkan di konteks baru; terkait bidang ilmu lain; pembelajar sepanjang hayat'],
            ['Menggembirakan (joyful)', 'Suasana positif, menantang, menyenangkan, memotivasi; murid terhubung secara emosional; kebutuhan fisiologis, rasa aman, kasih sayang, penghargaan, dan aktualisasi diri terpenuhi', 'Lingkungan interaktif; aktivitas menarik; menginspirasi; tantangan yang memotivasi; tercapai keberhasilan belajar ("AHA moment")'],
          ],
          'Tiga prinsip pembelajaran',
        ),
        kotak(
          'penting',
          'Menurut paparan, penerapan ketiga prinsip dapat terjadi **secara terpisah ataupun simultan dan tidak harus berurutan**. Menggembirakan juga bukan berarti tanpa tantangan; justru tantangan yang tepat memotivasi.',
        ),
        p(
          'Ketiga prinsip dilaksanakan melalui empat olah yang, dalam pandangan Ki Hajar Dewantara, membentuk manusia seutuhnya:',
        ),
        daftar(
          [
            '**Olah pikir (intelektual):** mengasah akal budi dan kemampuan kognitif, seperti memahami, menganalisis, dan memecahkan masalah.',
            '**Olah hati (etika):** mengasah kepekaan batin, budi pekerti, nilai moral dan spiritual; mengenal nilai kebaikan, sadar tanggung jawab moral, saling menghormati, dan peka secara spiritual.',
            '**Olah rasa (estetika):** mengembangkan kepekaan estetika, empati, dan kemampuan menghargai keindahan serta hubungan antarmanusia.',
            '**Olah raga (kinestetik):** menjaga kesehatan fisik dan membentuk karakter melalui kegiatan jasmani, termasuk disiplin, ketangguhan, dan kerja sama.',
          ],
          'Empat olah',
        ),
        kotak(
          'kasus',
          'Ilustrasi (bukan isi dokumen): Pak Rudi, guru RPL, membuka pelajaran dengan menulis tujuan di papan, lalu langsung menjelaskan konsep API selama 60 menit. Murid diminta menyalin contoh kode dan mengumpulkannya. Banyak murid mengantuk. Sebagian bertanya, "Ini nanti dipakai di mana, Pak?" Pak Rudi menjawab, "Pokoknya keluar di ujian."',
          'Kasus untuk dianalisis',
        ),
      ],
      poin: [
        'Berkesadaran: murid paham tujuan, termotivasi dari dalam, dan mampu meregulasi diri.',
        'Bermakna: pengetahuan diterapkan secara kontekstual dan terhubung dengan kehidupan.',
        'Menggembirakan: suasana positif, menantang, menyenangkan, memotivasi, dan memenuhi kebutuhan dasar murid.',
        'Ketiga prinsip dapat diterapkan terpisah atau bersamaan, tidak harus berurutan.',
        'Prinsip diwujudkan melalui olah pikir, olah hati, olah rasa, dan olah raga.',
      ],
      tugas: {
        petunjuk:
          'Analisis kasus Pak Rudi di atas bersama satu atau dua rekan guru. Gunakan tabel indikator penerapan prinsip.',
        isian: [
          'Indikator prinsip mana yang belum tampak dalam pembelajaran Pak Rudi? Sebutkan buktinya dari kasus.',
          'Usulkan perubahan agar pembelajaran tersebut menjadi bermakna (misalnya mengaitkan API dengan aplikasi yang dipakai murid sehari-hari).',
          'Usulkan satu kegiatan yang membuat pembelajaran itu menggembirakan tanpa menghilangkan tantangan.',
          'Olah mana (pikir, hati, rasa, raga) yang paling jarang muncul di kelas Anda sendiri, dan bagaimana menghadirkannya?',
        ],
      },
      cek: [
        Q(
          'Menurut naskah, pembelajaran berkesadaran terjadi ketika murid …',
          [
            'Memahami tujuan pembelajaran, termotivasi secara intrinsik, dan aktif mengembangkan strategi belajar',
            'Duduk tenang dan mendengarkan guru tanpa bertanya',
            'Mengikuti semua perintah guru tanpa memahami tujuannya',
            'Belajar hanya ketika akan ujian',
          ],
          'Berkesadaran berarti menjadi pembelajar aktif yang mampu meregulasi diri.',
        ),
        Q(
          'Pernyataan yang benar tentang penerapan tiga prinsip PM menurut paparan adalah …',
          [
            'Ketiganya dapat diterapkan terpisah ataupun simultan dan tidak harus berurutan',
            'Ketiganya wajib diterapkan berurutan: berkesadaran, bermakna, lalu menggembirakan',
            'Cukup menerapkan prinsip menggembirakan saja',
            'Prinsip hanya diterapkan pada kegiatan penutup',
          ],
          'Paparan menyatakan penerapan prinsip dapat terpisah atau simultan dan tidak harus berurutan.',
        ),
        Q(
          'Olah hati dalam PM berfokus pada …',
          [
            'Kepekaan batin, budi pekerti, serta nilai moral dan spiritual',
            'Kebugaran fisik dan kekuatan tubuh',
            'Kemampuan menghitung dan menganalisis data',
            'Kepekaan terhadap keindahan seni semata',
          ],
          'Olah hati (etika) mengasah kepekaan batin dan nilai moral serta spiritual.',
        ),
      ],
      sumber: `${SUMBER}, Bab III bagian B (Prinsip Pembelajaran); Paparan Pembelajaran Mendalam (Hal. 10–11 dan 16)`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm2t2s4',
      alur: 'demonstrasi',
      judul: 'Pengalaman Belajar: Memahami, Mengaplikasi, Merefleksi',
      menit: 25,
      tujuan: [
        'Menjelaskan tiga pengalaman belajar dalam PM dan jenis pengetahuan di dalamnya.',
        'Merancang rangkaian memahami–mengaplikasi–merefleksi untuk satu materi di kelas sendiri.',
      ],
      bacaan: [
        p(
          'Pengalaman belajar adalah proses yang dialami murid untuk memperoleh pengetahuan, keterampilan, sikap, atau nilai, di sekolah, tempat kerja, rumah, atau kehidupan sehari-hari. PM memberikan tiga pengalaman belajar yang dilakukan **bertahap** untuk mencapai level pembelajaran mendalam.',
        ),
        p(
          '**1. Memahami.** Fase awal yang membangun kesadaran murid terhadap tujuan pembelajaran dan mendorong mereka **aktif mengonstruksi pengetahuan** dari berbagai sumber dan konteks, bukan menerima secara pasif. Ada tiga jenis pengetahuan pada fase ini:',
        ),
        tabel(
          ['Jenis pengetahuan', 'Pengertian (paparan)'],
          [
            ['Pengetahuan esensial', 'Pengetahuan dasar yang fundamental dalam suatu bidang, harus dikuasai untuk membangun pemahaman yang lebih kompleks'],
            ['Pengetahuan aplikatif', 'Pengetahuan tentang penerapan konsep, teori, atau keterampilan dalam situasi nyata untuk menyelesaikan masalah, membuat keputusan, atau mencipta'],
            ['Pengetahuan nilai dan karakter', 'Pemahaman nilai moral, etika, budaya, dan kemanusiaan yang membentuk kepribadian, sikap, dan perilaku'],
          ],
        ),
        p(
          '**2. Mengaplikasi.** Murid menerapkan pengetahuan secara kontekstual sebagai **pendalaman pengetahuan**, secara individu maupun kolaboratif, melalui pemecahan masalah dan pengambilan keputusan. Guru menghadirkan isu dalam konteks lokal, nasional, global, atau **dunia profesional**. Pendekatan multidisiplin dan interdisiplin berperan penting. Hasilnya dapat berupa **produk atau kinerja** murid, yang menumbuhkan keterampilan akademik sekaligus keterampilan hidup.',
        ),
        p(
          '**3. Merefleksi.** Murid mengevaluasi dan memaknai proses serta hasil praktik nyata yang telah dilakukan: sejauh mana tujuan tercapai, apa kekuatan, tantangan, dan yang perlu diperbaiki. Tahap ini melibatkan **regulasi diri**, yaitu kemampuan mengelola belajar secara mandiri (perencanaan, pelaksanaan, pengawasan, evaluasi). Murid menerima umpan balik spesifik dari guru, teman, komunitas, atau pihak terkait, lalu merumuskan langkah perbaikan.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen), materi "formulir login" di kelas RPL. **Memahami:** murid menelusuri contoh formulir login di aplikasi yang mereka pakai, lalu mendiskusikan konsep validasi input (esensial), cara membuatnya (aplikatif), dan mengapa data pengguna harus dijaga (nilai dan karakter). **Mengaplikasi:** kelompok membuat formulir login untuk aplikasi absensi ekstrakurikuler sekolah. **Merefleksi:** kelompok saling menguji aplikasi, menerima umpan balik, lalu menulis jurnal: apa yang berhasil, apa yang masih error, dan strategi belajar apa yang akan dipakai berikutnya.',
          'Contoh rangkaian pengalaman belajar',
        ),
        kotak(
          'penting',
          'Paparan menegaskan bahwa pengalaman belajar **tidak harus selesai dalam satu kali pertemuan**, dan langkah-langkah model pembelajaran yang sudah ada dapat diadaptasi ke dalam memahami, mengaplikasi, dan merefleksi.',
        ),
      ],
      poin: [
        'Tiga pengalaman belajar PM: memahami, mengaplikasi, merefleksi, dilakukan bertahap.',
        'Memahami mencakup pengetahuan esensial, aplikatif, serta nilai dan karakter.',
        'Mengaplikasi adalah pendalaman pengetahuan melalui pemecahan masalah nyata yang menghasilkan produk atau kinerja.',
        'Merefleksi melibatkan regulasi diri dan umpan balik untuk perbaikan.',
        'Pengalaman belajar tidak harus tuntas dalam satu pertemuan.',
      ],
      tugas: {
        petunjuk:
          'Pilih satu materi dari mata pelajaran Anda. Rancang rangkaian pengalaman belajarnya seperti contoh di atas.',
        isian: [
          'Memahami: apa pengetahuan esensial, aplikatif, serta nilai dan karakter dari materi tersebut, dan bagaimana murid aktif membangunnya?',
          'Mengaplikasi: masalah nyata (lokal atau dunia kerja) apa yang akan dipecahkan murid, dan produk atau kinerja apa yang dihasilkan?',
          'Merefleksi: bagaimana murid mengevaluasi hasilnya dan dari siapa mereka mendapat umpan balik?',
        ],
      },
      cek: [
        Q(
          'Pengetahuan dasar yang fundamental dan harus dikuasai untuk membangun pemahaman lebih kompleks disebut …',
          ['Pengetahuan esensial', 'Pengetahuan aplikatif', 'Pengetahuan nilai dan karakter', 'Pengetahuan meta'],
          'Pengetahuan esensial adalah fondasi dalam suatu bidang ilmu.',
        ),
        Q(
          'Tahap pengalaman belajar yang melibatkan regulasi diri, yaitu perencanaan, pelaksanaan, pengawasan, dan evaluasi cara belajar, adalah …',
          ['Merefleksi', 'Memahami', 'Mengaplikasi', 'Mengingat'],
          'Naskah menyebut tahap refleksi melibatkan regulasi diri.',
        ),
        Q(
          'Murid kelas Bisnis Digital merancang kampanye promosi untuk produk UMKM nyata di sekitar sekolah. Kegiatan ini paling tepat termasuk tahap …',
          ['Mengaplikasi', 'Memahami', 'Merefleksi', 'Prastruktural'],
          'Mengaplikasi adalah menerapkan pengetahuan pada masalah nyata hingga menghasilkan produk atau kinerja.',
        ),
      ],
      sumber: `${SUMBER}, Bab III bagian C (Pengalaman Belajar); Paparan Pembelajaran Mendalam (Hal. 17–22 dan 40)`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm2t2s5',
      alur: 'elaborasi',
      judul: 'Mengukur Kedalaman: Taksonomi SOLO dan Bloom',
      menit: 20,
      tujuan: [
        'Menjelaskan lima tingkat taksonomi SOLO.',
        'Memetakan pengalaman belajar PM pada taksonomi SOLO dan Bloom.',
      ],
      bacaan: [
        p(
          'Bagaimana guru tahu seberapa "dalam" pemahaman murid? Naskah mengaitkan pengalaman belajar PM dengan dua taksonomi: **SOLO** (Structure of Observed Learning Outcomes) dari Biggs & Collis (1982) dan **taksonomi Bloom** revisi Anderson & Krathwohl (2001). Taksonomi SOLO membantu guru menilai kualitas hasil belajar berdasarkan tingkat pemahaman, dari yang dangkal hingga mendalam.',
        ),
        daftar(
          [
            '**Prastruktural:** tidak memahami materi.',
            '**Unistruktural:** memahami satu aspek.',
            '**Multistruktural:** memahami beberapa aspek, tetapi belum menghubungkannya.',
            '**Relasional:** menghubungkan berbagai aspek secara kohesif.',
            '**Berpikir abstrak yang mendalam:** menerapkan pemahaman dalam konteks baru.',
          ],
          'Lima tingkat taksonomi SOLO',
          true,
        ),
        tabel(
          ['Bloom', 'SOLO', 'Pengalaman belajar PM', 'Deskripsi'],
          [
            ['Mencipta, mengevaluasi', 'Berpikir abstrak yang mendalam', 'Merefleksi', 'Memperluas dan menerapkan ide'],
            ['Menganalisis, menerapkan', 'Relasional', 'Mengaplikasi', 'Menghubungkan ide-ide'],
            ['Memahami', 'Multistruktural', 'Memahami', 'Memiliki banyak ide'],
            ['Mengingat', 'Unistruktural', 'Memahami', 'Mengingat kembali'],
            ['–', 'Prastruktural', '–', 'Belum memahami'],
          ],
          'PM dalam taksonomi pembelajaran ranah kognitif (Tabel 3.1)',
        ),
        p(
          'Artinya, pengalaman **memahami** berada pada tingkat unistruktural dan multistruktural (mengingat dan memahami). Pengalaman **mengaplikasi** dan **merefleksi** bergerak ke tingkat relasional dan berpikir abstrak yang mendalam (menerapkan, menganalisis, mengevaluasi, mencipta), sehingga murid mampu menghubungkan ide lalu memperluas dan menerapkannya.',
        ),
        p(
          'Paparan memberi contoh topik fotosintesis. Murid yang hanya bisa memberi definisi berada pada tahap awal memahami. Murid yang menerapkan proses fotosintesis dan mengaitkannya dengan ketersediaan tanaman pangan sedang mengaplikasi. Murid yang mengaitkan fotosintesis dengan konteks lebih luas seperti perubahan iklim dan menyadari perannya sedang merefleksi. Paparan juga menunjukkan bahwa pola yang sama berlaku pada ranah **afektif** (sikap dan internalisasi nilai) dan **psikomotorik** (keterampilan fisik dan praktik langsung, misalnya simulasi jual beli).',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen), materi "struktur data array" di RPL. Unistruktural: murid menyebut definisi array. Multistruktural: murid menyebut cara membuat, mengisi, dan membaca array, tetapi terpisah-pisah. Relasional: murid memilih array untuk menyimpan daftar nilai lalu menghitung rata-ratanya dengan perulangan. Abstrak mendalam: murid menilai kapan array kurang tepat dan mengusulkan struktur lain untuk kasus data siswa yang terus bertambah.',
          'SOLO di kelas RPL',
        ),
      ],
      poin: [
        'SOLO memiliki lima tingkat: prastruktural, unistruktural, multistruktural, relasional, berpikir abstrak yang mendalam.',
        'Memahami setara unistruktural–multistruktural (mengingat dan memahami dalam Bloom).',
        'Mengaplikasi setara relasional (menerapkan, menganalisis).',
        'Merefleksi setara berpikir abstrak yang mendalam (mengevaluasi, mencipta).',
        'Pola yang sama berlaku pada ranah afektif dan psikomotorik.',
      ],
      tugas: {
        petunjuk:
          'Gunakan taksonomi SOLO untuk menilai kedalaman pemahaman murid Anda pada satu materi yang baru diajarkan.',
        isian: [
          'Tuliskan contoh jawaban atau hasil kerja murid untuk tingkat unistruktural, multistruktural, dan relasional pada materi tersebut.',
          'Soal atau tugas seperti apa yang dapat mendorong murid mencapai tingkat berpikir abstrak yang mendalam?',
          'Menurut pengamatan Anda, pada tingkat mana sebagian besar murid Anda saat ini? Apa yang perlu diubah dari cara mengajar Anda?',
        ],
      },
      cek: [
        Q(
          'Murid mampu menyebutkan beberapa aspek materi tetapi belum menghubungkannya. Dalam taksonomi SOLO, murid berada pada tingkat …',
          ['Multistruktural', 'Unistruktural', 'Relasional', 'Prastruktural'],
          'Multistruktural berarti memahami beberapa aspek tanpa menghubungkan.',
        ),
        Q(
          'Dalam Tabel 3.1 naskah, pengalaman belajar "mengaplikasi" berpadanan dengan tingkat SOLO …',
          ['Relasional', 'Unistruktural', 'Multistruktural', 'Prastruktural'],
          'Mengaplikasi = relasional = menerapkan dan menganalisis; menghubungkan ide-ide.',
        ),
        Q(
          'Tingkat SOLO yang ditandai kemampuan menerapkan pemahaman dalam konteks baru adalah …',
          ['Berpikir abstrak yang mendalam', 'Multistruktural', 'Unistruktural', 'Relasional'],
          'Tingkat tertinggi SOLO adalah berpikir abstrak yang mendalam.',
        ),
      ],
      sumber: `${SUMBER}, Bab III bagian C (Tabel 3.1); Paparan Pembelajaran Mendalam (Hal. 23–26)`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm2t2s6',
      alur: 'koneksi',
      judul: 'Empat Kerangka Pembelajaran',
      menit: 25,
      tujuan: [
        'Menjelaskan praktik pedagogis, kemitraan pembelajaran, lingkungan pembelajaran, dan pemanfaatan teknologi digital.',
        'Mengaitkan keempat kerangka pembelajaran dengan prinsip dan profil lulusan.',
      ],
      bacaan: [
        p(
          'Kerangka pembelajaran adalah **panduan sistematis** untuk menciptakan ekosistem yang mendukung pembelajaran bermakna, reflektif, dan kontekstual. Naskah menegaskan bahwa penerapan PM tidak hanya bergantung pada pendekatan kognitif, tetapi pada empat komponen yang saling mendukung.',
        ),
        p(
          '**1. Praktik pedagogis** adalah strategi mengajar yang dipilih guru untuk mencapai tujuan belajar dan dimensi profil lulusan. Guru berfokus pada pengalaman belajar yang **autentik**, mengutamakan praktik nyata, keterampilan berpikir tingkat tinggi, dan kolaborasi. Contoh strategi dalam naskah: pembelajaran berbasis inkuiri, berbasis proyek, berbasis masalah, kolaboratif, berbasis pemikiran desain (design thinking), STEAM, dan SETS. Paparan juga menyebut pembelajaran berdiferensiasi, serta teknik seperti diskusi, peta konsep, advance organiser, dan kerja kelompok.',
        ),
        p(
          '**2. Kemitraan pembelajaran** membentuk hubungan dinamis antara guru, murid, orang tua, komunitas, dan mitra profesional. Kontrol belajar **berpindah dari guru saja menjadi kolaborasi bersama**: murid menjadi rekan belajar yang ikut mendesain strategi belajarnya, keluarga dan masyarakat memberi konteks autentik, dan ahli atau mitra profesional memberi umpan balik. Paparan menyebut contoh mitra di lingkungan sekolah (kepala sekolah, pengawas, guru), di luar sekolah (MGMP, dunia usaha, dunia industri, dan dunia kerja, lembaga pendidikan, media), dan masyarakat (orang tua, komunitas, tokoh masyarakat).',
        ),
        p(
          '**3. Lingkungan pembelajaran** memadukan **ruang fisik, ruang virtual, dan budaya belajar**. Ruang dirancang fleksibel untuk kolaborasi, refleksi, eksplorasi, dan berbagi ide. Budaya belajar dibangun dari norma positif yang berpusat pada nilai-nilai profil lulusan, agar tercipta iklim belajar yang **aman, nyaman, dan saling memuliakan**. Ruang fisik bisa berupa kelas, laboratorium, ruang praktik keterampilan, perpustakaan, hingga lingkungan sekitar.',
        ),
        p(
          '**4. Pemanfaatan teknologi digital** berperan sebagai **katalisator** pembelajaran yang interaktif, kolaboratif, dan kontekstual. Teknologi tidak hanya alat presentasi dan pencari informasi, tetapi juga alat kolaborasi (misalnya platform ruang kerja atau e-learning) dan media eksplorasi serta inovasi, sehingga murid mampu **memilih dan menyaring informasi secara kritis**. Paparan menyebut pemanfaatannya pada perencanaan, pelaksanaan, dan asesmen pembelajaran.',
        ),
        kotak(
          'penting',
          'Koneksi antarkomponen: kerangka pembelajaran adalah "kendaraan" untuk mewujudkan prinsip (berkesadaran, bermakna, menggembirakan) melalui pengalaman belajar (memahami, mengaplikasi, merefleksi) demi tercapainya delapan dimensi profil lulusan. Kemitraan dan teknologi juga terhubung dengan **ekosistem pendidikan** yang akan dibahas di topik Strategi Implementasi.',
          'Benang merah',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen) untuk SMK: praktik pedagogis berupa pembelajaran berbasis proyek membuat situs katalog produk; kemitraan dengan pemilik UMKM dan praktisi industri yang memberi umpan balik; lingkungan berupa lab komputer yang ditata untuk kerja tim plus grup diskusi daring; teknologi berupa repositori kode bersama dan platform desain.',
          'Empat kerangka dalam satu proyek',
        ),
      ],
      poin: [
        'Empat kerangka pembelajaran: praktik pedagogis, kemitraan pembelajaran, lingkungan pembelajaran, pemanfaatan teknologi digital.',
        'Praktik pedagogis mengutamakan pengalaman autentik, praktik nyata, berpikir tingkat tinggi, dan kolaborasi.',
        'Kemitraan memindahkan kontrol belajar dari guru saja menjadi kolaborasi bersama.',
        'Lingkungan pembelajaran = ruang fisik + ruang virtual + budaya belajar yang aman, nyaman, saling memuliakan.',
        'Teknologi digital adalah katalisator, bukan sekadar alat presentasi.',
      ],
      tugas: {
        petunjuk: 'Petakan kondisi empat kerangka pembelajaran di kelas atau jurusan Anda saat ini.',
        isian: [
          'Praktik pedagogis apa yang paling sering Anda gunakan, dan mana yang ingin Anda coba?',
          'Siapa saja mitra (di dalam sekolah, luar sekolah, masyarakat) yang sudah atau bisa dilibatkan dalam pembelajaran Anda?',
          'Bagaimana Anda memanfaatkan teknologi digital selain untuk presentasi, misalnya untuk kolaborasi atau melatih murid menyaring informasi secara kritis?',
        ],
      },
      cek: [
        Q(
          'Menurut naskah, kemitraan pembelajaran membuat kontrol pembelajaran …',
          [
            'Berpindah dari guru saja menjadi kolaborasi bersama',
            'Sepenuhnya berada di tangan orang tua',
            'Sepenuhnya diserahkan kepada dunia industri',
            'Tetap hanya di tangan guru',
          ],
          'Kemitraan memindahkan kontrol dari guru saja menjadi kolaborasi bersama.',
        ),
        Q(
          'Lingkungan pembelajaran dalam PM menekankan integrasi antara …',
          [
            'Ruang fisik, ruang virtual, dan budaya belajar',
            'Gedung, kantin, dan lapangan',
            'Jadwal, absensi, dan nilai',
            'Kepala sekolah, guru, dan tata usaha',
          ],
          'Naskah menyebut lingkungan pembelajaran mengintegrasikan ruang fisik, ruang virtual, dan budaya belajar.',
        ),
        Q(
          'Peran teknologi digital dalam PM menurut naskah adalah …',
          [
            'Katalisator pembelajaran interaktif, kolaboratif, dan kontekstual, termasuk melatih murid menyaring informasi secara kritis',
            'Hanya alat untuk menampilkan materi presentasi',
            'Pengganti peran guru sepenuhnya',
            'Sarana hiburan di sela pelajaran',
          ],
          'Teknologi bukan hanya alat presentasi, tetapi juga alat kolaborasi dan media eksplorasi.',
        ),
      ],
      sumber: `${SUMBER}, Bab III bagian D (Kerangka Pembelajaran); Paparan Pembelajaran Mendalam (Hal. 27–31)`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm2t2s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Merancang Satu Pembelajaran Mendalam',
      menit: 25,
      tujuan: [
        'Menyusun rancangan pembelajaran yang memuat seluruh komponen kerangka kerja PM.',
        'Menetapkan cara mengukur keberhasilan dan melakukan refleksi.',
      ],
      bacaan: [
        p(
          'Saatnya menyatukan semua komponen. Paparan resmi PM memberikan alur perencanaan pembelajaran mendalam dalam empat bagian. Gunakan alur ini sebagai kerangka rencana aksi Anda.',
        ),
        tabel(
          ['Bagian', 'Isi yang dirancang'],
          [
            ['1. Identifikasi', 'Kesiapan murid (pengetahuan awal, minat, latar belakang, kebutuhan belajar); karakteristik materi (jenis pengetahuan, relevansi dengan kehidupan, tingkat kesulitan, integrasi nilai dan karakter); dimensi profil lulusan yang dituju'],
            ['2. Desain pembelajaran', 'Capaian pembelajaran; topik yang kontekstual; lintas disiplin yang relevan; tujuan pembelajaran; empat kerangka pembelajaran (praktik pedagogis, kemitraan, lingkungan, pemanfaatan digital)'],
            ['3. Pengalaman belajar', 'Kegiatan awal, inti (memahami, mengaplikasi, merefleksi), dan penutup, dengan prinsip berkesadaran, bermakna, menggembirakan'],
            ['4. Asesmen', 'Asesmen pada awal, proses, dan akhir pembelajaran'],
          ],
          'Alur perencanaan PM (paparan)',
        ),
        daftar(
          [
            '**Awal:** orientasi yang bermakna, apersepsi yang kontekstual, dan motivasi yang menggembirakan.',
            '**Inti:** murid aktif dalam memahami, mengaplikasi, dan merefleksi; tidak harus selesai dalam satu pertemuan.',
            '**Penutup:** umpan balik konstruktif, menyimpulkan pembelajaran, dan murid ikut merencanakan pembelajaran berikutnya.',
          ],
          'Langkah pembelajaran',
        ),
        p(
          'Paparan memberi contoh utuh bertopik "Peran Manusia dalam Menjaga Ekosistem". Praktik pedagogisnya pembelajaran berbasis proyek; mitranya komunitas peduli sungai, pengelola bank sampah, dan warga sekitar; lingkungannya tepi sungai, forum diskusi daring, dan budaya kolaboratif; teknologinya LMS, pertemuan daring, dan asesmen daring. Murid memahami ekosistem lewat literasi dan peta konsep, mengaplikasi lewat kunjungan lapangan dan proyek pengelolaan sampah, lalu merefleksi lewat presentasi, umpan balik mitra, jurnal, dan evaluasi diri.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen) untuk Bisnis Digital: Identifikasi — murid sudah aktif di media sosial, dimensi yang dituju kreativitas, komunikasi, kolaborasi. Desain — tujuan: murid mampu merancang konten promosi berbasis data; praktik: pembelajaran berbasis proyek; mitra: dua UMKM di sekitar sekolah; lingkungan: lab dan grup daring; digital: aplikasi desain dan analitik media sosial. Pengalaman belajar — memahami prinsip konten pemasaran, mengaplikasi dengan membuat dan mengunggah konten untuk UMKM, merefleksi dengan membandingkan data jangkauan dan umpan balik pemilik usaha. Asesmen — kuis awal, observasi kerja tim, portofolio konten.',
          'Contoh rancangan singkat',
        ),
      ],
      poin: [
        'Perencanaan PM: identifikasi, desain pembelajaran, pengalaman belajar, asesmen.',
        'Identifikasi meliputi kesiapan murid, karakteristik materi, dan dimensi profil lulusan.',
        'Desain memuat tujuan dan empat kerangka pembelajaran.',
        'Langkah awal–inti–penutup menghidupkan prinsip dan pengalaman belajar.',
        'Asesmen dilakukan di awal, proses, dan akhir pembelajaran.',
      ],
      tugas: {
        petunjuk:
          'Susun rancangan satu pembelajaran mendalam untuk kelas yang Anda ampu. Laksanakan, lalu lengkapi refleksinya. Bila memungkinkan, mintalah rekan mengamati pelaksanaannya.',
        isian: [
          'Apa: tuliskan topik, tujuan pembelajaran, dimensi profil lulusan yang dituju, dan empat kerangka pembelajaran (praktik pedagogis, mitra, lingkungan, teknologi).',
          'Kapan dan bagaimana: tuliskan jadwal serta kegiatan awal, inti (memahami, mengaplikasi, merefleksi), dan penutup.',
          'Bagaimana mengukur keberhasilan: asesmen awal, proses, dan akhir apa yang Anda gunakan, dan apa tanda murid sudah mencapai tingkat relasional atau lebih?',
          'Refleksi (isi setelah dilaksanakan): prinsip mana yang paling terasa, apa kendalanya, dan apa yang akan Anda ubah?',
        ],
      },
      cek: [
        Q(
          'Dalam alur perencanaan PM pada paparan, menentukan dimensi profil lulusan yang akan dicapai termasuk bagian …',
          ['Identifikasi', 'Asesmen', 'Penutup', 'Pengalaman belajar'],
          'Bagian identifikasi mencakup kesiapan murid, karakteristik materi, dan dimensi profil lulusan.',
        ),
        Q(
          'Menurut paparan, kegiatan penutup dalam PM sebaiknya berisi …',
          [
            'Umpan balik konstruktif, kesimpulan, dan keterlibatan murid merencanakan pembelajaran berikutnya',
            'Pemberian nilai akhir tanpa penjelasan',
            'Penambahan materi baru yang belum dibahas',
            'Pembacaan ulang seluruh materi oleh guru',
          ],
          'Penutup memberi umpan balik, menyimpulkan, dan melibatkan murid merencanakan langkah berikutnya.',
        ),
      ],
      sumber: 'Paparan Pembelajaran Mendalam (Hal. 37–39 dan 46–51); Naskah Akademik Pembelajaran Mendalam (Kemendikdasmen 2025), Bab III',
    },
  ],

  // ───────────────────────── Tes akhir topik ─────────────────────────
  tes: [
    Q(
      'Urutan logika kerangka kerja PM yang paling tepat adalah …',
      [
        'Profil lulusan sebagai tujuan, dicapai melalui prinsip pembelajaran yang diwujudkan dalam pengalaman belajar dan didukung kerangka pembelajaran',
        'Kerangka pembelajaran sebagai tujuan, dicapai melalui ujian akhir',
        'Pengalaman belajar sebagai tujuan, profil lulusan sebagai metode',
        'Prinsip pembelajaran hanya berlaku pada kegiatan ekstrakurikuler',
      ],
      'Naskah menjelaskan profil lulusan dicapai melalui prinsip, diwujudkan lewat pengalaman belajar, didukung kerangka pembelajaran.',
    ),
    Q(
      'Seorang murid menjaga pola hidup sehat dan mampu mengelola stres saat mengerjakan proyek. Hal ini mencerminkan dimensi …',
      ['Kesehatan', 'Kewargaan', 'Kreativitas', 'Komunikasi'],
      'Dimensi kesehatan mencakup keseimbangan kesehatan fisik dan mental (well-being).',
    ),
    Q(
      'Perubahan profil yang direkomendasikan naskah adalah …',
      [
        'Dari Profil Pelajar Pancasila enam dimensi menjadi Profil Lulusan delapan dimensi',
        'Dari Profil Lulusan delapan dimensi menjadi enam dimensi',
        'Menghapus seluruh dimensi profil',
        'Menambah dimensi menjadi dua belas',
      ],
      'Bab V butir 3 merekomendasikan perubahan menjadi delapan dimensi.',
    ),
    Q(
      'Guru meminta murid RPL membandingkan aplikasi yang mereka pakai sehari-hari sebelum mengenalkan konsep antarmuka pengguna. Prinsip yang paling ditonjolkan adalah …',
      ['Bermakna, karena mengaitkan materi dengan pengalaman dan kehidupan murid', 'Menggembirakan, karena tidak ada tantangan', 'Berkesadaran, karena murid diam mendengarkan', 'Tidak ada prinsip yang diterapkan'],
      'Bermakna berarti terkait pengalaman sebelumnya dan relevan dengan kehidupan nyata.',
    ),
    Q(
      'Pernyataan yang TIDAK sesuai dengan prinsip menggembirakan adalah …',
      [
        'Menggembirakan berarti menghilangkan semua tantangan dalam belajar',
        'Suasana belajar positif dan memotivasi',
        'Murid terhubung secara emosional sehingga lebih mudah mengingat',
        'Kebutuhan rasa aman dan penghargaan murid terpenuhi',
      ],
      'Naskah menyebut suasana menggembirakan tetap menantang.',
    ),
    Q(
      'Tiga jenis pengetahuan pada fase memahami adalah …',
      [
        'Pengetahuan esensial, aplikatif, serta nilai dan karakter',
        'Pengetahuan faktual, hafalan, dan ujian',
        'Pengetahuan dasar, meta, dan humanistik',
        'Pengetahuan teori, praktik, dan sertifikasi',
      ],
      'Naskah menyebut pengetahuan esensial, aplikatif, serta nilai dan karakter.',
    ),
    Q(
      'Murid menguji aplikasi buatannya, menerima masukan dari pengguna, lalu menyusun rencana perbaikan dan strategi belajar berikutnya. Murid sedang berada pada pengalaman belajar …',
      ['Merefleksi', 'Memahami', 'Mengaplikasi', 'Unistruktural'],
      'Merefleksi mencakup evaluasi, umpan balik, regulasi diri, dan langkah perbaikan.',
    ),
    Q(
      'Murid mampu menghubungkan beberapa konsep secara kohesif untuk menyelesaikan suatu masalah. Dalam taksonomi SOLO, ini adalah tingkat …',
      ['Relasional', 'Multistruktural', 'Unistruktural', 'Prastruktural'],
      'Relasional berarti menghubungkan berbagai aspek secara kohesif.',
    ),
    Q(
      'Melibatkan praktisi industri untuk memberi umpan balik pada proyek murid SMK termasuk kerangka pembelajaran …',
      ['Kemitraan pembelajaran', 'Lingkungan pembelajaran', 'Pemanfaatan teknologi digital', 'Prinsip menggembirakan'],
      'Kemitraan mencakup koneksi dengan ahli atau mitra profesional untuk umpan balik.',
    ),
    Q(
      'Pernyataan yang tepat tentang praktik pedagogis dalam PM adalah …',
      [
        'Berbagai strategi seperti inkuiri, proyek, dan berbasis masalah dapat dipakai asalkan menerapkan prinsip berkesadaran, bermakna, dan menggembirakan',
        'PM hanya boleh menggunakan satu model pembelajaran yang ditetapkan pusat',
        'Praktik pedagogis PM melarang ceramah dalam bentuk apa pun',
        'Praktik pedagogis tidak terkait dengan dimensi profil lulusan',
      ],
      'Naskah dan paparan menyebut beragam strategi yang dapat dipakai dengan menerapkan tiga prinsip.',
    ),
  ],
};
