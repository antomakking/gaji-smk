import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SB = 'Buku Ajar Filosofi Pendidikan dan Pendidikan Nilai (PPG 2025), Topik 2';

export const TOPIK: Topik = {
  id: 'm1t2',
  judul: 'Makna, Urgensi dan Strategi Internalisasi Pendidikan Nilai dalam Kerangka Pendidikan Nasional',
  ringkas:
    'Memahami kondisi moral bangsa, makna dan urgensi pendidikan nilai, nilai-nilai dasar yang perlu dijunjung bersama, strategi internalisasi dan pengembangan nilai dalam pembelajaran, Gerakan 7 Kebiasaan Anak Indonesia Hebat, hingga peran dan komitmen guru dalam pendidikan nilai.',
  tujuan: [
    'Memahami pendidikan nilai sebagai pondasi karakter bangsa.',
    'Memahami urgensi pendidikan nilai dalam menghadapi fenomena sosial dan tantangan global.',
    'Menerapkan strategi internalisasi dan pengembangan nilai dalam proses pembelajaran.',
  ],
  sesi: [
    // ───────────────────────── S1 MULAI DARI DIRI
    {
      id: 'm1t2s1',
      alur: 'mulai',
      judul: 'Memahami Kondisi Bangsa Indonesia',
      menit: 15,
      tujuan: [
        'Menganalisis isu moral di sekitar kita dengan kerangka berpikir 3Ys.',
        'Mengevaluasi peran diri dalam menanamkan nilai kepada peserta didik.',
      ],
      pemantik: ['Mengapa krisis moral di kalangan pelajar penting bagi saya, bagi orang di sekitar saya, dan bagi Indonesia?'],
      bacaan: [
        p('Sebelum menyelami pendidikan nilai sebagai pondasi karakter bangsa, buku ajar mengajak guru menengok kondisi bangsa saat ini. Bahan yang dianalisis adalah artikel berita dan opini tentang **krisis moral anak di era digital**, **degradasi moral pendidik dan peserta didik**, serta seruan bahwa Indonesia **darurat pendidikan moral dan karakter**.'),
        p('Gambaran umumnya sejalan dengan bahan bacaan buku ajar: Indonesia menghadapi tantangan kompleks di era globalisasi. Pertukaran budaya yang masif dan disrupsi teknologi digital berpotensi menggeser nilai. Media sosial memudahkan akses informasi, tetapi juga membawa risiko konten negatif dan individualisme. Fenomena **kenakalan remaja** dan **perundungan (bullying)** di sekolah menjadi indikasi menurunnya kualitas moral.'),
        p('Untuk menganalisis isu tersebut, buku ajar memakai kerangka **3Ys** (*three whys*, tiga “mengapa”) dari *Visible Thinking Routines*. Kerangka ini membantu kita melihat satu isu dari lingkaran terdekat sampai lingkaran terluas:'),
        tabel(
          ['Pertanyaan', 'Fokusnya'],
          [
            ['Mengapa isu ini penting bagi saya?', 'Kaitan isu dengan diri, keluarga, dan tugas saya sebagai guru.'],
            ['Mengapa isu ini penting bagi orang di sekitar saya?', 'Dampaknya bagi peserta didik, rekan guru, orang tua, dan masyarakat sekitar sekolah.'],
            ['Mengapa isu ini penting bagi Indonesia?', 'Dampaknya bagi masa depan bangsa.'],
          ],
          'Kerangka berpikir 3Ys',
        ),
        p('Jawaban setiap guru akan mencerminkan cara ia memahami kondisi moral bangsa dan kaitannya dengan **peran guru** dalam membangun kesadaran akan nilai serta membentuk karakter peserta didik. Buku ajar menekankan bahwa semua itu **dimulai dari guru sendiri**, sebagai salah satu *role model* (teladan) bagi peserta didik. Dengan memahami kondisi bangsa, kita bisa lebih sadar dan terarah dalam berkontribusi bagi masa depan Indonesia.'),
        kotak(
          'contoh',
          'Seorang guru RPL memakai 3Ys untuk isu plagiarisme kode dan perundungan di grup obrolan kelas. Bagi saya: saya ingin lulusan yang jujur. Bagi sekitar: tim kerja di industri bergantung pada kepercayaan. Bagi Indonesia: talenta digital tanpa integritas akan merugikan banyak orang.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Globalisasi, disrupsi digital, dan media sosial berpotensi menggeser nilai.',
        'Kenakalan remaja dan perundungan menjadi indikasi menurunnya kualitas moral.',
        '3Ys menganalisis isu dari sudut diri sendiri, orang di sekitar, dan bangsa.',
        'Penanaman nilai dimulai dari guru sendiri sebagai teladan peserta didik.',
      ],
      tugas: {
        petunjuk: 'Pilih satu isu moral yang Anda temui (di berita atau di sekolah). Analisis dengan 3Ys, lalu evaluasi diri Anda.',
        isian: [
          'Isu yang saya pilih, dan mengapa isu ini penting bagi saya?',
          'Mengapa isu ini penting bagi orang di sekitar saya (peserta didik, rekan guru, orang tua)?',
          'Mengapa isu ini penting bagi Indonesia?',
          'Evaluasi diri: sudahkah peran saya dalam menanamkan nilai berjalan sesuai harapan? Apa yang saya harapkan dari topik ini?',
        ],
      },
      cek: [
        Q(
          'Kerangka 3Ys dalam sesi ini digunakan untuk …',
          [
            'Menganalisis mengapa sebuah isu penting bagi diri sendiri, orang di sekitar, dan Indonesia',
            'Menilai tiga kelemahan peserta didik',
            'Menyusun tiga tujuan pembelajaran',
            'Mengelompokkan tiga pusat pendidikan',
          ],
        ),
        Q(
          'Menurut buku ajar, dari mana upaya membangun kesadaran nilai pada peserta didik harus dimulai?',
          ['Dari guru sendiri sebagai teladan', 'Dari perubahan kurikulum nasional', 'Dari pemberian sanksi yang tegas', 'Dari pembatasan media sosial siswa'],
        ),
      ],
      sumber: `${SB} Materi 1; gambaran krisis nilai dari bahan bacaan Materi 2`,
    },
    // ───────────────────────── S2 EKSPLORASI KONSEP
    {
      id: 'm1t2s2',
      alur: 'konsep',
      judul: 'Urgensi Pendidikan Nilai',
      menit: 25,
      tujuan: [
        'Menjelaskan makna pendidikan nilai serta kaitannya dengan nilai, moral, etika, dan karakter.',
        'Menjelaskan urgensi pendidikan nilai dalam menghadapi fenomena sosial dan tantangan global.',
      ],
      pemantik: [
        'Mengapa pendidikan nilai menjadi aspek penting dalam sistem pendidikan saat ini?',
        'Apa dampak teknologi dan media sosial terhadap pembentukan nilai peserta didik?',
      ],
      bacaan: [
        p('**Pendidikan nilai** adalah usaha sadar dan terencana untuk menanamkan, mengembangkan, dan menginternalisasikan nilai-nilai tertentu pada peserta didik, guna membentuk etika, moral, budi pekerti, dan karakter. Tujuannya membentuk manusia Indonesia seutuhnya (“insan kamil”) yang matang secara intelektual, emosional, spiritual, dan sosial. Pendidikan nilai menjadi **payung** yang mencakup penanaman nilai (termasuk moral dan etika) untuk membentuk karakter.'),
        tabel(
          ['Konsep', 'Pengertian singkat'],
          [
            ['Nilai', 'Keyakinan dasar tentang apa yang baik, benar, atau diinginkan; menjadi rujukan pilihan dan tindakan.'],
            ['Moral', 'Penilaian baik atau buruknya perbuatan berdasarkan kaidah nilai yang berlaku.'],
            ['Etika', 'Kajian filosofis yang sistematis tentang nilai dan prinsip moral.'],
            ['Karakter', 'Perwujudan nilai dalam perilaku yang konsisten; kepribadian yang dinilai secara moral.'],
          ],
          'Empat konsep kunci',
        ),
        p('Pendekatannya beragam, antara lain penanaman nilai langsung (*inculcation*), pengembangan penalaran moral (Kohlberg), analisis nilai, dan klarifikasi nilai.'),
        p('Secara filosofis, buku ajar merujuk **Philip H. Phenix** yang memandang manusia sebagai **makhluk pencari makna**. Phenix menyebut enam ranah makna (*Realms of Meaning*): **simbolik** (bahasa, matematika), **empirik** (sains), **estetik** (seni, sastra), **sinnoetik** (pemahaman diri, empati, relasi), **etik** (kewajiban, benar dan salah), dan **sinoptik** (pemahaman menyeluruh seperti sejarah, agama, filsafat). Kerangka ini memberi legitimasi pada ranah etik sebagai inti pendidikan, menekankan aspek afektif dan relasional, serta mendorong pendidikan holistik yang tidak didominasi aspek kognitif.'),
        p('Di Indonesia, **UU Sisdiknas No. 20 Tahun 2003** menjadikan pendidikan karakter dan nilai sebagai kewajiban, dan **Pancasila** menjadi sumber nilai utamanya. Pendidikan nilai dibutuhkan untuk menjawab tantangan zaman:'),
        tabel(
          ['Tantangan', 'Peran pendidikan nilai'],
          [
            ['Globalisasi dan perubahan budaya', 'Kemampuan kritis menyaring pengaruh asing; identitas nasional berbasis Pancasila.'],
            ['Disrupsi teknologi', 'Literasi digital kritis, etika digital, integritas dan empati di dunia daring.'],
            ['Konflik sosial', 'Toleransi, Bhinneka Tunggal Ika, empati, dan penyelesaian konflik secara damai.'],
            ['Krisis lingkungan', 'Kesadaran dan perilaku peduli lingkungan.'],
            ['Perundungan dan kenakalan remaja', 'Empati, respek, tanggung jawab, disiplin, dan lingkungan sekolah yang positif.'],
          ],
          'Pendidikan nilai menjawab tantangan zaman',
        ),
        kotak('penting', 'Tantangan terbesar bukan merumuskan nilai, melainkan **internalisasi yang mendalam**. Hal ini membutuhkan kapasitas guru, budaya sekolah yang mendukung, dan **sinergi sekolah–keluarga–masyarakat**.'),
      ],
      poin: [
        'Pendidikan nilai adalah usaha sadar dan terencana menanamkan, mengembangkan, dan menginternalisasikan nilai.',
        'Nilai adalah keyakinan dasar; moral adalah penilaian perbuatan; etika adalah kajiannya; karakter adalah perwujudannya dalam perilaku.',
        'Phenix: manusia pencari makna; ranah etik dan sinnoetik penting bagi karakter.',
        'Pendidikan nilai menjawab tantangan globalisasi, teknologi, konflik sosial, lingkungan, dan perundungan.',
        'Kunci keberhasilan: internalisasi mendalam dan sinergi sekolah, keluarga, masyarakat.',
      ],
      tugas: {
        petunjuk: 'Buku ajar meminta peta konsep tentang urgensi pendidikan nilai. Tuliskan isi pokok peta konsep Anda dalam kotak berikut.',
        isian: [
          'Makna pendidikan nilai dan hubungannya dengan karakter, moral, dan etika dalam kehidupan sehari-hari.',
          'Fenomena sosial dan tantangan global apa yang paling memengaruhi nilai peserta didik Anda?',
          'Nilai-nilai utama apa yang menurut Anda paling perlu ditanamkan saat ini, dan bagaimana pendidikan nilai membantu peserta didik lebih toleran terhadap keberagaman?',
        ],
      },
      cek: [
        Q(
          'Perwujudan nilai dalam perilaku yang konsisten disebut …',
          ['Karakter', 'Etika', 'Moral', 'Norma'],
          'Karakter adalah perwujudan nilai dalam perilaku konsisten.',
        ),
        Q(
          'Ranah makna Phenix yang berkaitan dengan pemahaman diri, empati, dan relasi personal adalah …',
          ['Sinnoetik', 'Sinoptik', 'Empirik', 'Simbolik'],
          'Sinnoetik mencakup pengetahuan personal, relasional, dan eksistensial.',
        ),
        Q(
          'Peran pendidikan nilai dalam menghadapi disrupsi teknologi adalah …',
          [
            'Mengembangkan literasi digital kritis, etika digital, serta integritas dan empati daring',
            'Melarang peserta didik menggunakan teknologi',
            'Menggantikan pelajaran teknologi dengan pelajaran moral',
            'Membiarkan peserta didik belajar etika sendiri dari internet',
          ],
        ),
      ],
      sumber: `${SB} Materi 2`,
    },
    // ───────────────────────── S3 RUANG KOLABORASI
    {
      id: 'm1t2s3',
      alur: 'kolaborasi',
      judul: 'Nilai-nilai Dasar dalam Pendidikan',
      menit: 20,
      tujuan: [
        'Menjelaskan nilai-nilai dasar nasional dan universal yang relevan bagi pendidikan.',
        'Mendiskusikan pentingnya kesamaan nilai di antara warga sekolah.',
      ],
      pemantik: [
        'Nilai-nilai apa yang harus ditanamkan sekolah kepada peserta didiknya?',
        'Mengapa penting bagi semua warga sekolah untuk memiliki nilai yang dijunjung bersama?',
      ],
      bacaan: [
        p('**Nilai** adalah kriteria yang menjadi landasan seseorang menilai sesuatu, baik ide, benda, orang, situasi, maupun perilaku, sebagai baik, bermartabat, bermanfaat, salah, atau tidak berguna. Tanpa kesamaan nilai, masyarakat sulit menetapkan perilaku mana yang dapat diterima. Sepanjang sejarah, nilai-nilai inilah yang **mempersatukan bangsa** dan diwariskan antargenerasi. Sekolah memegang peran penting di sini, karena pendidikan adalah media **alih nilai** (*transfer of values*).'),
        p('Masalahnya, nilai ikut bergeser. Media sosial dan pergaulan yang makin luas memengaruhi nilai individu, dan globalisasi membuat keragaman nilai mudah ditemukan di sekolah. Buku ajar mencontohkan nilai **kebersamaan dan gotong royong** yang mulai tergantikan individualisme, serta **kerendahan hati** yang menurun karena budaya pamer (*flexing*) di media sosial.'),
        p('Lalu nilai siapa yang ditanamkan: nilai sekolah, nilai guru, atau nilai keluarga peserta didik? Dalam konteks Indonesia, yang dijunjung tinggi adalah **nilai luhur Pancasila**: peri ke-Tuhan-an, peri kemanusiaan, peri kebangsaan, peri kerakyatan, dan peri keadilan sosial. Untuk konteks global, buku ajar memperkenalkan dua sistem nilai universal:'),
        tabel(
          ['Sistem nilai', 'Isinya'],
          [
            ['10 nilai dasar individu (Shalom H. Schwartz)', 'Self-direction (kemandirian), stimulation (tantangan positif), hedonism (kesenangan), achievement (pencapaian), power (kendali), security (keamanan), conformity (pengendalian diri agar tidak merugikan orang lain), tradition (penghargaan pada tradisi), benevolence (menjaga kesejahteraan komunitas), universalism (menghargai masyarakat global dan alam).'],
            ['12 Living Values (Brahma Kumaris, didukung UNESCO)', 'Perdamaian, saling menghormati, kerja sama, kebebasan, kebahagiaan, kejujuran, kerendahan hati, cinta kasih, tanggung jawab, kesederhanaan, toleransi, persatuan.'],
          ],
          'Dua sistem nilai universal',
        ),
        p('Nilai universal seperti kebersamaan dan kesetaraan penting diajarkan karena **tidak bertentangan dengan Pancasila**. Namun menurut penelitian **Gökçe**, yang lebih penting adalah **keselarasan nilai antara sekolah dan guru**. Benturan nilai antara sekolah dan guru dapat berdampak pada peserta didik. Karena itu kerja sama sekolah dan guru sama pentingnya dengan kerja sama guru dan orang tua, dan **konsistensi nilai** yang ditunjukkan guru menjadi kunci keberhasilan alih nilai.'),
        kotak('penting', 'Kesepahaman nilai antara sekolah, guru, dan orang tua adalah kunci membentuk nilai yang dijunjung dari generasi ke generasi. Temuan ini juga menjadi dasar memastikan keselarasan nilai saat rekrutmen guru dan pengangkatan kepala sekolah.'),
      ],
      poin: [
        'Nilai adalah kriteria untuk menilai baik-buruknya sesuatu dan mempersatukan bangsa.',
        'Pendidikan adalah media alih nilai (transfer of values).',
        'Nilai bergeser: gotong royong tergeser individualisme, kerendahan hati tergeser budaya pamer.',
        'Di Indonesia, nilai luhur Pancasila menjadi acuan; nilai universal (Schwartz, Living Values) tidak bertentangan dengannya.',
        'Keselarasan nilai sekolah, guru, dan orang tua adalah kunci keberhasilan pendidikan nilai.',
      ],
      tugas: {
        petunjuk: 'Diskusikan dengan rekan guru: apa yang terjadi bila tidak ada kesamaan nilai di antara warga sekolah? Tuliskan hasilnya.',
        isian: [
          'Apakah ada perbedaan pandangan antara orang tua, peserta didik, dan guru tentang pendidikan nilai di sekolah Anda? Beri contoh.',
          'Apa yang mungkin terjadi bila nilai yang dijunjung sekolah berbeda dengan nilai yang diajarkan orang tua di rumah?',
          'Apa yang dapat dilakukan untuk menjembatani perbedaan nilai tersebut?',
        ],
      },
      cek: [
        Q(
          'Menurut penelitian Gökçe yang dikutip buku ajar, salah satu kunci keberhasilan pendidikan nilai adalah …',
          [
            'Keselarasan nilai antara lembaga sekolah dan guru',
            'Banyaknya nilai universal yang dihafalkan siswa',
            'Pemisahan nilai sekolah dari nilai keluarga',
            'Penggunaan sistem nilai Schwartz menggantikan Pancasila',
          ],
        ),
        Q(
          'Contoh pergeseran nilai yang disebut buku ajar adalah …',
          [
            'Kerendahan hati yang menurun karena budaya pamer di media sosial',
            'Meningkatnya semangat gotong royong di perkotaan',
            'Bertambahnya waktu belajar siswa di rumah',
            'Meningkatnya kepatuhan siswa pada aturan sekolah',
          ],
        ),
      ],
      sumber: `${SB} Materi 3`,
    },
    // ───────────────────────── S4 DEMONSTRASI KONTEKSTUAL
    {
      id: 'm1t2s4',
      alur: 'demonstrasi',
      judul: 'Strategi Internalisasi dan Pengembangan Nilai dalam Pembelajaran',
      menit: 25,
      tujuan: [
        'Menjelaskan tahapan dan strategi internalisasi nilai serta strategi pengembangan nilai.',
        'Merancang penerapan strategi tersebut dalam pembelajaran sendiri.',
      ],
      pemantik: ['Bagaimana nilai bisa berpindah dari “diketahui” menjadi “dihayati dan diamalkan” peserta didik?'],
      bacaan: [
        p('Menurut Hakam dan Nurdin, **internalisasi nilai** adalah upaya sistematis menjadikan nilai dari luar (universal, absolut, maupun lokal) **menyatu dalam diri** individu. Adapun **pengembangan nilai** menekankan pengasahan **potensi nilai yang sudah ada** dalam diri peserta didik. Internalisasi tidak terjadi instan, tetapi melalui tiga tahap:'),
        tabel(
          ['Tahap', 'Yang terjadi'],
          [
            ['1. Transformasi nilai', 'Guru menyampaikan informasi nilai secara verbal. Nilai baru menjadi pengetahuan, masih pasif dan mudah hilang bila tidak diperkuat.'],
            ['2. Transaksi nilai', 'Komunikasi dua arah: diskusi dan interaksi agar peserta didik mengaitkan nilai baru dengan nilai yang sudah ada. Guru menjadi teladan (modeling).'],
            ['3. Trans-internalisasi', 'Tahap paling menyeluruh: menyentuh aspek afektif dan psikomotorik melalui pembiasaan, pengkondisian lingkungan, dan keteladanan yang konsisten hingga nilai menjadi kepribadian.'],
          ],
          'Tiga tahap internalisasi nilai',
        ),
        daftar(
          [
            '**Pendekatan kognitif:** mengembangkan pemikiran moral dan keputusan rasional berbasis nilai, misalnya lewat *story telling*, diskusi, atau telaah kasus.',
            '**Pembiasaan:** tindakan positif diulang hingga menjadi kebiasaan, misalnya rutinitas dan refleksi rutin. KHD menyatakan pendidikan karakter pada hakikatnya adalah pembudayaan atau pembiasaan.',
            '**Pengkondisian lingkungan belajar:** stimulus berulang dan afirmasi terhadap perilaku positif. Pemberian konsekuensi atas perilaku negatif **tidak direkomendasikan**, karena anak bisa menangkap nilai yang berbeda.',
            '**Keteladanan yang konsisten:** sangat efektif karena anak meniru panutannya, asalkan konsisten dan didukung lingkungan yang kondusif.',
          ],
          'Strategi internalisasi nilai',
        ),
        p('Sejalan dengan konstruktivisme yang memandang peserta didik sebagai subjek aktif, **strategi pengembangan nilai** antara lain: **dilema moral** (memilih dan mempertanggungjawabkan pilihan), **diskusi terbuka dan reflektif**, **klarifikasi nilai** (mengenali, memilih, dan menghidupi nilai secara sadar), serta **simulasi dan bermain peran**.'),
        kotak('penting', 'Idealnya kedua jalur dipadukan. Nilai universal dan absolut diinternalisasi lewat teladan dan pembiasaan; nilai yang kontekstual dan personal dikembangkan lewat berpikir kritis dan pengalaman pribadi. Guru berperan sebagai **fasilitator sekaligus teladan**.'),
        kotak(
          'contoh',
          'Nilai kejujuran di kelas Bisnis Digital. Transformasi: guru menjelaskan bahaya ulasan palsu. Transaksi: siswa berdiskusi mengapa ulasan palsu menggoda dan guru mencontohkan promosi yang jujur. Dilema moral: “Klien meminta kalian menulis testimoni fiktif, apa keputusan tim?” Pembiasaan: setiap proyek wajib mencantumkan sumber foto dan data penjualan yang benar.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Internalisasi menyatukan nilai dari luar ke dalam diri; pengembangan mengasah potensi nilai dari dalam.',
        'Tiga tahap internalisasi: transformasi, transaksi, trans-internalisasi.',
        'Strategi internalisasi: pendekatan kognitif, pembiasaan, pengkondisian lingkungan, keteladanan konsisten.',
        'Strategi pengembangan: dilema moral, diskusi reflektif, klarifikasi nilai, simulasi dan bermain peran.',
        'Pemberian konsekuensi tidak direkomendasikan; afirmasi perilaku positif lebih dianjurkan.',
      ],
      tugas: {
        petunjuk: 'Refleksikan praktik pembelajaran Anda sehari-hari, lalu rancang penerapan strategi untuk satu nilai.',
        isian: [
          'Bagaimana Anda mengontekstualisasikan pendidikan nilai yang bersifat nasional dan universal dengan lingkungan sekolah Anda?',
          'Pengalaman Anda: strategi internalisasi atau pengembangan nilai mana yang sudah pernah Anda terapkan, dan bagaimana hasilnya?',
          'Rancang satu pembelajaran di mata pelajaran Anda: nilai apa yang ditanamkan, dan bagaimana tahap transformasi, transaksi, serta trans-internalisasinya?',
          'Apa yang perlu Anda lakukan, dan apa dukungan sekolah yang dibutuhkan, agar internalisasi nilai berjalan efektif?',
        ],
      },
      cek: [
        Q(
          'Tahap internalisasi yang melibatkan komunikasi dua arah dan guru menjadi teladan disebut …',
          ['Transaksi nilai', 'Transformasi nilai', 'Trans-internalisasi', 'Klarifikasi nilai'],
        ),
        Q(
          'Strategi pengkondisian yang TIDAK direkomendasikan buku ajar adalah …',
          [
            'Memberikan konsekuensi atas perilaku yang tidak diharapkan',
            'Memberikan afirmasi terhadap perilaku positif',
            'Memberikan stimulus positif secara berulang',
            'Menciptakan lingkungan belajar yang kondusif',
          ],
          'Anak bisa menangkap nilai yang berbeda dari pemberian konsekuensi.',
        ),
        Q(
          'Guru menghadirkan situasi sulit dan meminta siswa memilih serta mempertanggungjawabkan pilihannya. Ini strategi …',
          ['Dilema moral (pengembangan nilai)', 'Pembiasaan (internalisasi nilai)', 'Transformasi nilai', 'Keteladanan'],
        ),
      ],
      sumber: `${SB} Materi 4`,
    },
    // ───────────────────────── S5 ELABORASI PEMAHAMAN
    {
      id: 'm1t2s5',
      alur: 'elaborasi',
      judul: 'Tujuh Kebiasaan Anak Indonesia Hebat',
      menit: 15,
      tujuan: [
        'Menjelaskan Gerakan 7 Kebiasaan Anak Indonesia Hebat sebagai strategi pembiasaan.',
        'Merumuskan dukungan guru agar gerakan ini berjalan baik.',
      ],
      pemantik: ['Bagaimana sebuah kebiasaan kecil yang diulang setiap hari bisa membentuk karakter?'],
      bacaan: [
        p('Pendidikan nilai adalah bagian integral pendidikan nasional yang bertujuan membentuk individu yang cerdas secara intelektual sekaligus memiliki moralitas dan kepedulian sosial yang tinggi. Buku ajar menegaskan bahwa strategi internalisasi dan pengembangan nilai dalam pembelajaran harus bersifat **interaktif, reflektif, dan berbasis pengalaman nyata**.'),
        p('Salah satu strategi yang paling dekat dengan keseharian adalah **pembiasaan**, yang sudah Anda pelajari pada sesi sebelumnya. Ingat pesan KHD: pendidikan karakter pada hakikatnya adalah **pembudayaan atau pembiasaan**. Pembiasaan berada pada tahap **trans-internalisasi**, yaitu ketika nilai tidak lagi sekadar diketahui, tetapi diwujudkan dalam tindakan berulang hingga menyatu dengan kepribadian.'),
        p('Dalam kerangka inilah pemerintah mencanangkan **Gerakan 7 Kebiasaan Anak Indonesia Hebat**. Gerakan ini diumumkan melalui Siaran Pers Kemendikdasmen Nomor 657/sipers/A6/XII/2024 dengan judul *Gerakan 7 Kebiasaan Anak Indonesia Hebat: Membentuk Generasi Berkarakter*. Dalam seminar Catur Pusat Pendidikan (Desember 2024), Wamendikdasmen menyampaikan bahwa salah satu pesan Presiden adalah percepatan hadirnya generasi muda berkarakter kuat, yang akan diwujudkan melalui **tujuh kebiasaan anak Indonesia hebat**.'),
        kotak('penting', 'Buku ajar tidak merinci ketujuh kebiasaan dalam teksnya; rinciannya ada pada video dan siaran pers yang dirujuk. Mintalah salinan siaran pers atau bahan sosialisasinya di sekolah Anda, lalu catat ketujuh kebiasaan tersebut pada tugas di bawah.'),
        p('Agar pembiasaan berhasil, ingat kembali syarat-syarat dari materi strategi internalisasi:'),
        daftar([
          '**Rutinitas:** kebiasaan dijadwalkan dan dilakukan berulang, bukan sesekali.',
          '**Refleksi rutin:** peserta didik diajak menyadari makna kebiasaannya, tidak sekadar mengikuti perintah.',
          '**Keteladanan yang konsisten:** guru ikut menjalankan kebiasaan yang diharapkan.',
          '**Lingkungan yang kondusif dan afirmasi:** perilaku positif dihargai.',
          '**Sinergi Catur Pusat:** rumah, sekolah, masyarakat, dan media sosial bergerak searah, karena kebiasaan banyak terbentuk di luar jam sekolah.',
        ]),
        kotak(
          'contoh',
          'Wali kelas XI RPL membuat “lembar kebiasaan” sederhana yang diisi siswa setiap pekan dan ditanggapi orang tua lewat grup kelas. Setiap Jumat, lima menit terakhir dipakai untuk refleksi: kebiasaan mana yang paling sulit dan mengapa. Guru ikut mengisi lembar yang sama sebagai teladan.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Pendidikan nilai perlu interaktif, reflektif, dan berbasis pengalaman nyata.',
        'Menurut KHD, pendidikan karakter pada hakikatnya adalah pembudayaan atau pembiasaan.',
        'Gerakan 7 Kebiasaan Anak Indonesia Hebat adalah strategi pembiasaan untuk membentuk generasi berkarakter.',
        'Pembiasaan berhasil bila rutin, direfleksikan, diteladankan, dan didukung Catur Pusat Pendidikan.',
      ],
      tugas: {
        petunjuk: 'Pelajari siaran pers atau bahan sosialisasi Gerakan 7 Kebiasaan Anak Indonesia Hebat di sekolah Anda, lalu jawab pertanyaan berikut.',
        isian: [
          'Tuliskan ketujuh kebiasaan tersebut dan tanggapan atau pendapat Anda terhadap program ini.',
          'Sebagai guru, bentuk dukungan apa yang dapat Anda berikan agar gerakan ini berjalan dengan baik?',
          'Kebiasaan mana yang dapat Anda integrasikan ke dalam mata pelajaran atau perwalian Anda? Seperti apa rutinitas dan refleksinya?',
        ],
      },
      cek: [
        Q(
          'Menurut Ki Hadjar Dewantara sebagaimana dikutip buku ajar, pendidikan karakter pada hakikatnya adalah …',
          ['Pembudayaan atau pembiasaan', 'Penghafalan aturan sekolah', 'Pemberian hukuman yang mendidik', 'Penyampaian ceramah moral'],
        ),
        Q(
          'Gerakan 7 Kebiasaan Anak Indonesia Hebat paling tepat digolongkan sebagai strategi internalisasi nilai melalui …',
          ['Pembiasaan', 'Dilema moral', 'Klarifikasi nilai', 'Transformasi verbal saja'],
        ),
      ],
      sumber: `${SB} Materi 5; dikaitkan dengan Materi 4 (pembiasaan) dan Topik 1 Materi 4 (siaran pers Catur Pusat Pendidikan)`,
    },
    // ───────────────────────── S6 KONEKSI ANTAR MATERI
    {
      id: 'm1t2s6',
      alur: 'koneksi',
      judul: 'Peran Guru dalam Pendidikan Nilai',
      menit: 20,
      tujuan: [
        'Mengaitkan pemikiran KHD (Topik 1) dengan strategi internalisasi dan pengembangan nilai (Topik 2).',
        'Merumuskan peran dan tantangan guru dalam pendidikan nilai.',
      ],
      pemantik: ['Siapa yang bertanggung jawab atas pendidikan nilai di sekolah: guru agama, guru Pendidikan Pancasila, atau semua guru?'],
      bacaan: [
        p('Pada Topik 1 Anda mempelajari peran guru dalam pendidikan dan sistem persekolahan; pada Topik 2 Anda mempelajari strategi internalisasi dan pengembangan nilai. Sesi ini mengajak Anda **menghubungkan keduanya** dengan kerangka berpikir **Connect–Extend–Challenge**.'),
        tabel(
          ['Langkah', 'Pertanyaan'],
          [
            ['Connect (hubungkan)', 'Apa kaitan materi Topik 1 dengan strategi internalisasi dan pengembangan nilai?'],
            ['Extend (perluas)', 'Apa peran guru dalam pendidikan nilai sesuai strategi yang dipelajari?'],
            ['Challenge (tantangan)', 'Tantangan apa yang mungkin dihadapi guru dalam menjalankan perannya?'],
          ],
          'Kerangka Connect–Extend–Challenge',
        ),
        p('Sebagai bahan, perhatikan benang merah berikut yang semuanya bersumber dari materi sebelumnya:'),
        tabel(
          ['Dari Topik 1', 'Terhubung dengan Topik 2'],
          [
            ['Guru menuntun kodrat anak (among: asah, asih, asuh)', 'Guru sebagai fasilitator pada strategi pengembangan nilai: dilema moral, diskusi, klarifikasi nilai.'],
            ['Pendidikan budi pekerti sebagai pembiasaan', 'Strategi pembiasaan dan Gerakan 7 Kebiasaan Anak Indonesia Hebat.'],
            ['Trisentra dan Catur Pusat Pendidikan', 'Keselarasan nilai sekolah, guru, dan orang tua sebagai kunci keberhasilan alih nilai.'],
            ['Kodrat alam dan kodrat zaman', 'Kontekstualisasi nilai nasional dan universal dengan lingkungan sekolah dan era digital.'],
            ['Guru sebagai penuntun, bukan sekadar sumber ilmu', 'Guru sebagai teladan pada tahap transaksi dan trans-internalisasi nilai.'],
          ],
          'Benang merah Topik 1 dan Topik 2',
        ),
        p('Tentang pertanyaan pemantik, buku ajar (pada pengantar Topik 3) menegaskan bahwa setiap pendidik memiliki tanggung jawab menanamkan nilai **apa pun mata pelajaran yang diampunya**, dengan beragam strategi internalisasi. Guru produktif RPL dan Bisnis Digital pun adalah guru nilai.'),
        p('Tantangannya juga nyata. Buku ajar menyebut tantangan implementasi terletak pada **internalisasi nilai yang mendalam**, **kapasitas guru**, **budaya sekolah** yang mendukung, dan **sinergi tripusat pendidikan**. Selain itu, benturan nilai antara sekolah dan guru dapat berdampak pada peserta didik, dan keteladanan hanya efektif bila **konsisten**.'),
        kotak(
          'contoh',
          'Guru Bisnis Digital (Connect): pembiasaan KHD terhubung dengan kebiasaan mencatat transaksi secara jujur. (Extend): peran saya adalah teladan dan fasilitator, misalnya membuka laporan keuangan kelas secara transparan. (Challenge): target penjualan proyek kadang membuat siswa tergoda melebih-lebihkan promosi.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Connect–Extend–Challenge membantu menghubungkan, memperluas, dan menantang pemahaman.',
        'Peran guru: penuntun, fasilitator, sekaligus teladan yang konsisten.',
        'Pendidikan nilai adalah tanggung jawab semua guru, apa pun mata pelajarannya.',
        'Tantangan: internalisasi mendalam, kapasitas guru, budaya sekolah, dan sinergi tripusat pendidikan.',
      ],
      tugas: {
        petunjuk: 'Isilah kerangka Connect–Extend–Challenge, lalu tuliskan komitmen awal Anda.',
        isian: [
          'Connect: kaitkan materi Topik 1 dengan strategi internalisasi dan pengembangan nilai.',
          'Extend: rumuskan peran Anda sebagai guru dalam pendidikan nilai sesuai strategi yang dipelajari.',
          'Challenge: tantangan apa yang mungkin Anda hadapi dalam menjalankan peran tersebut?',
          'Siapa yang bertanggung jawab atas pendidikan nilai di sekolah menurut Anda, dan strategi apa yang akan Anda gunakan sebagai bentuk komitmen?',
        ],
      },
      cek: [
        Q(
          'Menurut buku ajar, tanggung jawab menanamkan nilai di sekolah ada pada …',
          [
            'Setiap pendidik, apa pun mata pelajaran yang diampunya',
            'Guru Pendidikan Agama dan Budi Pekerti saja',
            'Guru Pendidikan Pancasila saja',
            'Guru bimbingan konseling saja',
          ],
        ),
        Q(
          'Tahap “Extend” dalam kerangka Connect–Extend–Challenge berisi …',
          [
            'Merumuskan peran guru dalam pendidikan nilai sesuai strategi yang dipelajari',
            'Mencari kelemahan materi yang dipelajari',
            'Menghafal definisi nilai, moral, dan etika',
            'Menilai hasil belajar peserta didik',
          ],
        ),
      ],
      sumber: `${SB} Materi 6; pernyataan tanggung jawab semua guru dari pengantar Topik 3 Materi 1`,
    },
    // ───────────────────────── S7 AKSI NYATA
    {
      id: 'm1t2s7',
      alur: 'aksi',
      judul: 'Komitmen Saya untuk Pendidikan Nilai',
      menit: 20,
      tujuan: [
        'Menyusun rencana aksi pendidikan nilai dalam bentuk paragraf sederhana.',
        'Menyampaikan rencana aksi kepada kepala sekolah sebagai bentuk tanggung jawab.',
      ],
      bacaan: [
        p('Di akhir Topik 2, buku ajar meminta Anda membuat **rencana aksi** untuk menerapkan pemahaman tentang makna, urgensi, dan strategi internalisasi pendidikan nilai. Rencana ditulis dalam bentuk **paragraf sederhana**, lalu **disampaikan kepada kepala sekolah** tempat Anda bekerja. Langkah terakhir ini penting: komitmen yang diucapkan kepada orang lain lebih mudah dijaga dan dapat didukung oleh sekolah.'),
        kotak('kutipan', 'Karena kini saya memahami Makna, Urgensi dan Strategi Internalisasi Pendidikan Nilai dalam Kerangka Pendidikan Nasional serta mengetahui bagaimana strategi internalisasinya, maka ke depannya, sebagai guru saya akan …', 'Kalimat pembuka dari buku ajar'),
        p('Sebelum menulis, tengok kembali “menu” strategi yang sudah Anda pelajari, lalu pilih yang paling sesuai dengan kelas Anda:'),
        tabel(
          ['Pilihan', 'Contoh bentuk aksi'],
          [
            ['Tahap internalisasi', 'Merancang satu nilai yang dibawa dari transformasi, transaksi, sampai trans-internalisasi.'],
            ['Strategi internalisasi', 'Pendekatan kognitif (cerita, diskusi, telaah kasus), pembiasaan, pengkondisian lingkungan dengan afirmasi, keteladanan konsisten.'],
            ['Strategi pengembangan', 'Dilema moral, diskusi reflektif, klarifikasi nilai, simulasi dan bermain peran.'],
            ['Sinergi', 'Melibatkan orang tua dan rekan guru agar nilai sekolah, guru, dan keluarga selaras.'],
          ],
          'Menu strategi dari Topik 2',
        ),
        daftar(
          [
            '**Apa:** satu nilai yang menjadi fokus dan strategi yang dipilih.',
            '**Di mana dan untuk siapa:** kelas atau kegiatan tertentu.',
            '**Kapan:** waktu mulai dan lamanya (misalnya 4 minggu).',
            '**Ukuran keberhasilan:** perilaku apa yang diharapkan tampak dan bagaimana mengamatinya.',
            '**Refleksi:** kapan dan bersama siapa Anda mengevaluasi hasilnya.',
          ],
          'Agar rencana aksi mudah dijalankan, pastikan memuat:',
          true,
        ),
        kotak(
          'contoh',
          '“… maka ke depannya, sebagai guru saya akan menanamkan nilai tanggung jawab di kelas XI RPL melalui proyek tim. Selama empat minggu, setiap tim memiliki papan tugas yang diperbarui jujur setiap pertemuan (pembiasaan), dan setiap Jumat kami membahas satu dilema kerja tim (dilema moral). Saya akan ikut menepati tenggat yang saya janjikan kepada siswa (keteladanan). Keberhasilan saya ukur dari jumlah tugas yang selesai tepat waktu dan catatan refleksi siswa. Rencana ini akan saya sampaikan kepada kepala sekolah pekan ini.”',
          'Ilustrasi paragraf rencana aksi (bukan isi buku ajar)',
        ),
        kotak('penting', 'Mulailah dari yang kecil dan konsisten. Ingat, keteladanan dan pembiasaan hanya berhasil bila dilakukan **terus-menerus**, bukan sekali jadi.'),
      ],
      poin: [
        'Rencana aksi ditulis sebagai paragraf sederhana dengan kalimat pembuka dari buku ajar.',
        'Rencana aksi disampaikan kepada kepala sekolah sebagai bentuk tanggung jawab.',
        'Rencana yang baik memuat apa, untuk siapa, kapan, ukuran keberhasilan, dan refleksi.',
        'Mulai dari aksi kecil yang konsisten dan diteladankan guru.',
      ],
      tugas: {
        petunjuk: 'Tulis rencana aksi Anda. Setelah selesai, sampaikan kepada kepala sekolah (secara lisan atau tertulis) dan catat tanggapannya.',
        isian: [
          'Paragraf rencana aksi Anda, dimulai dengan kalimat: “Karena kini saya memahami … maka ke depannya, sebagai guru saya akan …”',
          'Kapan dan di kelas atau kegiatan mana rencana ini dijalankan? Apa langkah-langkahnya?',
          'Bagaimana Anda mengukur keberhasilannya (perilaku yang diharapkan tampak dan cara mengamatinya)?',
          'Kapan Anda menyampaikannya kepada kepala sekolah, apa tanggapannya, dan kapan Anda akan merefleksikan hasilnya?',
        ],
      },
      cek: [
        Q(
          'Menurut buku ajar, rencana aksi pendidikan nilai yang telah ditulis perlu disampaikan kepada …',
          ['Kepala sekolah tempat guru bekerja', 'Dinas pendidikan provinsi', 'Seluruh peserta didik di sekolah', 'Komite sekolah saja'],
        ),
        Q(
          'Unsur yang membuat rencana aksi dapat dievaluasi adalah …',
          [
            'Ukuran keberhasilan berupa perilaku yang dapat diamati',
            'Kalimat yang panjang dan berbunga-bunga',
            'Daftar semua nilai yang ada di Pancasila',
            'Jumlah referensi yang dikutip',
          ],
        ),
      ],
      sumber: `${SB} Materi 7`,
    },
  ],
  tes: [
    Q(
      'Pernyataan yang paling tepat tentang hubungan pendidikan nilai dengan karakter adalah …',
      [
        'Pendidikan nilai adalah payung penanaman nilai, termasuk moral dan etika, untuk membentuk karakter',
        'Pendidikan nilai sama dengan pelajaran etika filsafat',
        'Karakter terbentuk dengan sendirinya tanpa pendidikan nilai',
        'Pendidikan nilai hanya mengurus aturan tata tertib sekolah',
      ],
    ),
    Q(
      'Seorang siswa tahu bahwa menyontek itu salah, tetapi tetap melakukannya saat ujian. Pada tahap internalisasi mana nilai kejujuran siswa ini kemungkinan besar masih berada?',
      ['Transformasi nilai', 'Trans-internalisasi', 'Klarifikasi nilai', 'Pengembangan nilai'],
      'Pada tahap transformasi, nilai masih berupa pengetahuan yang pasif dan mudah hilang bila tidak diperkuat.',
    ),
    Q(
      'Buku ajar menyebut Philip H. Phenix memandang manusia sebagai …',
      ['Makhluk pencari makna', 'Makhluk ekonomi', 'Makhluk yang sepenuhnya dibentuk lingkungan', 'Makhluk rasional semata'],
    ),
    Q(
      'Seorang guru ingin menanamkan nilai kerja sama. Ia rutin membentuk kelompok, memuji kelompok yang saling membantu, dan ia sendiri aktif bekerja sama dengan rekan guru. Strategi yang ia padukan adalah …',
      [
        'Pembiasaan, pengkondisian dengan afirmasi, dan keteladanan',
        'Dilema moral, klarifikasi nilai, dan bermain peran',
        'Transformasi nilai saja',
        'Pemberian konsekuensi dan pengawasan ketat',
      ],
    ),
    Q(
      'Mengapa buku ajar tidak merekomendasikan pemberian konsekuensi atas perilaku yang tidak diharapkan sebagai strategi pengkondisian?',
      [
        'Karena anak bisa menangkap nilai yang berbeda dari konsekuensi tersebut',
        'Karena konsekuensi melanggar aturan sekolah',
        'Karena konsekuensi terlalu mudah dilakukan',
        'Karena konsekuensi hanya cocok untuk anak usia dini',
      ],
    ),
    Q(
      'Strategi pengembangan nilai berbeda dengan internalisasi karena pengembangan nilai …',
      [
        'Mengasah potensi nilai yang sudah ada dalam diri peserta didik sebagai subjek aktif',
        'Menanamkan nilai dari luar melalui ceramah',
        'Hanya dilakukan oleh orang tua di rumah',
        'Tidak membutuhkan peran guru sama sekali',
      ],
    ),
    Q(
      'Nilai-nilai universal seperti Living Values tetap penting diajarkan di Indonesia karena …',
      [
        'Tidak bertentangan dengan nilai-nilai Pancasila',
        'Menggantikan nilai Pancasila yang dianggap usang',
        'Diwajibkan oleh UU Sisdiknas secara rinci',
        'Hanya berlaku untuk sekolah internasional',
      ],
    ),
    Q(
      'Nilai yang diajarkan sekolah ternyata bertentangan dengan nilai yang ditunjukkan sebagian guru. Menurut buku ajar, dampak yang paling mungkin adalah …',
      [
        'Peserta didik terdampak karena alih nilai menjadi tidak konsisten',
        'Peserta didik menjadi lebih kritis sehingga pendidikan nilai berhasil',
        'Tidak ada dampak karena peserta didik hanya mengikuti orang tua',
        'Sekolah otomatis menyesuaikan nilainya dengan guru',
      ],
    ),
    Q(
      'Menurut buku ajar, pendidikan karakter pada hakikatnya adalah pembudayaan atau pembiasaan. Pernyataan ini dikemukakan oleh …',
      ['Ki Hadjar Dewantara', 'Philip H. Phenix', 'Shalom H. Schwartz', 'Asiye Toker Gökçe'],
    ),
    Q(
      'Seorang guru produktif berkata, “Urusan nilai itu tugas guru agama, saya cukup mengajar keterampilan.” Tanggapan yang sesuai dengan buku ajar adalah …',
      [
        'Setiap guru bertanggung jawab menanamkan nilai apa pun mata pelajarannya',
        'Benar, guru produktif cukup fokus pada keterampilan kerja',
        'Benar, karena nilai sepenuhnya urusan keluarga',
        'Benar, asalkan guru agama mengajar lebih banyak jam',
      ],
    ),
  ],
};
