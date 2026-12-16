import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Buku Ajar Pembelajaran Sosial Emosional (PPG 2025), Topik 3';

export const TOPIK: Topik = {
  id: 'm4t3',
  judul: 'Experiential Learning',
  ringkas:
    'Belajar dari pengalaman: siklus belajar Kolb (mengalami, merefleksi, berpikir, melakukan), peran guru sebagai fasilitator, gaya belajar dan ruang belajar peserta didik, serta pengamatan dan pencatatan perilaku untuk merancang program perubahan perilaku yang mendukung pembelajaran sosial emosional.',
  tujuan: [
    'Menjelaskan konsep experiential learning dan siklus belajar Kolb.',
    'Merancang dan mempraktikkan pembelajaran berbasis experiential learning yang terintegrasi dengan kompetensi sosial emosional sesuai mata pelajaran yang diampu.',
    'Mengenali gaya belajar dan lingkungan (ruang belajar) peserta didik, lalu mengamati dan mencatat perilaku untuk merancang intervensi.',
    'Melibatkan rekan guru dan orang tua dalam penerapan experiential learning.',
  ],
  sesi: [
    // ───────────────────────── 1. MULAI DARI DIRI ─────────────────────────
    {
      id: 'm4t3s1',
      alur: 'mulai',
      judul: 'Pengantar Experiential Learning',
      menit: 15,
      tujuan: [
        'Memahami mengapa experiential learning dibutuhkan untuk menumbuhkan iklim belajar yang positif.',
        'Merefleksikan cara Anda sendiri belajar dan mengajar selama ini.',
      ],
      bacaan: [
        p(
          'Topik ketiga ini mengajak kita memahami **experiential learning** (pembelajaran dari pengalaman) dan mengapa pendekatan ini sangat dibutuhkan untuk menumbuhkan **iklim positif** dalam pembelajaran maupun layanan bimbingan konseling (BK).',
        ),
        daftar(
          [
            'Guru mampu **menciptakan suasana belajar yang menyenangkan**.',
            'Guru mampu **mengamati (mengobservasi) peserta didiknya** sebagai dasar menerapkan experiential learning.',
          ],
          'Dua tujuan mengapa hal ini penting',
          true,
        ),
        p(
          'Buku ajar membuka topik ini dengan gagasan Malcolm Knowles. Intinya: manusia akan tetap belajar dalam keadaan apa pun, karena belajar sama alaminya dengan beristirahat atau bermain, dengan atau tanpa buku dan ruang kelas yang menarik. Namun **pendidik bisa membuat perbedaan** pada apa yang dipelajari seseorang dan seberapa baik ia mempelajarinya. Bila kita **tahu mengapa kita belajar** dan alasan itu **sesuai dengan kebutuhan kita**, kita akan belajar dengan cepat dan mendalam.',
        ),
        kotak(
          'penting',
          'Pesan untuk guru: tugas kita bukan sekadar menyampaikan materi, tetapi membantu peserta didik menemukan **alasan dan kebutuhan** di balik belajarnya. Itulah titik awal experiential learning.',
          'Makna bagi guru',
        ),
        p(
          'Sebelum masuk ke konsep, mulailah dari diri sendiri. Guru adalah teladan dalam mengembangkan pengetahuan. Cara kita belajar, sumber belajar yang kita pakai, dan apakah kita terus memperbarui materi akan tercermin dalam cara kita mengajar.',
        ),
        daftar(
          [
            'Bagaimana Anda belajar menambah pengetahuan, khususnya untuk pembelajaran atau layanan BK yang Anda berikan?',
            'Sumber apa yang Anda pakai: buku, internet, web, atau yang lain? Apakah hanya dari yang diberikan, atau Anda mencari sendiri?',
            'Apakah Anda puas dengan proses belajar yang Anda alami?',
            'Apakah Anda memperbarui materi sesuai perkembangan zaman? Apa buktinya?',
            'Apakah peserta didik merasa puas dengan pembelajaran atau layanan Anda?',
            'Apa yang perlu Anda perbaiki atau tingkatkan sebagai guru?',
          ],
          'Enam pertanyaan refleksi diri dari buku ajar',
        ),
        kotak(
          'contoh',
          'Seorang guru produktif RPL menyadari bahwa ia masih mengajarkan contoh kode dari buku lama. Setelah merefleksi, ia mulai rutin membaca dokumentasi resmi bahasa pemrograman yang diajarkannya dan menanyakan kepada peserta didik kesulitan apa yang mereka temui saat praktik.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Experiential learning dibutuhkan untuk menumbuhkan iklim belajar yang positif.',
        'Dua tujuannya: suasana belajar menyenangkan dan kemampuan guru mengobservasi peserta didik.',
        'Orang belajar cepat dan mendalam bila tahu alasan belajar dan alasan itu sesuai kebutuhannya.',
        'Guru adalah teladan dalam mengembangkan pengetahuan; refleksi diri adalah langkah pertama.',
      ],
      tugas: {
        petunjuk:
          'Jawablah dengan jujur berdasarkan pengalaman Anda sendiri. Tidak ada jawaban benar atau salah; jawaban ini menjadi titik awal belajar Anda di topik ini.',
        isian: [
          'Bagaimana selama ini Anda belajar untuk menambah pengetahuan mengajar, dan sumber apa yang paling sering Anda gunakan?',
          'Apakah Anda memperbarui materi sesuai perkembangan zaman? Berikan satu bukti nyata.',
          'Menurut Anda, apakah peserta didik puas dengan pembelajaran Anda? Apa tandanya?',
          'Apa satu hal yang paling perlu Anda perbaiki atau tingkatkan sebagai guru?',
        ],
      },
      cek: [
        Q(
          'Apa dua tujuan utama mengapa experiential learning penting bagi guru menurut buku ajar?',
          [
            'Menciptakan suasana belajar yang menyenangkan dan mampu mengobservasi peserta didik',
            'Menyelesaikan materi lebih cepat dan menaikkan nilai ujian',
            'Mengurangi beban administrasi guru dan jumlah tugas peserta didik',
            'Menggantikan peran orang tua dan guru BK di sekolah',
          ],
          'Buku ajar menyebut dua tujuan: suasana belajar menyenangkan dan kemampuan guru mengobservasi peserta didik.',
        ),
        Q(
          'Menurut gagasan Malcolm Knowles yang dikutip buku ajar, kapan seseorang belajar dengan cepat dan mendalam?',
          [
            'Saat ia tahu mengapa belajar dan alasannya sesuai dengan kebutuhannya',
            'Saat ia memiliki buku dan ruang kelas yang paling lengkap',
            'Saat ia diberi hukuman bila tidak belajar',
            'Saat guru menjelaskan seluruh materi tanpa jeda',
          ],
          'Knowles menekankan alasan belajar yang sesuai kebutuhan, bukan kelengkapan sarana atau tekanan.',
        ),
      ],
      sumber: `${SUMBER} subbab 3.1`,
    },

    // ───────────────────────── 2. EKSPLORASI KONSEP ─────────────────────────
    {
      id: 'm4t3s2',
      alur: 'konsep',
      judul: 'Experiential Learning dan Siklus Belajar Kolb',
      menit: 20,
      tujuan: [
        'Menjelaskan enam proposisi belajar menurut Kolb.',
        'Menguraikan empat tahap siklus experiential learning dan peran guru sebagai fasilitator.',
      ],
      pemantik: ['Mengapa model experiential learning perlu dikembangkan dalam pengajaran?'],
      bacaan: [
        kotak('kutipan', 'Pengetahuan bukanlah kekuatan sampai diterapkan.', 'Dale Carnegie'),
        p(
          '**Experiential learning** adalah belajar melalui mengalami, yaitu memperoleh pengetahuan lewat pengalaman. Kolb (1984) mengemukakan model **holistik** (menyeluruh) tentang proses belajar pada perkembangan orang dewasa. Model ini memuat enam proposisi atau pandangan dasar tentang belajar.',
        ),
        tabel(
          ['Proposisi', 'Artinya bagi guru'],
          [
            ['1. Belajar adalah proses, bukan hanya hasil akhir', 'Fokus pada proses, termasuk memberi umpan balik; peserta didik diajak menikmati prosesnya.'],
            ['2. Belajar adalah belajar kembali (re-learning)', 'Lewat proses, guru dapat melihat pemahaman, ide, dan cara peserta didik mengaitkan pelajaran dengan pelajaran lain.'],
            ['3. Belajar adalah adaptasi dan penyelesaian konflik', 'Perbedaan dan konflik mendorong peserta didik mempelajari hal baru dan merefleksikan keadaan yang dialami.'],
            ['4. Belajar adalah proses menyeluruh', 'Belajar melibatkan berpikir, beremosi, persepsi, dan berperilaku, bukan hanya kognisi.'],
            ['5. Belajar adalah transaksi individu dengan lingkungan', 'Pengetahuan baru dipadukan (diasimilasi) dengan pengetahuan sebelumnya.'],
            ['6. Belajar adalah proses mendapatkan pengetahuan', 'Pengetahuan bisa diperoleh melalui pengalaman langsung.'],
          ],
          'Enam proposisi belajar menurut Kolb',
        ),
        p('Proses experiential learning berjalan dalam **empat tahap** yang membentuk siklus:'),
        daftar(
          [
            '**Pengalaman nyata** (concrete experience) – peserta didik mengalami sesuatu secara langsung. Dalam bahasa sederhana: **mengalami** (experiencing).',
            '**Observasi reflektif** (reflective observation) – peserta didik mengamati dan merenungkan apa yang dialami: **refleksi** (reflecting).',
            '**Konseptualisasi** – peserta didik menarik pelajaran atau konsep dari pengalaman itu: **berpikir** (thinking).',
            '**Implementasi** – konsep dicoba dan diterapkan dalam tindakan: **melakukan** (acting).',
          ],
          'Empat tahap siklus belajar Kolb',
          true,
        ),
        kotak(
          'penting',
          'Experiential learning adalah proses **membangun pengetahuan**. Guru harus kreatif, mendorong kreativitas peserta didik, dan memberi materi sesuai tuntutan zaman. Dalam model ini, **guru adalah FASILITATOR**, bukan satu-satunya sumber pengetahuan.',
          'Peran guru',
        ),
        kotak(
          'contoh',
          'Pada mata pelajaran Bisnis Digital: (1) peserta didik mencoba menjual produk sederhana lewat media sosial kelas selama sepekan (mengalami); (2) mereka mencatat dan mendiskusikan unggahan mana yang paling banyak ditanggapi (refleksi); (3) mereka merumuskan prinsip konten promosi yang efektif (berpikir); (4) mereka membuat kampanye baru berdasarkan prinsip itu (melakukan).',
          'Ilustrasi siklus di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Experiential learning = belajar melalui mengalami; pengetahuan dibangun dari pengalaman.',
        'Kolb (1984) memandang belajar sebagai proses menyeluruh yang melibatkan pikiran, emosi, persepsi, dan perilaku.',
        'Siklusnya: pengalaman nyata → observasi reflektif → konseptualisasi → implementasi (mengalami, refleksi, berpikir, melakukan).',
        'Guru berperan sebagai fasilitator yang kreatif dan mendorong kreativitas peserta didik.',
      ],
      tugas: {
        petunjuk: 'Isilah berdasarkan bacaan dan mata pelajaran yang Anda ampu.',
        isian: [
          'Dengan kata-kata Anda sendiri, apa yang dimaksud experiential learning dan bagaimana peran guru di dalamnya?',
          'Paparkan contoh tahap pengalaman nyata (concrete experience) yang bisa Anda berikan pada mata pelajaran Anda.',
          'Bagaimana Anda mengajak peserta didik melakukan observasi reflektif dan konseptualisasi setelah pengalaman tersebut?',
        ],
      },
      cek: [
        Q(
          'Urutan siklus experiential learning Kolb yang tepat adalah …',
          [
            'Pengalaman nyata, observasi reflektif, konseptualisasi, implementasi',
            'Konseptualisasi, pengalaman nyata, implementasi, observasi reflektif',
            'Implementasi, konseptualisasi, observasi reflektif, pengalaman nyata',
            'Observasi reflektif, implementasi, pengalaman nyata, konseptualisasi',
          ],
          'Siklus dimulai dari mengalami, lalu merefleksi, berpikir/menarik konsep, dan menerapkan.',
        ),
        Q(
          'Proposisi Kolb bahwa belajar adalah proses menyeluruh berarti …',
          [
            'Belajar melibatkan berpikir, beremosi, persepsi, dan berperilaku, bukan hanya kognisi',
            'Belajar hanya dinilai dari hasil ujian akhir',
            'Belajar cukup dilakukan dengan menghafal seluruh materi',
            'Belajar hanya terjadi di dalam ruang kelas',
          ],
          'Buku ajar menegaskan belajar melibatkan totalitas berpikir, beremosi, persepsi, dan berperilaku.',
        ),
        Q(
          'Dalam experiential learning, peran utama guru adalah sebagai …',
          [
            'Fasilitator yang kreatif dan mendorong kreativitas peserta didik',
            'Satu-satunya sumber pengetahuan di kelas',
            'Pengawas yang hanya memberi nilai di akhir',
            'Penceramah yang menyampaikan seluruh materi',
          ],
          'Buku ajar menulis tegas: guru adalah fasilitator.',
        ),
      ],
      sumber: `${SUMBER} subbab 3.2`,
    },

    // ───────────────────────── 3. RUANG KOLABORASI ─────────────────────────
    {
      id: 'm4t3s3',
      alur: 'kolaborasi',
      judul: 'Kompetensi Guru dalam Penerapan Experiential Learning',
      menit: 20,
      tujuan: [
        'Menganalisis bersama rekan guru peluang dan tantangan penerapan experiential learning.',
        'Menyusun rancangan siklus experiential learning yang melibatkan orang tua.',
      ],
      bacaan: [
        p(
          'Pada bagian ini Anda menghubungkan metode experiential learning dengan **profesionalisme guru**. Buku ajar menganjurkan berdiskusi dalam kelompok kecil (minimal 2 orang), boleh tatap muka atau daring. Di sekolah, Anda dapat mengajak rekan guru satu jurusan atau satu rumpun mata pelajaran.',
        ),
        daftar(
          [
            'Apakah experiential learning dapat diterapkan di semua mata pelajaran atau dalam layanan BK? Apa alasannya?',
            'Apa manfaat experiential learning?',
            'Bagaimana sekolah mendukung experiential learning, dan apa tantangannya bagi sekolah?',
            'Apakah karakteristik peserta didik memengaruhi penerapannya? Bagaimana menghadapi kendala tersebut?',
            'Bagaimana penerapan experiential learning saat pembelajaran daring?',
          ],
          'Bahan diskusi kelompok',
          true,
        ),
        p(
          'Setelah berdiskusi, kelompok merancang proses pembelajaran yang mengikuti siklus experiential learning: **mengalami** (experiencing), **refleksi diri** (reflecting), **berpikir** (thinking), dan **melakukan** (acting). Rancangan itu juga **melibatkan orang tua sebagai rekan fasilitator** ketika peserta didik berada di rumah, dan disesuaikan dengan karakteristik peserta didik.',
        ),
        tabel(
          ['Tahap', 'Yang dilakukan guru'],
          [
            ['Pengalaman nyata', 'Memberikan pengalaman nyata atau konsep baru sesuai bidang studi.'],
            ['Observasi reflektif', 'Mengajak peserta didik mengamati lingkungan dan kegiatan: apa bedanya dengan metode lain, apa yang diperoleh, adakah hal baru, adakah kaitan dengan pelajaran sebelumnya?'],
            ['Konseptualisasi', 'Mengajak peserta didik menarik pelajaran dari pengalaman atau praktik lapangan dan mengaitkannya dengan kehidupan sehari-hari; apa yang bisa diterapkan sebagai pembelajar sepanjang hayat?'],
            ['Refleksi guru', 'Guru ikut merenungkan bagaimana kegiatan ini membantu peserta didik lebih memahami mata pelajaran.'],
          ],
          'Panduan mengisi rancangan siklus (diringkas dari lembar tugas kelompok)',
        ),
        kotak(
          'contoh',
          'Rancangan kelompok guru RPL: peserta didik diminta mewawancarai pemilik warung di dekat rumah tentang cara mencatat penjualan (mengalami). Orang tua membantu mendampingi wawancara dan menanyakan kesan anak di rumah. Di kelas, peserta didik membandingkan temuan (refleksi), merumuskan kebutuhan aplikasi pencatatan sederhana (berpikir), lalu membuat purwarupa (melakukan).',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        kotak(
          'penting',
          'Hasil kerja kelompok cukup ditulis di kotak jawaban aplikasi ini. Bila memungkinkan, bahas bersama rekan guru di sekolah agar rancangan semakin matang.',
        ),
      ],
      poin: [
        'Experiential learning terkait erat dengan profesionalisme guru.',
        'Diskusikan kesesuaian dengan mata pelajaran, manfaat, dukungan sekolah, karakteristik peserta didik, dan kondisi daring.',
        'Rancangan mengikuti siklus mengalami, refleksi, berpikir, melakukan.',
        'Orang tua dilibatkan sebagai rekan fasilitator saat peserta didik di rumah.',
      ],
      tugas: {
        petunjuk:
          'Diskusikan dengan minimal satu rekan guru bila memungkinkan, lalu tuliskan hasilnya.',
        isian: [
          'Menurut Anda dan rekan, apakah experiential learning bisa diterapkan pada mata pelajaran Anda? Apa manfaat dan tantangannya bagi sekolah?',
          'Bagaimana karakteristik peserta didik di kelas Anda memengaruhi penerapannya, dan bagaimana mengatasi kendalanya?',
          'Tuliskan rancangan siklus (mengalami, refleksi, berpikir, melakukan) untuk satu materi pada mata pelajaran Anda.',
          'Apa peran orang tua yang Anda harapkan dalam siklus tersebut saat peserta didik di rumah?',
        ],
      },
      cek: [
        Q(
          'Dalam rancangan siklus experiential learning pada lembar tugas kelompok, orang tua berperan sebagai …',
          [
            'Rekan fasilitator saat peserta didik berada di rumah',
            'Penilai utama hasil belajar di sekolah',
            'Pengganti guru di kelas',
            'Pihak yang tidak perlu dilibatkan',
          ],
          'Buku ajar meminta rancangan melibatkan orang tua sebagai rekan fasilitator pembelajaran di rumah.',
        ),
        Q(
          'Pertanyaan "Apakah ada kaitan dengan pembelajaran sebelumnya?" paling tepat diajukan pada tahap …',
          ['Observasi reflektif', 'Pengalaman nyata', 'Implementasi', 'Penilaian akhir'],
          'Tahap observasi reflektif mengajak peserta didik mengamati dan merenungkan apa yang diperoleh serta kaitannya.',
        ),
      ],
      sumber: `${SUMBER} subbab 3.3`,
    },

    // ───────────────────────── 4. DEMONSTRASI KONTEKSTUAL ─────────────────────────
    {
      id: 'm4t3s4',
      alur: 'demonstrasi',
      judul: 'Penerapan Experiential Learning dalam Pembelajaran',
      menit: 25,
      tujuan: [
        'Mempraktikkan (role play) rancangan experiential learning yang terintegrasi dengan kompetensi sosial emosional.',
        'Mengamati dan mengevaluasi praktik dengan indikator pengamatan.',
      ],
      pemantik: ['Bagaimana menerapkan pembelajaran sosial emosional melalui experiential learning dalam mata pelajaran yang Anda ampu?'],
      bacaan: [
        p(
          'Pada topik 1 dan 2 Anda telah mempelajari pembelajaran sosial emosional serta metode EMC2 (Empathy, Mindfulness, Compassion, Critical Inquiry). Kini saatnya **mempraktikkan** rancangan dari ruang kolaborasi melalui **role play** (praktik peran) atau praktik mengajar nyata.',
        ),
        daftar(
          [
            'Terapkan siklus experiential learning Kolb dalam role play sesuai mata pelajaran Anda, dengan melihat kembali hasil ruang kolaborasi.',
            'Tuliskan secara rinci penerapannya, termasuk bahan pendukung seperti topik diskusi, artikel, skenario, atau kasus.',
            'Siapkan alat untuk mendokumentasikan kinerja peserta didik: lembar refleksi diri, lembar observasi, daftar periksa, dan sejenisnya.',
            'Masukkan teknik tersebut ke dalam salah satu rencana pembelajaran (RPP/modul ajar) mata pelajaran Anda.',
            'Praktikkan dalam satu pertemuan; rekan lain menjadi pengamat (observer) yang mengisi lembar pengamatan.',
          ],
          'Langkah praktik',
          true,
        ),
        tabel(
          ['Ruang lingkup', 'Yang diamati'],
          [
            ['Kompetensi sosial emosional', 'Kesadaran diri (mengenali emosi); pengelolaan diri (mengelola emosi dan fokus); kesadaran sosial (empati); keterampilan berelasi (daya lenting/resiliensi); pengambilan keputusan yang bertanggung jawab.'],
            ['Siklus experiential learning', 'Mengalami, refleksi, berpikir, melakukan.'],
            ['Metode pembelajaran', 'Problem based learning, project based learning, studi kasus, presentasi, debat, kuis, dan sebagainya.'],
            ['Pihak yang terlibat', 'Guru, rekan sejawat, orang tua, dan sebagainya.'],
          ],
          'Indikator pengamatan role play (semuanya terintegrasi dalam mata pelajaran)',
        ),
        p(
          'Setelah praktik, lakukan **evaluasi bersama** (subbab 3.5): apa yang sudah baik dan bisa diterapkan, apa yang perlu ditingkatkan, dan apa yang perlu direncanakan agar experiential learning berjalan maksimal.',
        ),
        kotak(
          'contoh',
          'Guru Bisnis Digital memakai project based learning: kelompok peserta didik membuat toko daring kecil. Observer mencatat apakah peserta didik mampu mengelola emosi saat produknya sepi pembeli (pengelolaan diri), mendengarkan pendapat anggota lain (kesadaran sosial), dan memutuskan perbaikan secara bersama (pengambilan keputusan yang bertanggung jawab).',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        kotak('kutipan', 'Untuk melakukan tindakan positif, kita harus mengembangkan visi positif.', 'Dalai Lama, dikutip dalam buku ajar'),
      ],
      poin: [
        'Rancangan experiential learning dipraktikkan melalui role play atau praktik mengajar nyata.',
        'Siapkan alat dokumentasi: lembar refleksi, lembar observasi, daftar periksa.',
        'Pengamatan mencakup lima kompetensi sosial emosional, siklus Kolb, metode, dan pihak yang terlibat.',
        'Evaluasi setelah praktik: apa yang sudah baik, apa yang perlu ditingkatkan, apa rencana berikutnya.',
      ],
      tugas: {
        petunjuk:
          'Rancang (dan bila memungkinkan praktikkan) satu pertemuan berbasis experiential learning. Minta rekan guru mengamati, lalu tuliskan hasilnya.',
        isian: [
          'Tuliskan rincian penerapan siklus (mengalami, refleksi, berpikir, melakukan) pada satu pertemuan mata pelajaran Anda, termasuk metode yang dipakai.',
          'Kompetensi sosial emosional mana yang Anda integrasikan, dan bagaimana Anda mengamatinya?',
          'Alat dokumentasi apa yang Anda siapkan (lembar refleksi, lembar observasi, daftar periksa)?',
          'Evaluasi: apa yang sudah baik, apa yang perlu ditingkatkan, dan apa rencana Anda berikutnya?',
        ],
      },
      cek: [
        Q(
          'Manakah yang termasuk ruang lingkup indikator pengamatan role play experiential learning?',
          [
            'Kompetensi sosial emosional, siklus experiential learning, metode pembelajaran, dan pihak yang terlibat',
            'Nilai ujian, absensi, kebersihan kelas, dan seragam',
            'Jumlah halaman buku, jumlah soal, dan durasi ujian',
            'Kecepatan guru berbicara dan banyaknya materi yang selesai',
          ],
          'Tabel indikator pengamatan memuat empat ruang lingkup tersebut.',
        ),
        Q(
          'Peran rekan guru lain saat role play berlangsung adalah …',
          [
            'Menjadi pengamat yang mengisi lembar pengamatan',
            'Menggantikan guru yang sedang praktik',
            'Memberi nilai akhir kepada peserta didik',
            'Tidak terlibat sama sekali',
          ],
          'Anggota kelompok lain menjadi observer dan mengisi lembar pendukung.',
        ),
        Q(
          'Kemampuan bangkit kembali (daya lenting/resiliensi) dalam indikator pengamatan dikaitkan dengan kompetensi …',
          ['Keterampilan berhubungan sosial', 'Kesadaran diri', 'Pengambilan keputusan', 'Pengelolaan waktu'],
          'Dalam tabel indikator, keterampilan berhubungan sosial dikaitkan dengan daya lenting (resiliensi).',
        ),
      ],
      sumber: `${SUMBER} subbab 3.4–3.5`,
    },

    // ───────────────────────── 5. ELABORASI PEMAHAMAN ─────────────────────────
    {
      id: 'm4t3s5',
      alur: 'elaborasi',
      judul: 'Gaya Belajar dan Ruang Belajar Peserta Didik',
      menit: 25,
      tujuan: [
        'Menjelaskan empat gaya belajar menurut Kolb.',
        'Menjelaskan pengaruh lingkungan (teori ekologi Bronfenbrenner) dan pola asuh terhadap perkembangan peserta didik.',
      ],
      pemantik: ['Bagaimana konsep pembelajaran sosial emosional dapat memfasilitasi Anda dalam penerapan pembelajaran di kelas?'],
      bacaan: [
        p(
          'Setiap orang memiliki cara belajar yang berbeda karena faktor bawaan, pengalaman hidup, dan tuntutan lingkungan. Kolb (1984) menyebut gaya belajar dipengaruhi kepribadian, pendidikan, pilihan karier, dan tugas yang diberikan. Budaya tempat tinggal juga berpengaruh; misalnya dalam budaya kolektif, orang cenderung belajar aktif, mau bertanya, dan berdiskusi. Guru memang tidak bisa memperhatikan satu per satu, tetapi **variasi materi dan tugas** yang sesuai gaya belajar dapat memotivasi peserta didik.',
        ),
        tabel(
          ['Gaya', 'Gabungan unsur', 'Ciri saat belajar'],
          [
            ['Diverging', 'Pengalaman konkret + observasi reflektif', 'Melihat dari beragam sudut pandang, peka sosial, senang kerja kelompok dan terbuka pada umpan balik.'],
            ['Assimilating', 'Konseptualisasi abstrak + observasi reflektif', 'Terampil mengolah informasi secara logis; suka membaca, menganalisis, dan mengeksplorasi ide.'],
            ['Converging', 'Konseptualisasi abstrak + eksperimen aktif', 'Mencari kegunaan praktis teori, pandai memecahkan masalah; suka simulasi dan uji coba.'],
            ['Accommodating', 'Pengalaman konkret + eksperimen aktif', 'Senang belajar dari pengalaman langsung, bekerja dengan orang lain, dan belajar di lapangan.'],
          ],
          'Empat gaya belajar menurut Kolb',
        ),
        p(
          'Memahami gaya belajar adalah bagian dari pembelajaran sosial emosional: guru dapat memotivasi peserta didik dan membuat suasana belajar lebih kondusif dan menyenangkan.',
        ),
        p(
          '**Ruang belajar peserta didik.** Urie Bronfenbrenner merumuskan teori ekologi: perkembangan anak dipengaruhi interaksinya dengan lapisan-lapisan lingkungan.',
        ),
        tabel(
          ['Lapisan', 'Penjelasan singkat'],
          [
            ['Mikrosistem', 'Lingkungan terdekat dengan interaksi langsung: keluarga, teman bermain, sekolah, guru, pengasuh.'],
            ['Mesosistem', 'Hubungan antar-mikrosistem, misalnya rumah dengan sekolah. Rumah yang kondusif membantu anak berelasi sehat dengan teman dan guru.'],
            ['Eksosistem', 'Lingkungan lebih luas yang berpengaruh tidak langsung: kondisi ekonomi, sistem politik, sistem pendidikan.'],
            ['Makrosistem', 'Nilai dan budaya masyarakat yang memengaruhi keluarga dan perkembangan anak.'],
            ['Kronosistem', 'Perubahan dan transisi sepanjang waktu, misalnya masa pandemi yang membuat anak belajar dari rumah.'],
          ],
          'Lapisan lingkungan menurut Bronfenbrenner',
        ),
        daftar(
          [
            '**Otoriter** – banyak hukuman dan batasan tegas, anak sulit berpendapat; sering dikaitkan dengan perilaku bermasalah, walau di budaya tertentu juga bisa menghasilkan anak berhasil.',
            '**Otoritatif** – batasan tegas tetapi mau mendengar pendapat anak dan berdiskusi; mendorong kemandirian dan tanggung jawab.',
            '**Permisif** – membebaskan tanpa terlibat (indifferent) atau sangat memanjakan dengan sedikit batasan (indulgent); anak cenderung kurang bertanggung jawab dan kurang kompeten secara sosial.',
          ],
          'Pola asuh orang tua (bagian dari mikrosistem)',
        ),
      ],
      poin: [
        'Gaya belajar berbeda karena bawaan, pengalaman, lingkungan, dan budaya.',
        'Empat gaya Kolb: diverging, assimilating, converging, accommodating.',
        'Variasi materi dan tugas sesuai gaya belajar dapat memotivasi peserta didik.',
        'Lingkungan anak berlapis: mikro, meso, ekso, makro, dan kronosistem.',
        'Pola asuh otoriter, otoritatif, dan permisif membawa dampak berbeda pada anak.',
      ],
      tugas: {
        petunjuk:
          'Kaitkan bacaan dengan peserta didik di kelas Anda. Tuliskan juga pertanyaan yang masih belum Anda pahami untuk didiskusikan dengan rekan guru.',
        isian: [
          'Mengapa gaya belajar setiap orang berbeda, dan bagaimana kaitannya dengan motivasi peserta didik?',
          'Untuk apa Anda sebagai guru perlu mengetahui gaya belajar peserta didik? Berikan satu contoh variasi tugas yang akan Anda buat.',
          'Bagaimana lingkungan (keluarga, ekonomi, budaya, perubahan zaman) memengaruhi cara belajar, motivasi, dan emosi peserta didik Anda?',
          'Tuliskan pertanyaan tentang experiential learning atau gaya belajar yang masih belum Anda pahami.',
        ],
      },
      cek: [
        Q(
          'Peserta didik yang suka membaca, menganalisis, dan menjelaskan secara logis, serta lebih mementingkan nilai logis daripada praktis, cenderung bergaya belajar …',
          ['Assimilating', 'Accommodating', 'Diverging', 'Converging'],
          'Assimilating menggabungkan konseptualisasi abstrak dan observasi reflektif dengan ciri tersebut.',
        ),
        Q(
          'Hubungan antara rumah dan sekolah dalam teori ekologi Bronfenbrenner disebut …',
          ['Mesosistem', 'Mikrosistem', 'Eksosistem', 'Kronosistem'],
          'Mesosistem adalah hubungan antar-mikrosistem seperti keluarga, sekolah, dan teman sebaya.',
        ),
        Q(
          'Pola asuh yang menetapkan batasan tegas tetapi tetap mendengarkan pendapat anak disebut …',
          ['Otoritatif', 'Otoriter', 'Permisif indifferent', 'Permisif indulgent'],
          'Otoritatif memadukan batasan tegas dengan kesediaan berdiskusi dan mendengar anak.',
        ),
      ],
      sumber: `${SUMBER} subbab 3.8 dan 3.11`,
    },

    // ───────────────────────── 6. KONEKSI ANTAR MATERI ─────────────────────────
    {
      id: 'm4t3s6',
      alur: 'koneksi',
      judul: 'Integrasi Experiential Learning dengan Pembelajaran Sosial Emosional',
      menit: 15,
      tujuan: [
        'Mengaitkan experiential learning dengan materi lain, termasuk pembelajaran yang berpihak pada peserta didik.',
        'Merefleksikan makna proses belajar yang menggembirakan.',
      ],
      bacaan: [
        p(
          'Tahap ini mengharapkan Anda bekerja sebagai guru yang menunjukkan **kompetensi sosial emosional**: mampu mengambil keputusan secara mandiri berdasarkan berpikir **kritis, sistematis, kreatif, dan reflektif**; membangun jejaring dan berkolaborasi dengan rekan sejawat dan orang tua; serta mendokumentasikan hasil kerja agar dapat disimpan dan ditemukan kembali untuk peningkatan kinerja.',
        ),
        p(
          'Pertanyaan kuncinya: **apa hubungan experiential learning dengan materi yang telah Anda pelajari sebelumnya**, khususnya pembelajaran yang berpihak pada peserta didik? Buku ajar menyarankan Anda membuat sintesis dalam bentuk peta konsep (mind map), artikel singkat, atau infografis.',
        ),
        kotak(
          'kutipan',
          'Beri siswa sesuatu untuk dilakukan, bukan sesuatu untuk dipelajari; bila kegiatannya menuntut berpikir, hasil belajar akan muncul dengan sendirinya.',
          'John Dewey, dikutip dalam buku ajar',
        ),
        p(
          'Integrasi pembelajaran sosial emosional dengan experiential learning dimulai dengan **menentukan komponen pembelajaran** yang memadukan keduanya, lalu menyusun rancangannya. Sebelum itu, buku ajar mengajak Anda merefleksikan **proses belajar yang menggembirakan**.',
        ),
        daftar(
          [
            'Apa arti proses belajar yang menggembirakan bagi Anda, dan apa indikatornya?',
            'Apakah proses belajar yang Anda jalankan sudah menggembirakan? Apa contohnya?',
            'Proses belajar seperti apa yang mampu memotivasi peserta didik?',
            'Apa tantangan membuat pembelajaran menggembirakan bagi peserta didik?',
          ],
          'Refleksi: belajar yang menggembirakan',
        ),
        tabel(
          ['Materi', 'Keterkaitan dengan experiential learning'],
          [
            ['Kompetensi sosial emosional (Topik 1)', 'Diintegrasikan dan diamati dalam setiap tahap siklus (lihat indikator role play).'],
            ['EMC2 (Topik 2)', 'Empati, mindfulness, compassion, dan critical inquiry dapat menjadi bagian dari tahap refleksi dan berpikir.'],
            ['Gaya belajar dan ruang belajar', 'Guru menyesuaikan pengalaman belajar dengan gaya belajar dan lingkungan peserta didik.'],
            ['Pengamatan dan pencatatan perilaku', 'Menjadi dasar memahami peserta didik dan merancang intervensi.'],
          ],
          'Contoh peta keterkaitan',
        ),
        kotak(
          'contoh',
          'Peta konsep sederhana seorang guru RPL: di tengah tertulis "Experiential Learning"; cabangnya "Siklus Kolb", "Kompetensi Sosial Emosional", "Gaya Belajar", "Orang Tua", dan "Pencatatan Perilaku", masing-masing diberi satu contoh kegiatan di kelas pemrograman.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Guru menunjukkan kompetensi sosial emosional: berpikir kritis, sistematis, kreatif, reflektif, dan berkolaborasi.',
        'Buat sintesis keterkaitan materi dalam bentuk peta konsep, artikel, atau infografis.',
        'Dewey: beri peserta didik sesuatu untuk dilakukan yang menuntut berpikir.',
        'Integrasi dimulai dengan menentukan komponen pembelajaran yang memadukan SEL dan experiential learning.',
      ],
      tugas: {
        petunjuk: 'Tuliskan sintesis Anda secara singkat. Anda boleh menggambarkan peta konsep di kertas dan menuliskan intinya di sini.',
        isian: [
          'Apa hubungan experiential learning dengan pembelajaran yang berpihak pada peserta didik yang pernah Anda pelajari?',
          'Apa arti proses belajar yang menggembirakan bagi Anda, dan apa indikatornya?',
          'Mengapa perlu melakukan observasi dan pencatatan perilaku, dan dengan materi atau mata pelajaran apa topik ini dapat dikaitkan?',
        ],
      },
      cek: [
        Q(
          'Gagasan John Dewey yang dikutip dalam buku ajar menekankan bahwa …',
          [
            'Peserta didik perlu diberi kegiatan yang menuntut berpikir agar hasil belajar muncul secara alami',
            'Peserta didik cukup menghafal materi sebanyak-banyaknya',
            'Guru harus menjelaskan seluruh materi sebelum peserta didik mencoba',
            'Kegiatan praktik tidak diperlukan dalam pembelajaran',
          ],
          'Dewey menekankan "doing" yang menuntut berpikir.',
        ),
        Q(
          'Bentuk sintesis keterkaitan materi yang disarankan buku ajar adalah …',
          [
            'Peta konsep, artikel, atau infografis',
            'Soal pilihan ganda untuk peserta didik',
            'Daftar hadir pertemuan',
            'Rekap nilai rapor',
          ],
          'Buku ajar menyarankan bagan/peta konsep, artikel, atau infografis.',
        ),
      ],
      sumber: `${SUMBER} subbab 3.6, 3.7, dan 3.12`,
    },

    // ───────────────────────── 7. AKSI NYATA ─────────────────────────
    {
      id: 'm4t3s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Mengamati Perilaku dan Merancang Program Perubahan',
      menit: 25,
      tujuan: [
        'Melakukan pengamatan dan pencatatan perilaku peserta didik secara terencana.',
        'Merancang program intervensi untuk menciptakan lingkungan belajar yang baik, dengan mempertimbangkan potensi peserta didik.',
      ],
      pemantik: [
        'Mengapa perlu melibatkan orang tua dan komunitas sekitar sekolah untuk mengembangkan pembelajaran sosial emosional?',
      ],
      bacaan: [
        p(
          'Untuk membantu peserta didik membentuk perilaku belajar yang baik, termasuk mengenali gaya belajar dan memperhatikan lingkungannya (pertemanan, keluarga, relasi dengan guru), guru perlu mampu **mengamati dan mencatat perilaku**. Pengamatan memberi informasi untuk menentukan tindakan (intervensi) yang tepat; pencatatan menunjukkan apakah perilaku berubah, ke arah positif maupun negatif.',
        ),
        kotak(
          'kasus',
          'Seorang peserta didik (Amelia) mengumpulkan karangan yang ternyata hasil plagiasi. Ia menyangkal dua kali, lalu mengaku setelah gurunya akan memanggil orang tua: ia tidak menguasai materi tetapi ingin nilai baik. Perilaku yang tampak antara lain berbohong, tidak mengaku, dan mencari jalan pintas; ada pula kaitan antara plagiasi, keinginan nilai tanpa usaha, dan konsekuensi yang diterima.',
          'Kasus dari buku ajar (diringkas)',
        ),
        daftar(
          [
            '**Tentukan target perilaku** yang diamati, misalnya aktif menjawab, merespons dengan sopan, gaya belajar, atau komunikasi. Fokus pada target itu.',
            '**Tentukan siapa pengamatnya** – sebaiknya lebih dari satu orang dan berjumlah ganjil agar mudah sepakat; bisa guru kelas, guru BK, orang tua, bahkan peserta didik sendiri.',
            '**Tentukan durasi dan peristiwa** kapan pengamatan dilakukan.',
            '**Pilih alat pencatat**, misalnya catatan kertas atau kamera bila ada.',
          ],
          'Langkah pengamatan dan pencatatan perilaku',
          true,
        ),
        tabel(
          ['Pekan', 'Catatan perilaku melamun (pelajaran Matematika)'],
          [
            ['Pekan 1', 'Dalam 2 jam muncul 5 kali, masing-masing 5–10 menit; bila ditegur memperhatikan sebentar lalu kembali melamun.'],
            ['Pekan 2', 'Dalam 2 jam muncul 4 kali, masing-masing 3–4 menit; bila ditegur memperhatikan.'],
            ['Catat juga', 'Perilaku positif yang muncul, misalnya sangat aktif di pelajaran seni: potensi apa yang bisa dikembangkan?'],
          ],
          'Contoh pencatatan dari buku ajar',
        ),
        p(
          '**Rancang intervensi**: ajak bicara peserta didik tentang masalahnya, berkonsultasi dengan orang tua dan guru lain, lalu lakukan tindakan, misalnya memindahkan tempat duduk ke depan atau memberi tugas yang membuatnya lebih aktif. Setelah intervensi, **ulangi pengukuran** untuk melihat perubahan, dan simpan catatannya untuk evaluasi peserta didik dan proses mengajar.',
        ),
        tabel(
          ['Indikator', 'Bobot'],
          [
            ['Asesmen awal/analisis kebutuhan dan target perilaku', '20%'],
            ['Metode dan kelayakan program untuk diterapkan', '20%'],
            ['Pelaksanaan di sekolah (daring/luring) dan pencatatan', '40%'],
            ['Metode evaluasi keberhasilan dan hasil evaluasi', '20%'],
          ],
          'Indikator penilaian aksi nyata dalam buku ajar',
        ),
      ],
      poin: [
        'Pengamatan memberi dasar intervensi; pencatatan menunjukkan ada tidaknya perubahan perilaku.',
        'Empat langkah: target perilaku, pengamat (ganjil, lebih dari satu), durasi dan waktu, alat pencatat.',
        'Catat juga perilaku positif dan potensi, bukan hanya kelemahan.',
        'Setelah intervensi, ukur ulang dan simpan catatan untuk evaluasi.',
        'Pelaksanaan dan pencatatan memiliki bobot terbesar (40%) dalam penilaian aksi nyata.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana program perubahan perilaku yang akan Anda jalankan di kelas. Setelah dilaksanakan, kembali ke sini dan tuliskan hasil evaluasinya.',
        isian: [
          'Apa target perilaku yang akan Anda amati (termasuk potensi atau kekuatan peserta didik), dan mengapa?',
          'Siapa saja pengamatnya, kapan dan berapa lama pengamatan dilakukan, serta alat pencatat apa yang dipakai?',
          'Intervensi apa yang akan Anda lakukan, bagaimana melibatkan orang tua, dan bagaimana Anda mengukur keberhasilannya?',
          'Refleksi setelah pelaksanaan: apakah ada perubahan perilaku? Apa hambatan dan apa yang akan Anda perbaiki?',
        ],
      },
      cek: [
        Q(
          'Mengapa jumlah pengamat perilaku sebaiknya ganjil?',
          [
            'Agar lebih mudah tercapai kesepakatan hasil pengamatan',
            'Agar pengamatan lebih cepat selesai',
            'Agar peserta didik tidak menyadari sedang diamati',
            'Agar tidak perlu memakai alat pencatat',
          ],
          'Buku ajar menyarankan jumlah ganjil supaya bisa terjadi kesepakatan.',
        ),
        Q(
          'Apa yang dilakukan guru setelah intervensi dijalankan?',
          [
            'Mengulangi pengukuran perilaku untuk melihat perubahan dan menyimpan catatannya',
            'Langsung menghentikan pengamatan karena intervensi pasti berhasil',
            'Memberikan hukuman bila perilaku belum berubah',
            'Menghapus catatan pengamatan sebelumnya',
          ],
          'Pengukuran diulang untuk melihat perubahan, dan hasilnya disimpan untuk evaluasi.',
        ),
        Q(
          'Selain kelemahan, apa yang dianjurkan buku ajar untuk dicatat dalam pengamatan perilaku?',
          [
            'Perilaku positif dan potensi peserta didik yang bisa dikembangkan',
            'Kesalahan orang tua peserta didik',
            'Nilai rapor semester sebelumnya saja',
            'Daftar pelanggaran teman sekelasnya',
          ],
          'Program intervensi mempertimbangkan potensi peserta didik, bukan hanya kelemahannya.',
        ),
      ],
      sumber: `${SUMBER} subbab 3.9, 3.10, dan 3.13`,
    },
  ],

  tes: [
    Q(
      'Seorang guru meminta peserta didik mencoba membuat formulir pendaftaran daring, lalu mendiskusikan kendala yang dialami, merumuskan prinsip desain formulir yang baik, dan memperbaiki formulirnya. Pola ini mencerminkan …',
      [
        'Siklus experiential learning Kolb: mengalami, refleksi, berpikir, melakukan',
        'Pembelajaran ceramah yang berpusat pada guru',
        'Penilaian sumatif di akhir semester',
        'Pola asuh otoritatif di rumah',
      ],
      'Urutan mencoba, mendiskusikan, merumuskan prinsip, dan memperbaiki sesuai empat tahap siklus Kolb.',
    ),
    Q(
      'Pernyataan yang paling sesuai dengan pandangan Kolb tentang belajar adalah …',
      [
        'Belajar adalah proses menyeluruh yang melibatkan pikiran, emosi, persepsi, dan perilaku',
        'Belajar hanya diukur dari nilai akhir',
        'Belajar terjadi bila peserta didik menerima informasi secara pasif',
        'Belajar tidak berkaitan dengan lingkungan',
      ],
      'Kolb memandang belajar sebagai proses, menyeluruh, dan transaksi dengan lingkungan.',
    ),
    Q(
      'Dalam experiential learning, mengapa orang tua dilibatkan?',
      [
        'Sebagai rekan fasilitator yang mendukung siklus belajar saat peserta didik di rumah',
        'Agar guru tidak perlu lagi merancang pembelajaran',
        'Untuk menggantikan peran guru BK',
        'Hanya untuk menerima laporan nilai',
      ],
      'Rancangan siklus dalam buku ajar melibatkan orang tua sebagai rekan fasilitator di rumah.',
    ),
    Q(
      'Peserta didik yang senang belajar langsung di lapangan, bekerja dengan orang lain, dan memadukan pengalaman konkret dengan eksperimen aktif memiliki gaya belajar …',
      ['Accommodating', 'Assimilating', 'Diverging', 'Converging'],
      'Accommodating = pengalaman konkret + eksperimentasi aktif.',
    ),
    Q(
      'Guru memberi pilihan tugas: membuat laporan analisis, membuat simulasi, atau bekerja kelompok di lapangan. Langkah ini paling tepat dijelaskan sebagai …',
      [
        'Variasi tugas sesuai gaya belajar untuk memotivasi peserta didik',
        'Cara mengurangi beban penilaian guru',
        'Penerapan pola asuh permisif di kelas',
        'Bentuk hukuman bagi peserta didik pasif',
      ],
      'Buku ajar menyebut variasi materi dan tugas sesuai gaya belajar dapat memotivasi peserta didik.',
    ),
    Q(
      'Kondisi ekonomi keluarga yang membuat orang tua sibuk mencari nafkah sehingga anak merasa kurang diperhatikan merupakan contoh pengaruh lapisan …',
      ['Eksosistem', 'Mikrosistem', 'Makrosistem', 'Mesosistem'],
      'Buku ajar mencontohkan kondisi ekonomi sebagai bagian eksosistem yang berpengaruh tidak langsung.',
    ),
    Q(
      'Perubahan belajar dari rumah selama pandemi yang memengaruhi perkembangan anak adalah contoh lapisan …',
      ['Kronosistem', 'Mikrosistem', 'Mesosistem', 'Eksosistem'],
      'Kronosistem berkaitan dengan perubahan dan transisi dalam dimensi waktu.',
    ),
    Q(
      'Langkah pertama dalam pengamatan dan pencatatan perilaku peserta didik adalah …',
      [
        'Menentukan target perilaku yang akan diamati',
        'Langsung memberi hukuman',
        'Memanggil orang tua ke sekolah',
        'Membeli kamera pengawas',
      ],
      'Target perilaku ditentukan lebih dulu agar pengamatan terfokus.',
    ),
    Q(
      'Data pencatatan menunjukkan perilaku melamun turun dari 5 kali menjadi 4 kali dengan durasi lebih pendek. Manfaat pencatatan yang tergambar di sini adalah …',
      [
        'Mengetahui apakah perilaku peserta didik mengalami perubahan',
        'Membuktikan peserta didik harus pindah kelas',
        'Menentukan nilai akhir mata pelajaran',
        'Menggantikan komunikasi dengan orang tua',
      ],
      'Pencatatan memungkinkan guru melihat perubahan perilaku dari waktu ke waktu.',
    ),
    Q(
      'Dalam indikator pengamatan role play, lima kompetensi sosial emosional yang diamati adalah …',
      [
        'Kesadaran diri, pengelolaan diri, kesadaran sosial, keterampilan berelasi, pengambilan keputusan yang bertanggung jawab',
        'Mengalami, refleksi, berpikir, melakukan, dan menilai',
        'Having, loving, being, health, dan safety',
        'Diverging, assimilating, converging, accommodating, dan adapting',
      ],
      'Kelima kompetensi tersebut tercantum dalam ruang lingkup kompetensi pembelajaran sosial emosional.',
    ),
  ],
};
