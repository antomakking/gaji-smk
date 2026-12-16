import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const BA = 'Buku Ajar Pembelajaran Sosial Emosional (PPG 2025), Topik 1';

export const TOPIK: Topik = {
  id: 'm4t1',
  judul: 'Pentingnya CASEL dan Pembelajaran Sosial Emosional',
  ringkas:
    'Mengenal pembelajaran sosial emosional (PSE) menurut kerangka CASEL: lima kompetensi sosial emosional, faktor yang mendukungnya, tiga cara menyampaikannya di sekolah, hingga menyusun dan mempraktikkan teknik PSE di mata pelajaran yang Anda ampu.',
  tujuan: [
    'Mengidentifikasi aspek-aspek dan faktor yang memengaruhi kompetensi sosial emosional dalam pembelajaran.',
    'Memaparkan konteks pembelajaran sosial emosional: tingkat pendidikan, tahap perkembangan, latar belakang budaya, dan kebutuhan peserta didik.',
    'Menyusun teknik pembelajaran sosial emosional dan memasukkannya ke dalam perencanaan pembelajaran.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm4t1s1',
      alur: 'mulai',
      judul: 'Mengenali Emosi Diri dan Relasi dengan Orang Lain',
      menit: 15,
      tujuan: [
        'Mengenali emosi yang muncul dalam diri saat menghadapi situasi sehari-hari dan situasi kelas.',
        'Menyadari mengapa kemampuan mengelola emosi penting bagi seorang guru.',
      ],
      pemantik: [
        'Apakah Anda menyadari emosi Anda pada kondisi atau situasi tertentu?',
        'Apa dampaknya bila Anda tidak dapat mengelola emosi ketika menghadapi tantangan di kelas?',
      ],
      bacaan: [
        p(
          'Sebelum mempelajari teori, topik ini mengajak Anda **berkaca dulu**. Guru setiap hari berelasi dengan banyak orang: peserta didik, rekan guru, orang tua. Dalam relasi itu selalu ada emosi, seperti senang, kesal, khawatir, atau kecewa. Cara guru mengenali dan mengelola emosinya akan terasa langsung oleh peserta didik. Karena itu, pembelajaran sosial emosional dimulai dari diri guru sendiri.',
        ),
        p(
          'Buku ajar membagi refleksi awal ini menjadi dua bagian. Jawablah dengan cermat dan jujur, karena pertanyaan yang satu berkaitan dengan pertanyaan berikutnya.',
        ),
        daftar(
          [
            'Apakah saya menyadari emosi saya pada situasi tertentu, misalnya saat berkonflik saya tahu bahwa saya sedang kesal atau marah?',
            'Apakah saya kesulitan mengelola emosi itu? Saat marah, apakah saya meledak-ledak atau bisa mengendalikannya?',
            'Pada situasi seperti apa saya paling sulit mengontrol emosi, dan perasaan apa saja yang muncul saat itu?',
            'Usaha apa yang saya lakukan untuk mengelola emosi (misalnya menahan diri atau mengalihkan perhatian ke kegiatan lain), dan apakah usaha itu efektif?',
            'Mengapa kita perlu mengelola emosi, khususnya dalam pergaulan sehari-hari?',
          ],
          'Bagian 1 – Mengidentifikasi emosi diri',
          true,
        ),
        daftar(
          [
            'Saat menjadi peserta didik dulu, seperti apa karakter guru yang baik menurut saya?',
            'Emosi seperti apa yang seharusnya ditampilkan seorang guru?',
            'Apakah saya bisa menjadi guru yang inspiratif dan menjadi teladan?',
            'Dengan kondisi peserta didik saat ini dan metode belajar yang beragam, tantangan apa yang akan saya hadapi, dan bagaimana menghadapinya?',
          ],
          'Bagian 2 – Relasi dengan orang lain dalam pembelajaran',
          true,
        ),
        tabel(
          ['Situasi di kelas', 'Pertanyaan untuk diri sendiri'],
          [
            ['Saat Anda menjelaskan, peserta didik sibuk dengan aktivitas lain (mengobrol, mengerjakan tugas mapel lain), atau saat belajar daring mereka tidak menyalakan kamera dan tidak merespons.', 'Bagaimana respons emosi saya? Apa yang saya rasakan?'],
            ['Anda bertanya, tetapi tidak ada yang menjawab, atau peserta didik menjawab sekenanya seperti "tidak tahu" atau "lupa".', 'Apa perasaan saya? Bagaimana saya mengontrolnya? Bagaimana bila situasinya justru sebaliknya, dan apa efeknya bagi saya?'],
          ],
          'Bagaimana Anda merespons situasi berikut?',
        ),
        kotak(
          'penting',
          'Refleksi ini bukan untuk menilai benar atau salah. Tujuannya agar Anda punya gambaran tentang apa yang akan dipelajari, lalu menuliskan harapan Anda terhadap materi pembelajaran sosial emosional ini.',
        ),
      ],
      poin: [
        'Pembelajaran sosial emosional dimulai dari guru yang mengenali emosinya sendiri.',
        'Refleksi mencakup dua sisi: emosi diri dan emosi saat berelasi dengan orang lain.',
        'Situasi kelas yang menantang (peserta didik tidak fokus atau tidak menjawab) memicu emosi yang perlu dikelola.',
        'Emosi guru yang tidak terkelola berdampak pada cara guru menghadapi tantangan mengajar.',
      ],
      tugas: {
        petunjuk:
          'Tuliskan refleksi Anda dengan jujur. Jawaban ini hanya untuk Anda dan akan membantu Anda membandingkan pemahaman sebelum dan sesudah belajar.',
        isian: [
          'Pada situasi seperti apa Anda paling sulit mengelola emosi? Perasaan apa saja yang muncul saat itu?',
          'Usaha apa yang biasanya Anda lakukan untuk mengelola emosi tersebut, dan seberapa efektif usaha itu?',
          'Bagaimana respons emosi Anda saat bertanya di kelas tetapi tidak ada peserta didik yang menjawab? Bagaimana Anda mengendalikannya?',
          'Apa harapan Anda dari belajar pembelajaran sosial emosional ini? Hal apa yang paling ingin Anda pelajari?',
        ],
      },
      cek: [
        Q(
          'Mengapa topik pembelajaran sosial emosional dibuka dengan refleksi emosi diri guru?',
          [
            'Karena cara guru mengenali dan mengelola emosinya memengaruhi relasinya dengan peserta didik.',
            'Karena guru wajib menyembunyikan semua emosinya di depan kelas.',
            'Karena refleksi menggantikan kebutuhan mempelajari konsep CASEL.',
            'Karena emosi guru tidak berhubungan dengan suasana belajar.',
          ],
          'Refleksi awal mengarahkan guru melihat pentingnya kompetensi sosial emosional bagi dirinya di lingkungan sekolah.',
        ),
        Q(
          'Dua bagian refleksi awal dalam buku ajar adalah ...',
          [
            'Mengidentifikasi emosi diri, dan emosi saat berelasi dengan orang lain dalam pembelajaran.',
            'Menilai nilai rapor, dan menilai kehadiran peserta didik.',
            'Menyusun RPP, dan merekam video mengajar.',
            'Mengukur kecerdasan akademik, dan menguji keterampilan teknologi.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 1.1`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm4t1s2',
      alur: 'konsep',
      judul: 'Pembelajaran Sosial Emosional dan Lima Kompetensi CASEL',
      menit: 20,
      tujuan: [
        'Menjelaskan pengertian dan tujuan pembelajaran sosial emosional.',
        'Menyebutkan lima kompetensi sosial emosional menurut CASEL beserta artinya.',
        'Menjelaskan faktor pendukung dan tiga cara penyampaian pembelajaran sosial emosional di sekolah.',
      ],
      pemantik: [
        'Apa fungsi pembelajaran sosial dan emosional secara umum?',
        'Mengapa guru perlu memahami dan menerapkannya?',
      ],
      bacaan: [
        p(
          'Menurut CASEL (casel.org), **pembelajaran sosial emosional** adalah proses membantu individu, baik anak maupun orang dewasa, mengembangkan kemampuan dasar untuk hidup dengan baik. Fokusnya bukan hanya pada diri sendiri atau keterampilan semata, tetapi juga pada relasi yang baik dengan orang lain dan lingkungan.',
        ),
        p(
          'Elias dkk. (1997) serta Elias dan Arnold (2006) menjelaskan bahwa belajar sosial emosional adalah proses belajar **mengenali dan mengelola emosi, menyelesaikan masalah, mengembangkan relasi sosial yang baik, berempati, membuat keputusan yang tepat, dan bertanggung jawab**. Konsep ini berkembang dari teori kecerdasan emosi Goleman dan kecerdasan majemuk (multiple intelligence) Gardner.',
        ),
        p(
          'Tujuannya bersifat **preventif dan promotif**. Preventif berarti mencegah masalah perilaku dengan meningkatkan kompetensi sosial emosional; promotif berarti meningkatkan kemampuan yang sudah ada.',
        ),
        tabel(
          ['Kompetensi (CASEL)', 'Artinya'],
          [
            ['a. Self-awareness (Kesadaran diri)', 'Kemampuan memahami emosi, pemikiran, dan nilai-nilai yang memengaruhi perilaku dalam berbagai situasi.'],
            ['b. Self-management (Manajemen diri)', 'Kemampuan mengatur emosi, pemikiran, dan perilaku secara efektif pada situasi yang berbeda.'],
            ['c. Responsible decision making (Pengambilan keputusan yang bertanggung jawab)', 'Membuat pilihan yang tepat dan konstruktif pada situasi tertentu.'],
            ['d. Social awareness (Kesadaran sosial)', 'Kemampuan memahami perspektif yang berbeda, termasuk berempati terhadap kondisi individu dengan latar belakang yang berbeda.'],
            ['e. Relationship skills (Keterampilan sosial)', 'Kemampuan menjalin dan mempertahankan hubungan yang sehat dan efektif dengan individu dari latar belakang yang berbeda.'],
          ],
          'Lima kompetensi sosial emosional menurut CASEL',
        ),
        daftar(
          [
            'Manajemen kelas oleh guru.',
            'Lingkungan sekolah yang kondusif.',
            'Orang tua atau pihak lain yang mengasuh anak dan peduli pada pendidikannya di sekolah.',
            'Komunitas sekolah yang mendukung sekolah sehat, damai, dan sejahtera.',
          ],
          'Faktor pendukung suasana belajar yang menyenangkan (kerangka CASEL)',
        ),
        p(
          'Pembelajaran sosial emosional dilakukan **secara kolaboratif oleh komunitas sekolah**, dengan fokus pada kesejahteraan peserta didik. Ada tiga cara menyampaikannya:',
        ),
        daftar(
          [
            '**Rutin** – pada waktu atau kondisi yang ditentukan, biasanya di luar jam belajar akademik.',
            '**Terintegrasi dalam mata pelajaran** – misalnya diskusi kasus, kerja kelompok, atau bermain peran (role play).',
            '**Budaya sekolah** – kebiasaan bersama, misalnya menyelesaikan masalah dengan damai dan menghargai pendapat orang lain.',
          ],
          undefined,
          true,
        ),
      ],
      poin: [
        'PSE membantu anak dan orang dewasa mengembangkan kemampuan dasar untuk hidup dengan baik, termasuk relasi dengan orang lain.',
        'Tujuan PSE: preventif (mencegah masalah perilaku) dan promotif (peningkatan).',
        'Lima kompetensi CASEL: kesadaran diri, manajemen diri, pengambilan keputusan yang bertanggung jawab, kesadaran sosial, keterampilan sosial.',
        'Faktor pendukung: manajemen kelas, sekolah kondusif, orang tua/pengasuh yang peduli, dan komunitas sekolah.',
        'PSE disampaikan secara rutin, terintegrasi dalam mapel, dan menjadi budaya sekolah.',
      ],
      tugas: {
        petunjuk: 'Jawablah untuk memperdalam pemahaman Anda tentang konsep CASEL.',
        isian: [
          'Dengan kata-kata Anda sendiri, apa fungsi pembelajaran sosial emosional secara umum?',
          'Hal apa yang sudah Anda ketahui sebelumnya tentang lima kompetensi sosial emosional, dan hal baru apa yang Anda pelajari dari sesi ini?',
          'Apa kesimpulan Anda tentang pentingnya guru memahami dan menerapkan pembelajaran sosial emosional?',
        ],
      },
      cek: [
        Q(
          'Kompetensi "kemampuan mengatur emosi, pemikiran, dan perilaku secara efektif pada situasi yang berbeda" disebut ...',
          ['Self-management (Manajemen diri)', 'Self-awareness (Kesadaran diri)', 'Social awareness (Kesadaran sosial)', 'Relationship skills (Keterampilan sosial)'],
          'Kesadaran diri adalah memahami emosi; manajemen diri adalah mengaturnya.',
        ),
        Q(
          'Yang dimaksud tujuan preventif pembelajaran sosial emosional adalah ...',
          [
            'Mencegah masalah perilaku dengan meningkatkan kompetensi sosial emosional.',
            'Menghukum peserta didik yang melanggar aturan agar jera.',
            'Meningkatkan nilai ujian akademik semata.',
            'Memisahkan peserta didik bermasalah dari kelas.',
          ],
        ),
        Q(
          'Membiasakan seluruh warga sekolah menyelesaikan masalah dengan damai termasuk cara penyampaian PSE yang mana?',
          ['Menjadi budaya sekolah', 'Rutin di luar jam akademik', 'Terintegrasi dalam mata pelajaran', 'Layanan konseling individual'],
        ),
      ],
      sumber: `${BA}, subbab 1.2; dokumen pendukung "Konseptual Pembelajaran Sosial Emosional"`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm4t1s3',
      alur: 'kolaborasi',
      judul: 'Kompetensi Sosial Emosional dalam Pembelajaran: Kasus Butet',
      menit: 25,
      tujuan: [
        'Menganalisis bagaimana kompetensi sosial emosional guru memengaruhi pembelajaran melalui studi kasus.',
        'Memetakan teknik PSE berdasarkan ruang lingkup (rutin, terintegrasi, protokol/budaya) dan lima kompetensi.',
      ],
      pemantik: [
        'Apa kelebihan Anda dalam bekerja sama dengan orang lain, dan apa hambatannya?',
        'Bagaimana Anda bersinergi dengan rekan untuk menyusun teknik PSE bagi peserta didik?',
      ],
      bacaan: [
        p(
          'Pada ruang kolaborasi ini Anda mendiskusikan pentingnya kompetensi sosial emosional (KSE) pada guru, ciri guru dengan KSE yang baik, pengaruh KSE terhadap pembelajaran, serta tantangan mendidik peserta didik masa kini. Diskusi idealnya dilakukan bersama dua atau tiga rekan guru, dengan sikap terbuka dan saling menanggapi pendapat.',
        ),
        kotak(
          'kutipan',
          '"Tujuan dari argumentasi atau diskusi, bukanlah kemenangan, melainkan kemajuan." – Joseph Joubert',
        ),
        p(
          '**Latar kasus.** Butet adalah guru baru lulusan sarjana pendidikan yang cinta belajar dan bervisi agar semua anak Indonesia mendapat pendidikan layak. Ia bersemangat menyiapkan materi, tetapi sulit bersosialisasi, sulit mencairkan suasana kelas, sering cemas akan respons peserta didik, dan merasa sukar mengatur prioritas karena semua terasa penting dan mendesak.',
        ),
        tabel(
          ['Kasus', 'Ringkasan kejadian'],
          [
            ['1 – Hari pertama', 'Butet menjadi wali kelas yang dikenal sulit diatur. Saat masuk kelas, seember air jatuh menimpanya dan seisi kelas tertawa. Wajahnya memerah, ingin berteriak tetapi tidak mampu, lalu ia hanya duduk mengeringkan diri.'],
            ['2 – Dua bulan kemudian', 'Lima peserta didik tidak pernah mengumpulkan tugas dan mengabaikan teguran. Butet khawatir hasil evaluasi terpengaruh, mencoba mendekati mereka, tetapi diabaikan. Ia bingung dan merasa tidak berdaya.'],
            ['3 – Akhir semester', 'Butet sering berteriak agar diperhatikan lalu merasa bersalah. Ia memberi tugas berharap ada yang bertanya, tetapi tidak ada yang bertanya. Ia merasa diabaikan dan semakin tidak berdaya.'],
          ],
          'Tiga kasus Butet',
        ),
        p(
          'Untuk tiap kasus, jawab dua hal: **(a)** apa masalah yang dihadapi Butet, dan **(b)** bagaimana penerapan kompetensi sosial emosional untuk masalah tersebut. Coba kaitkan dengan lima kompetensi CASEL, misalnya: apakah Butet mengenali emosinya (kesadaran diri), bagaimana ia mengelolanya (manajemen diri), apakah ia memahami sudut pandang peserta didik (kesadaran sosial), dan keputusan apa yang lebih konstruktif.',
        ),
        p(
          '**Diskusi lanjutan: peta ruang lingkup CASEL.** Bersama rekan, susun teknik PSE untuk setiap kompetensi di tiga ruang lingkup: **rutin** (waktu khusus di luar kegiatan akademik), **terintegrasi dalam mata pelajaran**, dan **protokol** (budaya atau tata tertib). Untuk setiap teknik, tuliskan empat hal:',
        ),
        daftar(
          [
            'Nama teknik.',
            'Apa yang dilakukan guru.',
            'Apa yang dikatakan guru kepada peserta didik (sesuai karakteristik jenjangnya).',
            'Tujuan teknik tersebut.',
          ],
          undefined,
          true,
        ),
        p(
          'Dalam tabel buku ajar, kompetensi diberi fokus: kesadaran diri – pengenalan emosi; pengelolaan diri – mengelola emosi dan fokus; kesadaran sosial – keterampilan berempati; keterampilan berhubungan sosial – daya lenting (resiliensi); dan pengambilan keputusan yang bertanggung jawab.',
        ),
      ],
      poin: [
        'KSE guru memengaruhi suasana kelas dan respons peserta didik.',
        'Kasus Butet menunjukkan tantangan guru baru: cemas, merasa tidak berdaya, dan berteriak untuk mendapat perhatian.',
        'Analisis kasus: tentukan masalahnya, lalu terapkan lima kompetensi sosial emosional.',
        'Teknik PSE dipetakan di tiga ruang lingkup: rutin, terintegrasi dalam mapel, dan protokol/budaya.',
        'Setiap teknik memuat: teknik, tindakan guru, kalimat guru kepada peserta didik, dan tujuan.',
      ],
      tugas: {
        petunjuk:
          'Kerjakan sendiri, lalu sebaiknya diskusikan dengan rekan guru di sekolah dan perbaiki jawaban Anda.',
        isian: [
          'Kasus 1: Apa masalah utama Butet, dan kompetensi sosial emosional apa yang perlu ia terapkan saat itu juga?',
          'Kasus 2 dan 3: Apa saran Anda agar Butet tidak lagi merasa tidak berdaya dan tidak perlu berteriak untuk mendapat perhatian?',
          'Pilih satu kompetensi CASEL dan satu ruang lingkup (rutin, terintegrasi, atau protokol). Tuliskan tekniknya, apa yang dilakukan guru, apa yang dikatakan kepada peserta didik, dan tujuannya.',
          'Refleksi: satu hal yang ingin Anda coba terapkan di kelas dari diskusi ini, dan alasannya.',
        ],
      },
      cek: [
        Q(
          'Pada Kasus 3, Butet sering berteriak agar diperhatikan lalu merasa bersalah. Kompetensi yang paling perlu ia kembangkan adalah ...',
          ['Manajemen diri', 'Keterampilan teknologi', 'Penguasaan materi pelajaran', 'Kemampuan administrasi kelas'],
          'Mengatur emosi dan perilaku secara efektif adalah inti manajemen diri.',
        ),
        Q(
          'Tiga ruang lingkup dalam tabel pemetaan teknik PSE adalah ...',
          [
            'Rutin, terintegrasi dalam mata pelajaran, dan protokol (budaya atau tata tertib).',
            'Pendahuluan, inti, dan penutup.',
            'Kognitif, afektif, dan psikomotor.',
            'Harian, mingguan, dan semesteran.',
          ],
        ),
        Q(
          'Menurut buku ajar, sikap dasar yang diharapkan dalam diskusi kelompok adalah ...',
          ['Sikap terbuka dan menanggapi pendapat rekan', 'Berusaha memenangkan argumen', 'Diam agar tidak terjadi perbedaan', 'Menyerahkan keputusan kepada satu orang'],
        ),
      ],
      sumber: `${BA}, subbab 1.3`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm4t1s4',
      alur: 'demonstrasi',
      judul: 'Menerapkan Pembelajaran Sosial Emosional di Mata Pelajaran',
      menit: 25,
      tujuan: [
        'Menjelaskan pentingnya mempertimbangkan kondisi peserta didik dalam PSE.',
        'Menyusun teknik PSE untuk mata pelajaran yang diampu mengikuti empat langkah.',
      ],
      pemantik: [
        'Mengapa penting mempertimbangkan kondisi peserta didik (termasuk kondisi psikologis dan latar belakang budaya) dalam pembelajaran sosial emosional?',
        'Bagaimana guru dapat mengembangkan lingkungan belajar yang kondusif?',
        'Apakah saya mampu menyusun teknik untuk menerapkan PSE pada mata pelajaran yang saya ampu?',
      ],
      bacaan: [
        p(
          'Setelah memahami konsep dan memetakan teknik bersama rekan, kini saatnya Anda **mendemonstrasikan** penerapan kompetensi sosial emosional di pembelajaran Anda sendiri. Rancangan yang Anda buat dikaitkan dengan karakteristik peserta didik dan dimasukkan ke dalam perencanaan pembelajaran (RPP/modul ajar) atau perencanaan layanan BK.',
        ),
        p(
          'Mengapa kondisi peserta didik harus dipertimbangkan? Karena konteks PSE berbeda-beda menurut **tingkat pendidikan, tahap perkembangan, latar belakang budaya, dan kebutuhan** peserta didik. Teknik yang cocok untuk satu kelas belum tentu cocok untuk kelas lain. Lingkungan belajar yang kondusif juga sejalan dengan faktor pendukung CASEL: manajemen kelas oleh guru, sekolah yang kondusif, dukungan orang tua, dan komunitas sekolah.',
        ),
        daftar(
          [
            '**Tentukan teknik** yang dapat mengembangkan kompetensi sosial emosional pilihan Anda, sesuai jawaban atas pertanyaan esensial dan tujuan pembelajaran mapel. Lihat kembali hasil ruang kolaborasi.',
            '**Tuliskan detail teknik** sesuai tabel pemetaan (teknik, apa yang dilakukan guru, apa yang dikatakan, tujuan). Lengkapi dengan bahan pendukung seperti topik diskusi, artikel, skenario, atau kasus.',
            '**Siapkan perangkat dokumentasi** kinerja peserta didik saat teknik dijalankan, misalnya lembar refleksi diri, lembar observasi, atau daftar periksa.',
            '**Masukkan teknik** tersebut ke dalam salah satu modul ajar/RPP mata pelajaran yang Anda ampu.',
          ],
          'Empat langkah menyusun teknik PSE di mata pelajaran',
          true,
        ),
        kotak(
          'contoh',
          'Mapel produktif RPL, materi kerja tim membuat aplikasi sederhana. Kompetensi: keterampilan sosial. Teknik: setiap kelompok menyepakati aturan diskusi lalu menutup sesi dengan putaran "satu apresiasi untuk teman". Yang dilakukan guru: memantau dan mencontohkan cara memberi masukan yang sopan. Yang dikatakan: "Sebelum menilai kode teman, sebutkan dulu satu hal yang sudah bagus." Tujuan: membiasakan relasi kerja yang sehat. Dokumentasi: lembar observasi kerja sama kelompok.',
          'Ilustrasi untuk konteks SMK (bukan isi buku ajar)',
        ),
        kotak(
          'contoh',
          'Mapel Bisnis Digital, materi layanan pelanggan daring. Kompetensi: kesadaran sosial. Teknik: bermain peran menanggapi keluhan pelanggan. Yang dikatakan guru: "Coba bayangkan perasaan pelanggan yang pesanannya terlambat." Dokumentasi: lembar refleksi diri peserta didik setelah bermain peran.',
          'Ilustrasi lain',
        ),
        kotak(
          'penting',
          'Teknik PSE yang baik terhubung dengan tujuan pembelajaran mapel, bukan kegiatan tempelan. Perangkat dokumentasi membantu Anda melihat apakah teknik itu benar-benar berdampak pada peserta didik.',
        ),
      ],
      poin: [
        'Konteks PSE dipengaruhi tingkat pendidikan, tahap perkembangan, latar budaya, dan kebutuhan peserta didik.',
        'Langkah 1: tentukan teknik sesuai kompetensi dan tujuan pembelajaran.',
        'Langkah 2: tuliskan detail teknik beserta bahan pendukung.',
        'Langkah 3: siapkan perangkat dokumentasi (refleksi diri, observasi, daftar periksa).',
        'Langkah 4: masukkan teknik ke dalam modul ajar/RPP.',
      ],
      tugas: {
        petunjuk:
          'Rancang satu teknik PSE untuk satu materi di mata pelajaran yang Anda ampu, mengikuti empat langkah di atas.',
        isian: [
          'Mata pelajaran, materi, dan kompetensi sosial emosional yang Anda pilih. Mengapa kompetensi itu penting bagi peserta didik Anda?',
          'Detail teknik: apa yang Anda lakukan, apa yang Anda katakan kepada peserta didik, dan apa tujuannya.',
          'Perangkat dokumentasi yang akan Anda gunakan dan apa yang akan Anda amati.',
          'Di bagian mana dari modul ajar/RPP teknik ini akan Anda masukkan?',
        ],
      },
      cek: [
        Q(
          'Langkah ketiga dalam menyusun teknik PSE di mata pelajaran adalah ...',
          [
            'Menyiapkan perangkat untuk mendokumentasikan kinerja peserta didik saat teknik dilakukan.',
            'Merekam video pembelajaran berdurasi panjang.',
            'Menghapus tujuan pembelajaran mapel agar fokus pada emosi.',
            'Meminta orang tua menyusun teknik pembelajaran.',
          ],
        ),
        Q(
          'Contoh perangkat dokumentasi yang disebut buku ajar adalah ...',
          ['Lembar refleksi diri, lembar observasi, dan daftar periksa', 'Daftar hadir dan jurnal keuangan', 'Kartu ujian dan rapor', 'Surat peringatan dan buku pelanggaran'],
        ),
      ],
      sumber: `${BA}, subbab 1.4`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm4t1s5',
      alur: 'elaborasi',
      judul: 'Kajian Reflektif CASEL',
      menit: 15,
      tujuan: [
        'Mengidentifikasi bagian materi yang masih menantang dan kesulitan yang mungkin dihadapi saat menerapkan PSE.',
        'Merevisi rancangan pembelajaran berdasarkan pemahaman baru tentang PSE.',
      ],
      pemantik: [
        'Hal apa yang masih menantang atau sulit Anda pahami dari materi ini?',
        'Bagaimana pemahaman tentang pembelajaran sosial emosional tercermin dalam revisi modul ajar/RPP Anda?',
      ],
      bacaan: [
        p(
          'Pada tahap elaborasi, Anda menyusun pertanyaan sendiri tentang CASEL dan kompetensi sosial emosional, mendiskusikannya, lalu merenungkan apakah hasil diskusi itu **memperkuat atau memperdalam praktik** PSE di sekolah. Buku ajar menyarankan agar kesulitan didiskusikan dengan guru pamong, dosen, atau instruktur. Di sekolah, Anda dapat berdiskusi dengan rekan guru senior, wakil kepala sekolah bidang kurikulum, atau guru BK.',
        ),
        p(
          'Agar refleksi terarah, gunakan kembali kerangka yang sudah Anda pelajari sebagai **alat periksa**:',
        ),
        tabel(
          ['Pertanyaan periksa', 'Yang dicek'],
          [
            ['Apakah kelima kompetensi sudah tersentuh?', 'Kesadaran diri, manajemen diri, pengambilan keputusan yang bertanggung jawab, kesadaran sosial, keterampilan sosial.'],
            ['Apakah ketiga cara penyampaian sudah dipertimbangkan?', 'Rutin, terintegrasi dalam mapel, dan budaya/protokol sekolah.'],
            ['Apakah faktor pendukung sudah diperhitungkan?', 'Manajemen kelas, lingkungan sekolah, orang tua/pengasuh, komunitas sekolah.'],
            ['Apakah konteks peserta didik sudah diperhatikan?', 'Tingkat pendidikan, tahap perkembangan, latar budaya, kebutuhan.'],
          ],
          'Alat periksa rancangan PSE',
        ),
        p(
          'Ingat pula bahwa tujuan PSE adalah **preventif dan promotif**. Saat merevisi rancangan, tanyakan: apakah kegiatan ini membantu mencegah masalah perilaku, sekaligus meningkatkan kemampuan sosial emosional peserta didik? Rancangan yang hanya bereaksi saat ada masalah belum memanfaatkan sisi promotif PSE.',
        ),
        p(
          'Langkah praktis yang disarankan buku ajar: ambil contoh modul ajar/RPP yang sudah pernah Anda buat, lalu coba revisi dengan memasukkan pemahaman PSE. Catat hasil evaluasi dan perenungan Anda dalam jurnal refleksi.',
        ),
        kotak(
          'kasus',
          'Seorang guru menulis teknik "diskusi kelompok" di RPP, tetapi tidak menjelaskan apa yang akan ia katakan kepada peserta didik dan tidak menyiapkan lembar observasi. Saat diperiksa dengan tabel di atas, ia sadar tekniknya belum jelas tujuannya dan belum bisa dievaluasi. Apa yang perlu ia tambahkan?',
          'Coba analisis',
        ),
      ],
      poin: [
        'Elaborasi = menyusun pertanyaan, berdiskusi, lalu merefleksikan apakah praktik PSE makin kuat.',
        'Diskusikan kesulitan dengan pihak yang lebih berpengalaman.',
        'Gunakan lima kompetensi, tiga cara penyampaian, faktor pendukung, dan konteks peserta didik sebagai alat periksa.',
        'Revisi rancangan agar memuat sisi preventif dan promotif PSE.',
      ],
      tugas: {
        petunjuk: 'Isi jurnal refleksi berikut. Bila memungkinkan, diskusikan dengan rekan guru atau guru BK di sekolah.',
        isian: [
          'Bagian materi apa yang masih menantang atau sulit Anda pahami? Kesulitan apa yang mungkin Anda alami saat menerapkannya?',
          'Tuliskan satu pertanyaan tentang CASEL yang ingin Anda diskusikan dengan rekan, beserta jawaban sementara Anda.',
          'Setelah memeriksa rancangan Anda dengan alat periksa, bagian apa yang perlu direvisi dan bagaimana revisinya?',
        ],
      },
      cek: [
        Q(
          'Kegiatan utama pada kajian reflektif CASEL adalah ...',
          [
            'Menyusun pertanyaan, berdiskusi, lalu merefleksikan apakah hasilnya memperdalam praktik PSE.',
            'Menghafal definisi lima kompetensi tanpa diskusi.',
            'Mengerjakan ujian tertulis akhir.',
            'Menilai peserta didik dengan angka.',
          ],
        ),
        Q(
          'Sisi promotif PSE berarti ...',
          [
            'Meningkatkan kemampuan sosial emosional, tidak hanya mencegah masalah.',
            'Mempromosikan sekolah kepada calon peserta didik.',
            'Memberikan hadiah kepada peserta didik berprestasi.',
            'Menindak peserta didik yang melanggar tata tertib.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 1.6 (dengan rujukan subbab 1.2)`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm4t1s6',
      alur: 'koneksi',
      judul: 'Integrasi CASEL dalam Mata Pelajaran',
      menit: 15,
      tujuan: [
        'Menghubungkan PSE dengan materi lain dalam mewujudkan pembelajaran yang berpihak pada peserta didik.',
        'Membuat sintesis keterkaitan materi dalam bentuk peta konsep, artikel, atau infografis.',
      ],
      bacaan: [
        p(
          'Koneksi antar materi adalah ruang untuk menghubungkan apa yang baru Anda pelajari dengan materi sebelumnya. Pertanyaan kuncinya: **apa hubungan pembelajaran sosial emosional dengan materi-materi sebelumnya dalam mewujudkan pembelajaran yang berpihak pada peserta didik?**',
        ),
        p(
          'Buku ajar meminta Anda membuat sintesis dalam bentuk yang Anda pilih sendiri: **peta konsep/peta pikiran (mind map), artikel, atau infografis**. Gunakan sumber daya yang Anda miliki dan jangan ragu menggali referensi sebanyak mungkin untuk berkreasi.',
        ),
        p(
          'Kerangka CASEL sendiri sudah menunjukkan bahwa PSE tidak berdiri sendiri. Kelima kompetensi dikaitkan dengan lingkungan sekolah dan masyarakat: kelas yang dikelola guru, sekolah yang kondusif, orang tua atau pengasuh, dan komunitas sekolah. Artinya, PSE terhubung dengan cara guru mengelola kelas, budaya sekolah, kerja sama dengan orang tua, dan kehidupan masyarakat.',
        ),
        daftar(
          [
            '**Dengan perencanaan pembelajaran** – teknik PSE dimasukkan ke dalam modul ajar/RPP, bukan kegiatan terpisah.',
            '**Dengan pengelolaan kelas** – manajemen kelas oleh guru adalah salah satu faktor pendukung PSE.',
            '**Dengan budaya sekolah** – kebiasaan menyelesaikan masalah dengan damai dan menghargai pendapat adalah bentuk PSE sebagai budaya.',
            '**Dengan peran keluarga** – orang tua atau pengasuh yang peduli ikut mendukung kompetensi sosial emosional anak.',
            '**Dengan topik berikutnya** – peran guru sebagai teladan (Topik 2) menunjukkan bahwa PSE juga menuntut guru mempraktikkan kompetensi itu sendiri.',
          ],
          'Titik-titik koneksi yang dapat Anda kembangkan',
        ),
        kotak(
          'contoh',
          'Sebuah peta pikiran sederhana: di tengah tertulis "PSE di kelas RPL". Cabang pertama: lima kompetensi CASEL. Cabang kedua: tiga cara penyampaian (rutin, terintegrasi, budaya). Cabang ketiga: materi lain yang terkait, misalnya perencanaan pembelajaran, asesmen, dan pengelolaan kelas. Setiap cabang diberi satu contoh kegiatan nyata.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        p(
          'Sintesis yang baik tidak sekadar mendaftar nama materi, tetapi menjelaskan **bagaimana** satu materi memperkuat materi lain demi kepentingan peserta didik.',
        ),
      ],
      poin: [
        'Koneksi antar materi menghubungkan PSE dengan materi sebelumnya demi pembelajaran yang berpihak pada peserta didik.',
        'Bentuk sintesis: peta konsep/mind map, artikel, atau infografis.',
        'Kerangka CASEL mengaitkan lima kompetensi dengan kelas, sekolah, keluarga/pengasuh, dan komunitas.',
        'Sintesis yang baik menjelaskan hubungan, bukan hanya daftar materi.',
      ],
      tugas: {
        petunjuk: 'Buat rancangan sintesis Anda secara tertulis. Anda boleh menggambarnya di kertas lalu menuliskan uraiannya di sini.',
        isian: [
          'Bentuk sintesis apa yang Anda pilih (peta konsep, artikel, atau infografis) dan apa judul/topik tengahnya?',
          'Tuliskan tiga hubungan antara PSE dan materi lain yang pernah Anda pelajari, beserta penjelasannya.',
        ],
      },
      cek: [
        Q(
          'Bentuk sintesis koneksi antar materi yang disarankan buku ajar adalah ...',
          ['Peta konsep/peta pikiran, artikel, atau infografis', 'Soal pilihan ganda', 'Daftar hadir peserta didik', 'Laporan keuangan kelas'],
        ),
        Q(
          'Pertanyaan kunci pada koneksi antar materi Topik 1 berkaitan dengan ...',
          [
            'Hubungan PSE dengan materi sebelumnya dalam mewujudkan pembelajaran yang berpihak pada peserta didik.',
            'Cara meningkatkan nilai ujian nasional.',
            'Teknik membuat soal ujian yang sulit.',
            'Prosedur administrasi kepegawaian guru.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 1.5`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm4t1s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Mempraktikkan Pembelajaran Sosial Emosional',
      menit: 20,
      tujuan: [
        'Merevisi dan mempraktikkan rancangan pembelajaran yang memuat teknik PSE.',
        'Mendokumentasikan dan merefleksikan praktik PSE di kelas.',
      ],
      bacaan: [
        p(
          'Aksi nyata adalah saat Anda membawa rancangan dari tahap demonstrasi kontekstual ke kelas sungguhan. Buku ajar menyebut empat kegiatan utama: **merevisi** rancangan, **mempraktikkan**, **merekam/mendokumentasikan**, dan **bermain peran** tentang kasus di sekolah serta bagaimana kompetensi sosial emosional berperan.',
        ),
        daftar(
          [
            'Revisi modul ajar/RPP (atau rencana layanan BK) yang Anda buat di sesi demonstrasi, berdasarkan masukan yang Anda terima, misalnya dari rekan atau pimpinan.',
            'Praktikkan rancangan tersebut di kelas.',
            'Rekam bagian pembelajaran yang menunjukkan praktik kompetensi sosial emosional. Tidak perlu merekam seluruh pelajaran; buku ajar membatasi video tidak lebih dari 5 menit.',
            'Bila merekam di kelas tatap muka, letakkan kamera (misalnya dengan tripod) di belakang kelas dan pastikan wajah peserta didik tidak terekam.',
            'Lakukan bermain peran bersama rekan tentang kasus yang terjadi di sekolah dan bagaimana kompetensi sosial emosional berperan di dalamnya.',
          ],
          'Prosedur aksi nyata',
          true,
        ),
        kotak(
          'penting',
          'Menjaga privasi peserta didik adalah bagian dari PSE itu sendiri. Rekam sudut yang memperlihatkan praktik guru, bukan wajah peserta didik.',
        ),
        p(
          'Agar aksi nyata bisa dievaluasi, tentukan sejak awal **indikator keberhasilan**. Gunakan perangkat dokumentasi yang sudah Anda siapkan (lembar observasi, refleksi diri peserta didik, atau daftar periksa) untuk melihat perubahan, misalnya peserta didik makin mampu menyebut perasaannya, makin tenang saat berdiskusi, atau makin menghargai pendapat teman.',
        ),
        kotak(
          'contoh',
          'Guru Bisnis Digital menjalankan teknik "cek emosi" dua menit di awal pelajaran selama dua minggu. Indikator: jumlah peserta didik yang dapat menyebut perasaannya dengan kata yang tepat bertambah, tercatat di lembar observasi. Di akhir, guru menulis refleksi: apa yang berhasil, apa yang perlu diubah.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        p(
          'Setelah praktik, renungkan: kompetensi mana yang paling terlihat berkembang, apa yang sulit, dan bagaimana Anda sendiri mengelola emosi selama praktik. Hasil refleksi ini menjadi bahan perbaikan rancangan berikutnya.',
        ),
      ],
      poin: [
        'Aksi nyata: revisi rancangan, praktikkan, dokumentasikan, dan bermain peran tentang kasus sekolah.',
        'Rekaman cukup bagian praktik PSE, maksimal sekitar 5 menit.',
        'Wajah peserta didik tidak boleh terekam.',
        'Tentukan indikator keberhasilan dan gunakan perangkat dokumentasi.',
        'Refleksi setelah praktik menjadi dasar perbaikan berikutnya.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana aksi nyata Anda. Setelah dijalankan, kembali ke sesi ini dan lengkapi bagian refleksi.',
        isian: [
          'Apa yang akan Anda lakukan? (mapel, kelas, materi, teknik PSE, dan kompetensi yang dikembangkan)',
          'Kapan dan bagaimana Anda melaksanakannya, termasuk cara mendokumentasikannya tanpa merekam wajah peserta didik?',
          'Bagaimana Anda mengukur keberhasilannya? Tuliskan indikator dan perangkat yang Anda gunakan.',
          'Refleksi setelah pelaksanaan: apa yang berhasil, apa yang sulit, dan apa yang akan Anda perbaiki?',
        ],
      },
      cek: [
        Q(
          'Menurut buku ajar, saat merekam pembelajaran tatap muka hal yang harus dipastikan adalah ...',
          [
            'Wajah peserta didik tidak terekam dalam video.',
            'Seluruh pelajaran direkam dari awal hingga akhir.',
            'Kamera diarahkan ke wajah setiap peserta didik.',
            'Video diunggah ke media sosial sekolah.',
          ],
        ),
        Q(
          'Bagian yang perlu direkam pada aksi nyata adalah ...',
          [
            'Bagian yang menunjukkan saat guru mempraktikkan pembelajaran kompetensi sosial emosional.',
            'Seluruh kegiatan sekolah selama satu hari.',
            'Hanya bagian ketika guru menulis di papan.',
            'Kegiatan istirahat peserta didik.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 1.7`,
    },
  ],
  tes: [
    Q(
      'Menurut CASEL, pembelajaran sosial emosional adalah ...',
      [
        'Proses membantu individu (anak dan dewasa) mengembangkan kemampuan dasar untuk hidup dengan baik, termasuk relasi dengan orang lain dan lingkungan.',
        'Program khusus bagi peserta didik yang bermasalah perilaku saja.',
        'Mata pelajaran tambahan yang diujikan secara nasional.',
        'Pelatihan keterampilan teknis untuk dunia kerja.',
      ],
      'Definisi CASEL menekankan kemampuan dasar hidup dengan baik, termasuk relasi.',
    ),
    Q(
      'Pembelajaran sosial emosional merupakan pengembangan dari ...',
      [
        'Teori kecerdasan emosi Goleman dan kecerdasan majemuk Gardner.',
        'Teori behaviorisme dan sistem hukuman.',
        'Kurikulum vokasi dan teaching factory.',
        'Teori manajemen keuangan sekolah.',
      ],
    ),
    Q(
      'Seorang peserta didik mampu memahami bahwa temannya dari daerah lain punya kebiasaan berbeda dan ikut merasakan kesulitannya beradaptasi. Kompetensi ini adalah ...',
      ['Kesadaran sosial', 'Manajemen diri', 'Kesadaran diri', 'Pengambilan keputusan yang bertanggung jawab'],
      'Kesadaran sosial: memahami perspektif berbeda dan berempati terhadap latar belakang berbeda.',
    ),
    Q(
      'Peserta didik memilih menyelesaikan perselisihan dengan cara yang tepat dan konstruktif setelah menimbang akibatnya. Ini mencerminkan ...',
      ['Pengambilan keputusan yang bertanggung jawab', 'Kesadaran diri', 'Keterampilan sosial', 'Kesadaran sosial'],
    ),
    Q(
      'Mana yang BUKAN termasuk faktor pendukung suasana belajar dalam kerangka CASEL?',
      [
        'Jumlah tugas rumah yang sebanyak-banyaknya.',
        'Manajemen kelas oleh guru.',
        'Lingkungan sekolah yang kondusif.',
        'Orang tua atau pengasuh yang peduli pada pendidikan anak.',
      ],
      'Faktor pendukung: manajemen kelas, sekolah kondusif, orang tua/pengasuh, komunitas sekolah.',
    ),
    Q(
      'Guru mengajak peserta didik bermain peran tentang konflik dalam tim saat pelajaran produktif. Ini contoh PSE yang disampaikan secara ...',
      ['Terintegrasi dalam mata pelajaran', 'Rutin di luar jam akademik', 'Budaya sekolah', 'Layanan administrasi'],
    ),
    Q(
      'Dalam tabel pemetaan teknik PSE, setiap teknik perlu dilengkapi dengan ...',
      [
        'Apa yang dilakukan guru, apa yang dikatakan kepada peserta didik, dan tujuannya.',
        'Jumlah nilai dan bobot ujian.',
        'Daftar hadir dan tanda tangan orang tua.',
        'Anggaran biaya kegiatan.',
      ],
    ),
    Q(
      'Mengapa kondisi peserta didik perlu dipertimbangkan dalam PSE?',
      [
        'Karena konteks PSE dipengaruhi tingkat pendidikan, tahap perkembangan, latar budaya, dan kebutuhan peserta didik.',
        'Karena semua peserta didik harus diperlakukan dengan teknik yang persis sama.',
        'Karena PSE hanya berlaku untuk peserta didik usia dini.',
        'Karena kondisi peserta didik menentukan nilai akhir mata pelajaran.',
      ],
    ),
    Q(
      'Seorang guru menyadari dirinya mudah kesal ketika pertanyaannya tidak dijawab, dan memahami bahwa rasa kesal itu memengaruhi nada bicaranya. Kompetensi yang sedang ia tunjukkan adalah ...',
      ['Kesadaran diri', 'Keterampilan sosial', 'Kesadaran sosial', 'Pengambilan keputusan yang bertanggung jawab'],
      'Memahami emosi dan pengaruhnya pada perilaku adalah kesadaran diri.',
    ),
    Q(
      'Saat mendokumentasikan praktik PSE di kelas tatap muka, langkah yang sesuai buku ajar adalah ...',
      [
        'Merekam bagian praktik PSE secara singkat tanpa memperlihatkan wajah peserta didik.',
        'Merekam seluruh pelajaran dan menampilkan wajah setiap peserta didik.',
        'Tidak perlu dokumentasi apa pun karena PSE tidak dapat diamati.',
        'Meminta peserta didik merekam guru dengan ponsel masing-masing.',
      ],
    ),
  ],
};
