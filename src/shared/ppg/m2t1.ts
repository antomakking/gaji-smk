import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Naskah Akademik Pembelajaran Mendalam (Kemendikdasmen 2025)';

export const TOPIK: Topik = {
  id: 'm2t1',
  judul: 'Mengapa Pembelajaran Mendalam?',
  ringkas:
    'Memahami latar belakang, tantangan, dan tujuan Pembelajaran Mendalam (PM), serta lima landasan pemikirannya: filosofis-pedagogis, teoretis, sosiologis, yuridis, dan empiris.',
  tujuan: [
    'Menjelaskan tantangan pendidikan Indonesia yang melatarbelakangi Pembelajaran Mendalam.',
    'Menjelaskan definisi PM dan kedudukannya sebagai pendekatan pembelajaran, bukan kurikulum.',
    'Menguraikan landasan filosofis-pedagogis, teoretis, sosiologis, yuridis, dan empiris PM.',
    'Menyusun langkah awal penerapan PM di kelas sendiri.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm2t1s1',
      alur: 'mulai',
      judul: 'Tantangan Pendidikan Kita: Bersekolah tetapi Belum Belajar',
      menit: 15,
      tujuan: [
        'Mengenali tantangan masa depan dan krisis pembelajaran yang dihadapi pendidikan Indonesia.',
        'Merefleksikan praktik mengajar sendiri terhadap tantangan tersebut.',
      ],
      pemantik: [
        'Apakah murid di kelas Anda benar-benar belajar, atau sekadar hadir dan menyelesaikan tugas?',
        'Bekal apa yang dibutuhkan murid SMK untuk menghadapi dunia yang cepat berubah?',
      ],
      bacaan: [
        p(
          'Naskah Akademik Pembelajaran Mendalam dibuka dengan gambaran masa depan yang menuntut kesiapan serius dari dunia pendidikan. Kehidupan masyarakat akan makin **kompleks, dinamis, tidak pasti, tak terduga, dan ambigu**, sangat dipengaruhi perkembangan ilmu pengetahuan dan teknologi. Masyarakat juga makin beragam sehingga rentan konflik. Karena itu, murid perlu disiapkan agar mandiri, ulet, adaptif, mampu mengatasi rintangan, bahkan menjadi agen perubahan, serta memiliki **pola pikir bertumbuh (growth mindset)**: mau menerima kritik dan yakin dirinya punya potensi untuk berkembang.',
        ),
        p(
          'Dari sisi akses, Indonesia relatif berhasil: angka partisipasi kasar SD dan SMP sudah tinggi. Namun, persoalan **mutu** masih besar. Hasil PISA menunjukkan kemampuan literasi membaca dan numerasi murid Indonesia masih di bawah rata-rata internasional. Paparan resmi PM menambahkan bahwa sebagian besar murid kita baru mampu menjawab soal level rendah (lower order thinking skills), sedangkan yang mampu menjawab soal berpikir tingkat tinggi kurang dari satu persen.',
        ),
        daftar(
          [
            'Pembelajaran masih didominasi **ceramah satu arah**.',
            'Asesmen banyak mengandalkan **hafalan**.',
            'Proses belajar belum menumbuhkan **kreativitas dan berpikir kritis**.',
            'Ada **kesenjangan efektivitas pembelajaran** antarsekolah dan antardaerah, termasuk ketimpangan akses internet dan perangkat digital.',
            'Beban kerja guru berat dan banyak tersita urusan **administratif**, sehingga fokus sebagai pendidik berkurang.',
          ],
          'Penyebab hasil belajar belum sesuai harapan (menurut naskah)',
        ),
        p(
          'Akibatnya muncul fenomena yang disebut naskah sebagai **"bersekolah tetapi tidak belajar"**. Kurikulum Merdeka, berbagai pelatihan guru dan kepala sekolah, serta perbaikan akreditasi sudah dilakukan, tetapi dinilai belum cukup untuk mempercepat tujuan pendidikan nasional.',
        ),
        p(
          'Di sisi lain ada peluang. Indonesia kaya keberagaman budaya, bahasa, kearifan lokal, dan sumber daya, yang bisa membuat pembelajaran lebih kontekstual dan bermakna. Teknologi makin terjangkau, meski naskah juga mengingatkan bahwa teknologi yang dipakai tidak produktif dapat menurunkan semangat dan konsentrasi belajar. Momentum **Bonus Demografi 2035** dan **visi Indonesia Emas 2045** menjadi tantangan sekaligus peluang: lulusan harus siap secara teknis dan juga memiliki soft skills, karakter, dan kemampuan berpikir kritis.',
        ),
        kotak(
          'penting',
          'Naskah menegaskan bahwa transformasi pendidikan yang efektif bukan bersifat top-down, melainkan **bottom-up, dimulai dari transformasi pembelajaran di setiap ruang kelas**. Artinya, perubahan dimulai dari apa yang Anda lakukan bersama murid.',
          'Transformasi dimulai dari kelas',
        ),
      ],
      poin: [
        'Masa depan digambarkan kompleks, dinamis, tidak pasti, dan ambigu; murid perlu mandiri, adaptif, dan berpola pikir bertumbuh.',
        'Akses pendidikan sudah baik, tetapi mutu (literasi, numerasi, berpikir tingkat tinggi) masih rendah.',
        'Ceramah satu arah, asesmen hafalan, dan beban administrasi guru ikut menyebabkan krisis pembelajaran.',
        'Bonus Demografi 2035 dan Indonesia Emas 2045 adalah tantangan sekaligus peluang.',
        'Transformasi efektif berjalan bottom-up, dimulai dari ruang kelas.',
      ],
      tugas: {
        petunjuk:
          'Renungkan praktik mengajar Anda selama satu semester terakhir. Jawablah dengan jujur; tidak ada jawaban benar atau salah.',
        isian: [
          'Dari daftar penyebab krisis pembelajaran di atas, mana yang paling sering terjadi di kelas Anda? Berikan satu contoh nyata.',
          'Ceritakan satu momen ketika Anda merasa murid "hadir tetapi tidak belajar". Apa tanda-tandanya?',
          'Kemampuan apa yang menurut Anda paling dibutuhkan murid SMK (RPL/Bisnis Digital) untuk menghadapi masa depan, dan mengapa?',
        ],
      },
      cek: [
        Q(
          'Menurut naskah akademik, persoalan utama pendidikan dasar dan menengah Indonesia saat ini lebih banyak terletak pada …',
          [
            'Mutu pembelajaran, seperti literasi dan numerasi yang masih rendah',
            'Akses, karena sebagian besar anak belum bersekolah',
            'Jumlah mata pelajaran yang terlalu sedikit',
            'Kurangnya ujian nasional yang menentukan kelulusan',
          ],
          'Naskah menyebut akses relatif sudah berhasil ditingkatkan, tetapi kualitas (literasi, numerasi, berpikir kritis) masih rendah.',
        ),
        Q(
          'Fenomena "bersekolah tetapi tidak belajar" terutama berkaitan dengan …',
          [
            'Pembelajaran yang didominasi ceramah satu arah dan asesmen hafalan',
            'Murid yang terlalu sering mengikuti kegiatan ekstrakurikuler',
            'Sekolah yang menggunakan teknologi digital',
            'Jumlah guru yang terlalu banyak di sekolah',
          ],
          'Naskah mengaitkan kondisi ini dengan pembelajaran tradisional yang tidak menumbuhkan kreativitas dan berpikir kritis.',
        ),
        Q(
          'Menurut naskah, transformasi pendidikan yang efektif sebaiknya berjalan …',
          [
            'Bottom-up, dimulai dari transformasi pembelajaran di setiap ruang kelas',
            'Top-down, sepenuhnya diatur dari pusat hingga ke kelas',
            'Hanya melalui pergantian kurikulum',
            'Hanya melalui penambahan sarana dan prasarana',
          ],
          'Berdasar praktik di berbagai negara, transformasi efektif bersifat bottom-up dari ruang kelas.',
        ),
      ],
      sumber: `${SUMBER}, Ringkasan Eksekutif dan Bab I bagian A (Latar Belakang); Paparan Pembelajaran Mendalam (data PISA 2022)`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm2t1s2',
      alur: 'konsep',
      judul: 'Apa Itu Pembelajaran Mendalam?',
      menit: 20,
      tujuan: [
        'Menjelaskan definisi Pembelajaran Mendalam dalam konteks Indonesia.',
        'Membedakan pembelajaran mendalam dari pembelajaran dangkal.',
        'Menjelaskan tujuan dan ruang lingkup naskah akademik PM.',
      ],
      bacaan: [
        p(
          'Istilah "deep learning" dalam pustaka punya dua makna. Pertama, pembelajaran mesin dalam ilmu komputer (kecerdasan buatan dan jejaring saraf). Kedua, Pembelajaran Mendalam dalam bidang **pendidikan**, seperti yang diterapkan di Norwegia. Yang dibahas di sini adalah makna kedua. Guru RPL perlu waspada agar dua istilah ini tidak tertukar saat menjelaskan kepada murid atau rekan.',
        ),
        kotak(
          'kutipan',
          'Pembelajaran Mendalam adalah pendekatan yang **memuliakan** dengan menekankan pada penciptaan suasana belajar dan proses pembelajaran **berkesadaran, bermakna, dan menggembirakan** melalui **olah pikir, olah hati, olah rasa, dan olah raga** secara holistik dan terpadu.',
          'Definisi PM dalam konteks Indonesia',
        ),
        p(
          'Ada tiga hal penting dari kedudukan PM. Pertama, **PM bukan kurikulum, melainkan pendekatan pembelajaran**. Kedua, PM **bukan hal yang sama sekali baru**: sejak 1970-an Indonesia sudah mengenal CBSA, PAKEM, PAIKEM, CTL, hingga pembelajaran berdiferensiasi, tetapi semuanya masih menghadapi kendala konsep maupun pelaksanaan. Ketiga, PM ditetapkan sebagai **fondasi utama** peningkatan proses dan mutu pembelajaran.',
        ),
        tabel(
          ['Aspek', 'Pembelajaran dangkal', 'Pembelajaran mendalam'],
          [
            ['Cara belajar', 'Menghafal fakta yang tersurat', 'Memahami makna dan menghubungkan ide'],
            ['Motivasi', 'Dorongan luar: sekadar menyelesaikan tugas atau syarat minimum', 'Motivasi intrinsik untuk memahami dan terlibat kritis'],
            ['Hasil', 'Cepat lupa, sulit dipakai', 'Bertahan lama dan dapat diterapkan pada konteks baru'],
          ],
          'Perbandingan menurut landasan teoretis naskah',
        ),
        p(
          'Secara konsep, PM meliputi pemahaman dan keterkaitan antara **pengetahuan konseptual dan prosedural**, serta kemampuan menerapkan pengetahuan konseptual pada **konteks yang baru**. Dengan begitu, pembelajaran diharapkan aplikatif dan bermanfaat bagi kehidupan murid.',
        ),
        daftar(
          [
            'Memberikan landasan bagi kebijakan Kemendikdasmen terkait penerapan PM.',
            'Menyediakan acuan program dan kegiatan agar sumber daya dan infrastruktur penerapan PM tersedia dan cukup.',
            'Mendeskripsikan kerangka kerja strategis implementasi PM, termasuk kerangka waktu dan pembagian tugas unit utama kementerian.',
          ],
          'Tujuan penyusunan naskah akademik PM',
          true,
        ),
        p(
          'Ruang lingkup naskah mencakup konsep akademik PM dengan tiga prinsip (berkesadaran, bermakna, menggembirakan) serta faktor pendukung penerapannya dari PAUD sampai pendidikan menengah, terutama infrastruktur, sumber daya manusia, dan kebijakan.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): murid RPL yang hanya menghafal sintaks perulangan "for" belajar secara dangkal. Murid yang memahami kapan dan mengapa perulangan dipakai, lalu mampu memakainya untuk menghitung rekap nilai kelas atau stok barang toko daring, sedang belajar secara mendalam.',
          'Contoh di kelas SMK',
        ),
      ],
      poin: [
        'PM didefinisikan sebagai pendekatan yang memuliakan: berkesadaran, bermakna, menggembirakan, melalui olah pikir, hati, rasa, dan raga.',
        'PM adalah pendekatan pembelajaran, bukan kurikulum.',
        'PM bukan hal baru; ia melanjutkan CBSA, PAKEM, PAIKEM, CTL yang terkendala pelaksanaannya.',
        'Pembelajaran mendalam menekankan pemahaman makna dan penerapan pada konteks baru, bukan hafalan.',
        'Deep learning pendidikan berbeda dengan deep learning dalam ilmu komputer.',
      ],
      cek: [
        Q(
          'Pernyataan yang tepat tentang kedudukan Pembelajaran Mendalam di Indonesia adalah …',
          [
            'PM adalah pendekatan pembelajaran, bukan kurikulum',
            'PM adalah kurikulum baru pengganti Kurikulum Merdeka',
            'PM adalah mata pelajaran tambahan',
            'PM adalah metode khusus pembelajaran kecerdasan buatan',
          ],
          'Naskah menegaskan bahwa untuk konteks Indonesia PM bukan kurikulum melainkan pendekatan pembelajaran.',
        ),
        Q(
          'Ciri utama pembelajaran dangkal (surface learning) menurut naskah adalah …',
          [
            'Murid belajar karena dorongan luar dan fokus menghafal tanpa memahami konsep',
            'Murid aktif menghubungkan ide dan melihat konteks yang lebih luas',
            'Murid termotivasi dari dalam diri untuk memahami materi',
            'Murid menerapkan pengetahuan pada situasi baru',
          ],
          'Pembelajaran dangkal ditandai motivasi eksternal dan hafalan tanpa pemahaman mendalam.',
        ),
        Q(
          'Pendekatan berikut disebut naskah sebagai pendahulu PM di Indonesia, KECUALI …',
          ['Ujian akhir berbasis hafalan', 'CBSA', 'PAKEM', 'Contextual Teaching and Learning (CTL)'],
          'CBSA, PAKEM, PAIKEM, dan CTL disebut sebagai pendekatan terdahulu; ujian hafalan justru dikritik.',
        ),
      ],
      sumber: `${SUMBER}, Ringkasan Eksekutif, Bab I bagian B–C, Bab II bagian B.1–B.2, dan Bab V`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm2t1s3',
      alur: 'kolaborasi',
      judul: 'Landasan Filosofis dan Pedagogis',
      menit: 20,
      tujuan: [
        'Menguraikan pemikiran tokoh pendidikan yang menjadi landasan filosofis PM.',
        'Mengaitkan gagasan "memuliakan" dengan praktik di kelas.',
      ],
      pemantik: ['Apa artinya pembelajaran yang "memuliakan" murid, guru, dan ilmu?'],
      bacaan: [
        p(
          'Naskah memandang filosofi pendidikan sebagai penentu arah: pendidikan bukan sekadar transfer ilmu, tetapi juga sarana memerdekakan, membentuk karakter, dan memberdayakan manusia. **John Dewey** menegaskan bahwa pendidikan bukan hanya persiapan hidup, melainkan kehidupan itu sendiri.',
        ),
        tabel(
          ['Tokoh', 'Gagasan pokok yang dikaitkan dengan PM'],
          [
            ['Ki Hajar Dewantara', 'Pendidikan berorientasi kemandirian murid melalui sistem among (asah, asih, asuh), berakar pada budaya bangsa, dan suasana belajar menyenangkan seperti di Taman Siswa'],
            ['K.H. Ahmad Dahlan', 'Pendidikan sebagai alat perubahan sosial; membentuk manusia berintegritas yang berbuat untuk kebaikan bersama tanpa memperalat orang lain'],
            ['K.H. Hasyim Asy’ari', 'Tujuan pendidikan membentuk manusia beriman, bertakwa, dan sejahtera; semangat saling memuliakan terhadap guru, teman sejawat, dan sumber ilmu'],
            ['Ki Bagus Hadikusumo', 'Mengembangkan berpikir tingkat tinggi (analisis dan sintesis) serta integritas moral'],
            ['Romo Y.B. Mangunwijaya', 'Pendidikan sebagai jalan pembebasan; murid menjadi aktor perubahan yang menyelesaikan masalah nyata melalui refleksi dan kolaborasi'],
            ['Syaikh Az-Zarnuji', 'Kesungguhan belajar, adab memuliakan ilmu dan guru, memahami makna sebelum menghafal, mengulang dan mendiskusikan pelajaran'],
          ],
          'Pemikiran tokoh dalam landasan filosofis PM',
        ),
        p(
          'Dari pemikiran tersebut, naskah menarik benang merah ke tiga prinsip PM. **Berkesadaran**: murid hadir penuh, menyelaraskan pikiran, perasaan, dan tindakan, sejalan dengan sistem among. **Bermakna**: materi dikaitkan dengan budaya, kehidupan sosial, dan tantangan sehari-hari sehingga murid berpikir kritis dan mampu berkontribusi. **Menggembirakan**: belajar bebas dari tekanan berlebihan, dilandasi **keamanan psikologis** sehingga murid berani berekspresi dan berkreasi.',
        ),
        p(
          'PM juga mengintegrasikan empat olah secara holistik: **olah pikir** (intelektual), **olah hati** (etika), **olah rasa** (estetika), dan **olah raga** (kinestetik). Olah raga menekankan keseimbangan kesehatan fisik dan mental; tubuh yang sehat mendukung pikiran yang tajam dan hati yang tenang.',
        ),
        kotak(
          'penting',
          'Semangat **saling memuliakan** menjadi inti PM: guru dihormati sebagai pembimbing penuh kasih, teman sejawat dihargai dalam kolaborasi, dan sumber ilmu dirawat dengan rendah hati. Dalam interaksi belajar, guru dan murid saling memuliakan. Naskah mengaitkan prinsip ini dengan komponen **lingkungan pembelajaran** yang menekankan budaya belajar positif.',
          'Saling memuliakan',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): di lab komputer, guru yang memuliakan murid tidak mempermalukan murid yang kodenya error di depan kelas, tetapi mengajak kelas membaca pesan error bersama sebagai bahan belajar. Murid pun belajar menghargai karya teman saat sesi tinjauan kode.',
          'Contoh di kelas SMK',
        ),
      ],
      poin: [
        'Landasan filosofis PM bersumber dari Dewey, Ki Hajar Dewantara, K.H. Ahmad Dahlan, K.H. Hasyim Asy’ari, Ki Bagus Hadikusumo, Romo Mangunwijaya, dan Az-Zarnuji.',
        'Sistem among (asah, asih, asuh) mendasari pembelajaran berkesadaran.',
        'Menggembirakan berarti belajar tanpa tekanan berlebihan dan dengan keamanan psikologis.',
        'PM memadukan olah pikir, olah hati, olah rasa, dan olah raga secara holistik.',
        'Saling memuliakan guru, teman sejawat, dan sumber ilmu adalah inti budaya belajar PM.',
      ],
      tugas: {
        petunjuk:
          'Diskusikan tabel tokoh di atas bersama satu atau dua rekan guru (misalnya dalam rapat MGMP sekolah), lalu tuliskan hasil analisis Anda.',
        isian: [
          'Pilih satu tokoh dari tabel. Gagasan apa darinya yang paling relevan dengan kondisi kelas Anda saat ini, dan mengapa?',
          'Tuliskan satu kebiasaan di kelas atau sekolah Anda yang sudah mencerminkan "saling memuliakan", dan satu kebiasaan yang justru bertentangan.',
          'Bagaimana Anda dan rekan dapat menciptakan keamanan psikologis agar murid berani bertanya atau mencoba di kelas praktik?',
        ],
      },
      cek: [
        Q(
          'Sistem among Ki Hajar Dewantara yang dikaitkan dengan pembelajaran berkesadaran mencakup nilai …',
          ['Asah, asih, asuh', 'Disiplin, patuh, hafal', 'Cepat, tepat, hemat', 'Ujian, nilai, peringkat'],
          'Naskah menyebut sistem among berbasis nilai asah, asih, dan asuh.',
        ),
        Q(
          'Menurut naskah, suasana belajar menggembirakan memungkinkan murid berekspresi dan berkreasi karena dilandasi …',
          [
            'Keamanan psikologis yang membebaskan dari rasa takut',
            'Hadiah materi untuk setiap tugas',
            'Pengurangan seluruh tantangan belajar',
            'Persaingan peringkat antarmurid',
          ],
          'Prinsip menggembirakan dilandasi keamanan psikologis, bukan menghilangkan tantangan.',
        ),
        Q(
          'Gagasan Az-Zarnuji yang dikaitkan dengan PM adalah …',
          [
            'Memahami makna sebelum menghafal, serta mengulang dan mendiskusikan pelajaran',
            'Menghafal sebanyak mungkin tanpa perlu memahami',
            'Belajar sendiri tanpa interaksi dengan guru',
            'Mengutamakan hasil ujian di atas adab',
          ],
          'Naskah mengaitkan strategi sistematis Az-Zarnuji dengan inkuiri, kolaborasi, dan refleksi.',
        ),
      ],
      sumber: `${SUMBER}, Bab II bagian A (Landasan Filosofis dan Pedagogis)`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm2t1s4',
      alur: 'demonstrasi',
      judul: 'Landasan Teoretis: Dari Teori ke Kelas',
      menit: 25,
      tujuan: [
        'Menjelaskan perkembangan konsep PM dan teori-teori yang mendukungnya.',
        'Menerapkan Model 3P (Presage–Process–Product) untuk menganalisis pembelajaran di kelas sendiri.',
      ],
      bacaan: [
        daftar(
          [
            '**Fase 1 (1970-an):** penelitian membandingkan pembelajaran mendalam (memahami makna, menghubungkan ide, melihat konteks lebih luas) dengan pembelajaran dangkal (menghafal fakta). PM terbukti lebih efektif untuk pembelajaran jangka panjang dan pemecahan masalah.',
            '**Fase 2 (1990–2000-an):** dipengaruhi konstruktivisme Piaget dan Vygotsky; belajar adalah proses aktif membangun pengetahuan. Berkembang pembelajaran berbasis proyek, kolaboratif, dan berbasis masalah, terkait keterampilan abad ke-21.',
            '**Fase 3 (2010–kini):** integrasi teknologi seperti simulasi, pembelajaran berbasis permainan, dan berbasis data; mencakup isu keberlanjutan, literasi digital, dan pembelajaran sosial emosional.',
          ],
          'Tiga fase perkembangan PM dalam pendidikan',
        ),
        tabel(
          ['Tahap', 'Isi', 'Pertanyaan guru'],
          [
            ['Presage (faktor awal)', 'Karakteristik murid dan konteks pembelajaran sebelum belajar dimulai', 'Siapa murid saya dan apa kondisinya?'],
            ['Process (faktor proses)', 'Aktivitas dan pendekatan belajar: mendalam (motivasi intrinsik) atau dangkal (motivasi eksternal)', 'Apakah murid terlibat kritis atau sekadar menyelesaikan tugas?'],
            ['Product (faktor hasil)', 'Tingkat pemahaman, keterampilan, dan kemampuan menerapkan pengetahuan di berbagai konteks', 'Bisakah murid memakai ilmunya di situasi lain?'],
          ],
          'Model 3P (Biggs & Moore, 1993)',
        ),
        p(
          'Teori lain yang mendukung PM antara lain **pembelajaran berbasis pengalaman (Kolb, 1984)**: pengetahuan tercipta melalui transformasi pengalaman yang melibatkan refleksi, konseptualisasi, dan eksperimen. **Terry Heick (2020)** membagi pengetahuan menjadi pengetahuan dasar, pengetahuan meta, dan pengetahuan humanistik. **Habits of Mind (Costa & Kallick)** menekankan kebiasaan intelektual yang mendorong pemikiran kritis, kreatif, dan reflektif. **Fullan dkk. (2018)** menunjukkan PM meningkatkan capaian belajar dengan mengaitkan pembelajaran pada dunia nyata dan identitas diri melalui inkuiri. PM juga sejalan dengan pendidikan inklusif.',
        ),
        tabel(
          ['Prinsip', 'Akar teori', 'Inti'],
          [
            ['Berkesadaran', 'Ellen Langer (1997)', 'Terlibat penuh secara mental dan fisik, terbuka pada pengalaman baru, berpikir fleksibel'],
            ['Bermakna', 'David Ausubel (1963)', 'Informasi baru dikaitkan dengan pengetahuan atau pengalaman yang sudah dimiliki'],
            ['Menggembirakan', 'Dewey, Gardner, Fullan', 'Emosi positif: rasa ingin tahu, semangat, motivasi; tantangan untuk menjelajahi ide kompleks'],
          ],
          'Akar teori tiga prinsip PM',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen) untuk Bisnis Digital: Presage — guru mengetahui sebagian murid sudah berjualan daring kecil-kecilan. Process — murid menganalisis data penjualan mereka sendiri untuk menentukan produk unggulan, bukan menyalin definisi "analisis pasar". Product — murid mampu menjelaskan keputusan promosi berdasarkan data dan menerapkannya pada produk lain.',
          'Menerapkan Model 3P',
        ),
      ],
      poin: [
        'PM berkembang dalam tiga fase: riset deep vs surface (1970-an), konstruktivisme (1990–2000-an), integrasi teknologi dan isu global (2010–kini).',
        'Model 3P: Presage (faktor awal), Process (faktor proses), Product (faktor hasil).',
        'Kolb: pengetahuan tercipta melalui transformasi pengalaman.',
        'Berkesadaran berakar dari Langer, bermakna dari Ausubel, menggembirakan dari Dewey, Gardner, dan Fullan.',
      ],
      tugas: {
        petunjuk:
          'Pilih satu materi yang akan Anda ajarkan dalam dua minggu ke depan. Analisis rencana pembelajarannya dengan Model 3P.',
        isian: [
          'Presage: Apa karakteristik murid dan konteks kelas Anda yang perlu diperhatikan untuk materi tersebut?',
          'Process: Aktivitas apa yang akan membuat murid belajar secara mendalam (bukan sekadar menyelesaikan tugas)?',
          'Product: Bagaimana Anda akan mengetahui bahwa murid mampu menerapkan pengetahuannya pada konteks lain?',
        ],
      },
      cek: [
        Q(
          'Dalam Model 3P Biggs & Moore, identifikasi karakteristik murid dan konteks pembelajaran termasuk tahap …',
          ['Presage', 'Process', 'Product', 'Practice'],
          'Presage adalah faktor awal sebelum proses pembelajaran dimulai.',
        ),
        Q(
          'Prinsip bermakna dalam PM berakar dari gagasan David Ausubel, yaitu …',
          [
            'Informasi baru lebih efektif bila dikaitkan dengan pengetahuan yang sudah dimiliki murid',
            'Murid belajar paling baik dengan menghafal berulang-ulang',
            'Belajar harus selalu dilakukan sendiri tanpa teman',
            'Pengetahuan baru sebaiknya dipisahkan dari pengalaman sebelumnya',
          ],
          'Ausubel (1963) menekankan pengaitan informasi baru dengan pengetahuan awal.',
        ),
        Q(
          'Menurut Kolb (1984), pengetahuan tercipta melalui …',
          [
            'Transformasi pengalaman yang melibatkan refleksi, konseptualisasi, dan eksperimen',
            'Pengulangan definisi hingga hafal',
            'Mendengarkan ceramah tanpa interaksi',
            'Mengerjakan soal pilihan ganda sebanyak mungkin',
          ],
          'Teori pembelajaran berbasis pengalaman Kolb mendukung penerapan PM.',
        ),
      ],
      sumber: `${SUMBER}, Bab II bagian B (Landasan Teoretis) butir 1, 2, dan 4`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm2t1s5',
      alur: 'elaborasi',
      judul: 'Landasan Sosiologis dan Yuridis',
      menit: 20,
      tujuan: [
        'Menjelaskan alasan sosiologis penerapan PM bagi bangsa yang majemuk.',
        'Mengidentifikasi dasar hukum yang sejalan dengan PM.',
        'Menilai sejauh mana suasana belajar di kelas memenuhi amanat regulasi.',
      ],
      bacaan: [
        p(
          '**Landasan sosiologis.** Indonesia adalah bangsa majemuk yang perlu dibangun menjadi bangsa maju dan berjati diri. Amanat "mencerdaskan kehidupan bangsa" dalam alinea ke-4 Pembukaan UUD 1945 tidak hanya berarti cerdas sumber daya manusianya, tetapi seluruh aspek kehidupan bangsa: budaya, sistem, dan lingkungan.',
        ),
        daftar(
          [
            'Sarat perilaku warga yang membawa kebajikan dan kemajuan bagi diri, masyarakat, bangsa, dan kemanusiaan, sebagai amalan ajaran agama yang dipeluk, nilai Pancasila, dan penerapan ilmu pengetahuan, teknologi, dan seni.',
            'Jauh dari perilaku destruktif yang merugikan.',
            'Didukung kepedulian mempromosikan kebaikan, keberanian mencegah hal yang merugikan, dan kehendak menjaga persatuan.',
          ],
          'Ciri kehidupan bangsa yang cerdas menurut naskah',
          true,
        ),
        p(
          'Naskah menyebut PM sebagai **fondasi** seluruh proses pembelajaran yang menjiwai ekosistem pendidikan, dari kelas hingga sistem terbesar. Mutu pendidikan memberi **efek domino** pada pembangunan ideologi, politik, ekonomi, dan sosial budaya. PM juga dapat diterapkan dengan membangun pembelajaran **berbasis kultur masyarakat**, sejalan dengan pandangan Ki Hajar Dewantara bahwa pendidikan memajukan budi pekerti, pikiran, dan tubuh anak.',
        ),
        p(
          '**Landasan yuridis.** Pembukaan dan Pasal 31 UUD 1945 menegaskan pendidikan sebagai hak warga negara; PM menjadi instrumen pemenuhan hak atas pendidikan bermutu. Pasal 1 dan Pasal 3 UU Nomor 20 Tahun 2003 tentang Sisdiknas menekankan suasana belajar yang membuat murid aktif mengembangkan potensi dan tujuan pendidikan nasional. Karena itu, PM diterapkan untuk mewujudkan dimensi profil lulusan.',
        ),
        tabel(
          ['Suasana belajar', 'Makna (penjelasan Pasal 12 PP 57/2021)'],
          [
            ['Interaktif', 'Interaksi sistematis dan produktif antara guru–murid, murid–murid, dan murid–materi'],
            ['Inspiratif', 'Memberi keteladanan dan menjadi sumber inspirasi positif'],
            ['Menyenangkan', 'Belajar dialami sebagai pengalaman yang menimbulkan emosi positif'],
            ['Menantang', 'Mendorong murid terus meningkatkan kompetensi lewat tugas dengan tingkat kesulitan yang tepat'],
          ],
          'Suasana belajar menurut PP Nomor 57 Tahun 2021 yang sejalan dengan PM',
        ),
        p(
          'Pasal yang sama juga menyebut suasana yang memotivasi murid berpartisipasi aktif dan memberi ruang bagi prakarsa, kreativitas, serta kemandirian sesuai bakat dan minat. Guru berperan memberi **keteladanan, pendampingan, dan fasilitasi**. Naskah juga mengaitkan PM dengan UU Nomor 8 Tahun 2016 (hak pendidikan inklusif bagi penyandang disabilitas) dan UU Nomor 6 Tahun 2023 (Cipta Kerja) tentang pendidikan vokasi: kemitraan antara lembaga pendidikan, pelatihan, dan dunia usaha/dunia industri, serta pemanfaatan perangkat digital dalam **simulasi kerja**.',
        ),
        kotak(
          'penting',
          'Bagi SMK, landasan yuridis ini penting: kemitraan dengan dunia usaha/dunia industri dan simulasi kerja berbasis digital bukan tambahan, melainkan bagian dari kerangka PM.',
        ),
      ],
      poin: [
        'Secara sosiologis, PM adalah sarana mewujudkan amanat mencerdaskan kehidupan bangsa yang majemuk.',
        'Mutu pendidikan memberi efek domino pada berbagai sektor pembangunan.',
        'Dasar yuridis PM: UUD 1945 (Pembukaan, Pasal 31), UU 20/2003 Pasal 1 dan 3, PP 57/2021 Pasal 12.',
        'Suasana belajar ideal: interaktif, inspiratif, menyenangkan, menantang, memotivasi, dan memberi ruang prakarsa.',
        'Pendidikan vokasi terkait kemitraan dengan dunia usaha/industri dan simulasi kerja digital.',
      ],
      tugas: {
        petunjuk:
          'Gunakan tabel suasana belajar PP 57/2021 untuk menilai satu pertemuan yang baru saja Anda laksanakan.',
        isian: [
          'Dari empat suasana (interaktif, inspiratif, menyenangkan, menantang), mana yang sudah kuat dan mana yang masih lemah di kelas Anda? Beri buktinya.',
          'Apa satu perubahan kecil yang dapat membuat tugas di kelas Anda "menantang dengan tingkat kesulitan yang tepat"?',
          'Bagaimana kelas Anda dapat lebih mencerminkan kemitraan dengan dunia usaha/industri atau simulasi kerja digital?',
        ],
      },
      cek: [
        Q(
          'Peraturan yang dirujuk naskah tentang suasana belajar interaktif, inspiratif, menyenangkan, dan menantang adalah …',
          ['Pasal 12 PP Nomor 57 Tahun 2021', 'PP Nomor 74 Tahun 2008', 'UU Nomor 8 Tahun 2016', 'Permendikbudristek Nomor 12 Tahun 2024'],
          'Naskah merujuk Pasal 12 PP 57/2021 beserta penjelasannya.',
        ),
        Q(
          'Menurut penjelasan regulasi yang dikutip naskah, suasana belajar "menantang" berarti …',
          [
            'Murid didorong terus meningkatkan kompetensi melalui tugas dengan tingkat kesulitan yang tepat',
            'Murid diberi tugas sesulit mungkin agar terbiasa gagal',
            'Murid bersaing ketat untuk mendapat peringkat',
            'Murid dibebaskan dari semua tugas',
          ],
          'Kuncinya adalah tingkat kesulitan yang tepat.',
        ),
        Q(
          'Dari sisi sosiologis, naskah menyebut pembangunan pendidikan bermutu melalui PM memberi …',
          [
            'Efek domino bagi berbagai sektor pembangunan nasional',
            'Dampak yang hanya terbatas pada nilai rapor',
            'Pengaruh yang hanya dirasakan sekolah swasta',
            'Beban tambahan tanpa manfaat sosial',
          ],
          'Mutu SDM dari pendidikan memengaruhi sektor ideologi, politik, ekonomi, sosial budaya, dan lainnya.',
        ),
      ],
      sumber: `${SUMBER}, Bab II bagian C (Landasan Sosiologis) dan bagian D (Landasan Yuridis)`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm2t1s6',
      alur: 'koneksi',
      judul: 'Landasan Empiris: Belajar dari Sejarah dan Negara Lain',
      menit: 20,
      tujuan: [
        'Menghubungkan PM dengan perjalanan kurikulum dan pendekatan pembelajaran di Indonesia.',
        'Mengambil pelajaran dari penerapan PM di negara lain.',
      ],
      bacaan: [
        p(
          'Landasan empiris melihat pengalaman nyata kebijakan pendidikan. Sejak merdeka, Indonesia sudah sekitar **11 kali berganti kurikulum** (1947, 1952, 1964, 1968, 1975, 1984, 1994, 2004, 2006, 2013, dan Kurikulum Merdeka sejak 2022). Banyak gagasan PM sebenarnya sudah muncul sebagian dalam perjalanan itu.',
        ),
        tabel(
          ['Masa', 'Gagasan yang beririsan dengan PM'],
          [
            ['Kurikulum 1964', 'Pancawardhana: moral, intelegensi, emosional/artistik, keterampilan (kaprigelan), jasmani'],
            ['1984', 'CBSA: anak sebagai subjek, bukan objek'],
            ['Kurikulum 1994', 'Menekankan proses dan kebermaknaan, tetapi sarat materi'],
            ['Sejak 2002', 'PAKEM di SD/MI dan Kontekstual di SMP/MTs'],
            ['KTSP 2006', 'Tematik kelas rendah; kemandirian sekolah mengembangkan kurikulum'],
            ['Kurikulum 2013', 'Pendekatan ilmiah; tematik-terpadu dan terpadu'],
            ['Kurikulum Merdeka', 'Kompetensi dan karakter, fleksibel, berfokus muatan esensial; Profil Pelajar Pancasila enam dimensi'],
          ],
          'Jejak PM dalam sejarah kurikulum Indonesia',
        ),
        p(
          'Mengapa upaya itu belum utuh? Naskah mencatat, misalnya, PAKEM belum sepenuhnya terwujud karena tidak disertai dukungan legalitas, pelatihan yang komprehensif, dan dukungan meluas di lapangan. Pelajaran penting: pendekatan yang baik perlu **ekosistem** yang mendukung.',
        ),
        p(
          'Di mancanegara, **Norwegia** menerapkan kurikulum baru (mulai musim gugur 2020) dengan PM sebagai kerangka kerja utama. Konten kurikulum **dikurangi** agar tidak overload, setiap mata pelajaran fokus pada elemen inti, ada tiga topik antardisiplin (kesehatan dan kecakapan hidup, demokrasi dan kewarganegaraan, pembangunan berkelanjutan), serta prinsip **pemahaman mendalam pada sedikit topik** dibanding pemahaman dangkal pada banyak hal. Asesmennya mengutamakan penilaian formatif, asesmen diri, dan umpan balik sejawat.',
        ),
        daftar(
          [
            '**Finlandia:** berpusat pada murid, inklusif, holistik; proyek keberlanjutan dan pembelajaran berbasis masalah antardisiplin.',
            '**Inggris:** fleksibilitas lebih besar bagi guru memilih pendekatan belajar mengajar.',
            '**Jerman:** pembelajaran subject-related hingga transdisiplin; memadukan kelas dengan pelatihan kejuruan di lingkungan kerja nyata.',
            '**Australia:** isu kontemporer lokal hingga global sebagai prioritas lintas kurikulum.',
            '**Jepang dan Korea Selatan:** kecakapan lintas kurikulum, pendidikan moral, dan berpikir integratif lintas mata pelajaran.',
          ],
          'Prinsip PM di negara lain',
        ),
        kotak(
          'penting',
          'Naskah juga menyebut bahwa irisan PM sudah ada di **SMK**: pembelajaran berbasis praktik langsung (learning by doing) melalui **teaching factory**, serta kolaborasi erat dengan dunia industri (**link and match**). Hanya saja, penerapannya di Indonesia masih terbatas, belum utuh, dan belum sistematis.',
          'Koneksi dengan SMK',
        ),
        p(
          'Topik berikutnya (Kerangka Kerja PM) akan menunjukkan bagaimana Profil Pelajar Pancasila enam dimensi diubah menjadi **profil lulusan delapan dimensi**, dan bagaimana prinsip-prinsip tadi diterjemahkan menjadi pengalaman belajar.',
        ),
      ],
      poin: [
        'Indonesia telah sekitar 11 kali berganti kurikulum; irisan PM sudah ada sejak Pancawardhana, CBSA, PAKEM, hingga Kurikulum Merdeka.',
        'Pendekatan terdahulu terkendala dukungan legalitas, pelatihan, dan dukungan lapangan.',
        'Norwegia mengurangi konten kurikulum dan memilih pemahaman mendalam pada sedikit topik.',
        'Jerman memadukan kelas dengan pelatihan kejuruan di lingkungan kerja nyata.',
        'Teaching factory dan link and match di SMK adalah irisan PM yang perlu dibuat utuh dan sistematis.',
      ],
      tugas: {
        petunjuk: 'Hubungkan pengalaman Anda sebagai guru dengan landasan empiris di atas.',
        isian: [
          'Pendekatan apa (misalnya CBSA, PAKEM, Kurikulum 2013, Kurikulum Merdeka) yang pernah Anda alami? Apa yang membuatnya berhasil atau kurang berhasil di sekolah Anda?',
          'Prinsip Norwegia "mendalam pada sedikit topik" — materi apa di mata pelajaran Anda yang layak didalami dan mana yang cukup dikenalkan?',
        ],
      },
      cek: [
        Q(
          'Salah satu langkah Norwegia untuk memfasilitasi Pembelajaran Mendalam adalah …',
          [
            'Mengurangi konten kurikulum agar tidak overload',
            'Menambah jumlah mata pelajaran wajib',
            'Menghapus seluruh penilaian formatif',
            'Mengganti semua guru dengan teknologi',
          ],
          'Norwegia mengurangi konten agar murid dapat belajar mendalam pada elemen inti.',
        ),
        Q(
          'Menurut naskah, contoh irisan PM yang sudah berjalan di SMK adalah …',
          [
            'Teaching factory dan kolaborasi link and match dengan dunia industri',
            'Ujian tulis hafalan setiap minggu',
            'Pembelajaran yang hanya berlangsung di ruang kelas teori',
            'Pengurangan jam praktik di bengkel atau laboratorium',
          ],
          'Naskah menyebut learning by doing melalui teaching factory dan link and match sebagai irisan PM.',
        ),
      ],
      sumber: `${SUMBER}, Bab II bagian E (Landasan Empiris) dan Bab I bagian A`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm2t1s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Memulai Perubahan dari Kelas Saya',
      menit: 20,
      tujuan: [
        'Merangkum alasan penerapan PM dari kelima landasan.',
        'Menyusun rencana aksi sederhana untuk mengurangi praktik pembelajaran dangkal di kelas.',
      ],
      bacaan: [
        p(
          'Anda telah mempelajari mengapa PM diperlukan. Sebelum masuk ke kerangka kerjanya, mari rangkum seluruh alasan itu dalam satu tabel, lalu ubah menjadi langkah kecil yang nyata. Naskah menegaskan transformasi yang efektif dimulai dari **ruang kelas**, jadi aksi Anda sekecil apa pun berarti.',
        ),
        tabel(
          ['Landasan', 'Pesan utama untuk guru'],
          [
            ['Latar belakang', 'Mutu belajar (literasi, numerasi, berpikir tingkat tinggi) masih rendah; ceramah satu arah dan hafalan perlu dikurangi'],
            ['Filosofis-pedagogis', 'Belajar yang memuliakan; berkesadaran, bermakna, menggembirakan; olah pikir, hati, rasa, raga'],
            ['Teoretis', 'Utamakan pemahaman makna, motivasi intrinsik, dan penerapan pada konteks baru'],
            ['Sosiologis', 'Pendidikan membangun kehidupan bangsa yang cerdas dan berbasis kultur masyarakat'],
            ['Yuridis', 'Suasana belajar interaktif, inspiratif, menyenangkan, menantang; guru memberi keteladanan, pendampingan, fasilitasi'],
            ['Empiris', 'Pendekatan baik gagal bila tanpa dukungan; fokus mendalam pada sedikit topik'],
          ],
          'Rangkuman alasan PM',
        ),
        daftar(
          [
            '**Kenali** satu praktik dangkal yang paling sering terjadi (misalnya ceramah panjang, soal hafalan, tugas menyalin).',
            '**Pilih** satu perubahan kecil yang bisa langsung dicoba: pertanyaan pemantik di awal, tugas yang dikaitkan dengan kehidupan nyata, atau kesempatan murid menjelaskan dengan kata sendiri.',
            '**Tentukan** tanda keberhasilan yang bisa diamati, misalnya jumlah murid yang bertanya atau mampu menerapkan konsep pada contoh baru.',
            '**Refleksikan** hasilnya setelah dicoba dan diskusikan dengan rekan.',
          ],
          'Langkah menyusun aksi (diturunkan dari isi topik ini)',
          true,
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): Guru RPL mengganti 20 menit ceramah tentang basis data dengan tantangan: "Rancang tabel untuk mencatat peminjaman buku perpustakaan sekolah kita." Ukuran keberhasilan: minimal separuh kelompok mampu menjelaskan alasan pemilihan kolom kunci. Di akhir, murid menulis satu hal yang mereka pahami dan satu yang masih membingungkan.',
          'Contoh rencana aksi di kelas SMK',
        ),
        p(
          'Ingat juga pesan naskah tentang **pola pikir bertumbuh**: bukan hanya murid yang perlu memilikinya, guru pun demikian. Wajar bila percobaan pertama belum sempurna. Yang penting adalah mencoba, mengamati, dan memperbaiki.',
        ),
      ],
      poin: [
        'Kelima landasan bermuara pada satu pesan: belajar harus mendalam, bukan sekadar hafalan.',
        'Aksi PM dapat dimulai dari satu perubahan kecil yang terukur.',
        'Tanda keberhasilan sebaiknya dapat diamati, misalnya murid mampu menerapkan konsep pada contoh baru.',
        'Refleksi dan diskusi dengan rekan membantu perbaikan berkelanjutan.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana aksi singkat untuk satu kelas yang Anda ampu. Laksanakan dalam dua minggu ke depan, lalu lengkapi bagian refleksi.',
        isian: [
          'Apa: praktik dangkal yang ingin Anda kurangi dan perubahan kecil apa yang akan Anda coba?',
          'Kapan dan di kelas mana: tuliskan jadwal, kelas, dan materi tempat Anda akan mencobanya.',
          'Bagaimana mengukur keberhasilan: tanda apa yang akan Anda amati pada murid?',
          'Refleksi (isi setelah dilaksanakan): apa yang berjalan baik, apa yang perlu diperbaiki, dan apa langkah Anda berikutnya?',
        ],
      },
      cek: [
        Q(
          'Tanda keberhasilan yang paling sesuai dengan semangat PM untuk sebuah aksi di kelas adalah …',
          [
            'Murid mampu menerapkan konsep pada contoh atau situasi baru',
            'Murid mampu menyalin catatan dari papan tulis dengan rapi',
            'Kelas selalu sunyi selama pelajaran berlangsung',
            'Semua murid menghafal definisi kata per kata',
          ],
          'PM menekankan penerapan pengetahuan pada konteks baru.',
        ),
        Q(
          'Menurut naskah, pola pikir bertumbuh (growth mindset) ditandai dengan …',
          [
            'Mampu menerima kritik dan meyakini diri punya potensi untuk berkembang',
            'Menghindari tantangan agar tidak gagal',
            'Merasa kemampuan sudah tetap sejak lahir',
            'Hanya mau belajar bila ada hadiah',
          ],
          'Naskah menyebut growth mindset membuat murid cekatan memanfaatkan peluang, menerima kritik, dan yakin dapat berkembang.',
        ),
      ],
      sumber: `${SUMBER}, Ringkasan Eksekutif, Bab I bagian A, dan Bab II (rangkuman landasan)`,
    },
  ],

  // ───────────────────────── Tes akhir topik ─────────────────────────
  tes: [
    Q(
      'Seorang kepala sekolah mengatakan, "Kita harus mengganti kurikulum dengan Pembelajaran Mendalam." Tanggapan yang paling tepat berdasarkan naskah adalah …',
      [
        'PM bukan kurikulum, melainkan pendekatan pembelajaran yang diterapkan dalam kurikulum yang berlaku',
        'Benar, PM adalah kurikulum baru yang menggantikan Kurikulum Merdeka',
        'Benar, PM adalah daftar mata pelajaran baru',
        'PM hanya berlaku untuk jurusan teknologi informasi',
      ],
      'Naskah menegaskan PM bukan kurikulum melainkan pendekatan pembelajaran.',
    ),
    Q(
      'Definisi PM dalam konteks Indonesia menekankan suasana belajar dan proses pembelajaran yang …',
      [
        'Berkesadaran, bermakna, dan menggembirakan',
        'Cepat, padat, dan berorientasi ujian',
        'Terstruktur, seragam, dan berpusat pada guru',
        'Kompetitif, individual, dan berbasis peringkat',
      ],
      'Tiga prinsip PM adalah berkesadaran, bermakna, dan menggembirakan.',
    ),
    Q(
      'Guru A meminta murid menghafal definisi, sedangkan guru B meminta murid memakai konsep untuk menyelesaikan masalah baru. Menurut landasan teoretis, praktik guru B lebih sesuai PM karena …',
      [
        'PM menekankan penerapan pengetahuan konseptual pada konteks yang baru',
        'PM melarang murid mengingat definisi sama sekali',
        'PM hanya menilai kecepatan menyelesaikan soal',
        'PM tidak memerlukan pemahaman konsep',
      ],
      'PM meliputi keterkaitan pengetahuan konseptual-prosedural dan penerapannya pada konteks baru.',
    ),
    Q(
      'Model 3P (Biggs & Moore) membantu guru melihat pembelajaran sebagai rangkaian …',
      [
        'Faktor awal, faktor proses, dan faktor hasil',
        'Perencanaan, pengawasan, dan pelaporan',
        'Pretest, praktik, dan postest',
        'Pengetahuan, pemahaman, dan penilaian',
      ],
      'Presage–Process–Product berarti faktor awal, proses, dan hasil.',
    ),
    Q(
      'Murid yang belajar hanya untuk memenuhi syarat minimum dan fokus menghafal menunjukkan ciri …',
      [
        'Pembelajaran dangkal yang didorong motivasi eksternal',
        'Pembelajaran mendalam yang didorong motivasi intrinsik',
        'Pembelajaran berkesadaran',
        'Pembelajaran berbasis pengalaman',
      ],
      'Naskah menjelaskan pembelajaran dangkal ditandai motivasi eksternal dan hafalan.',
    ),
    Q(
      'Gagasan "saling memuliakan" dalam landasan filosofis PM paling tepat diwujudkan dengan …',
      [
        'Guru dan murid saling menghargai, kolaboratif dengan teman, dan rendah hati terhadap ilmu',
        'Murid hanya wajib patuh tanpa boleh berpendapat',
        'Guru menghindari memberi umpan balik agar murid tidak tersinggung',
        'Murid yang nilainya tinggi diberi perlakuan istimewa',
      ],
      'Naskah menekankan penghormatan terhadap guru, teman sejawat, dan sumber ilmu, serta interaksi saling memuliakan.',
    ),
    Q(
      'Seorang guru SMK merancang praktik yang tingkat kesulitannya disesuaikan agar murid terus meningkat kemampuannya. Hal ini sejalan dengan suasana belajar … dalam PP 57/2021.',
      ['Menantang', 'Inspiratif', 'Interaktif', 'Menyenangkan'],
      'Suasana menantang mendorong peningkatan kompetensi melalui tugas dengan tingkat kesulitan yang tepat.',
    ),
    Q(
      'Pelajaran dari landasan empiris tentang PAKEM yang belum sepenuhnya terwujud adalah …',
      [
        'Pendekatan yang baik memerlukan dukungan legalitas, pelatihan komprehensif, dan dukungan lapangan',
        'Pendekatan aktif memang tidak cocok untuk Indonesia',
        'Pembelajaran sebaiknya kembali ke ceramah satu arah',
        'Pelatihan guru tidak berpengaruh pada keberhasilan pendekatan',
      ],
      'Naskah menyebut PAKEM terkendala karena kurang dukungan legalitas, pelatihan, dan dukungan meluas.',
    ),
    Q(
      'Bagi SMK, landasan yuridis yang dikaitkan naskah dengan kemitraan dunia usaha/industri dan simulasi kerja digital adalah …',
      [
        'UU Nomor 6 Tahun 2023 tentang Cipta Kerja yang berkaitan dengan pendidikan vokasi',
        'UU Nomor 8 Tahun 2016 tentang Penyandang Disabilitas',
        'PP Nomor 74 Tahun 2008 tentang Guru',
        'Alinea ke-4 Pembukaan UUD 1945 saja',
      ],
      'Naskah mengaitkan UU 6/2023 dengan pendidikan vokasi dan kemitraan pembelajaran.',
    ),
    Q(
      'Momentum Bonus Demografi 2035 dalam naskah dipandang sebagai …',
      [
        'Tantangan sekaligus peluang yang menuntut lulusan kompeten, kreatif, dan adaptif',
        'Ancaman yang tidak terkait dengan pendidikan',
        'Alasan untuk menambah jumlah hafalan di sekolah',
        'Peristiwa yang hanya berdampak pada sektor kesehatan',
      ],
      'Naskah menyebut Bonus Demografi 2035 dan Indonesia Emas 2045 sebagai tantangan sekaligus peluang bagi pendidikan.',
    ),
  ],
};
