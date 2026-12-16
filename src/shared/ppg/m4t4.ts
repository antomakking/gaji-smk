import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Buku Ajar Pembelajaran Sosial Emosional (PPG 2025), Topik 4';

export const TOPIK: Topik = {
  id: 'm4t4',
  judul: 'School Well-Being',
  ringkas:
    'Sekolah yang sejahtera dan menyenangkan: empat dimensi school well-being (having, loving, being, health), kondisi sekolah yang membahagiakan, faktor yang memengaruhinya, empat tipe iklim ruang kelas, serta peran guru, peserta didik, dan orang tua dalam menciptakannya.',
  tujuan: [
    'Menunjukkan faktor-faktor yang dapat menciptakan school well-being.',
    'Menganalisis aspek school well-being dalam pembelajaran sosial emosional.',
    'Mengidentifikasi pihak-pihak yang terlibat dan menentukan peran masing-masing dalam menciptakan school well-being.',
  ],
  sesi: [
    // ───────────────────────── 1. MULAI DARI DIRI ─────────────────────────
    {
      id: 'm4t4s1',
      alur: 'mulai',
      judul: 'Pengantar School Well-Being',
      menit: 15,
      tujuan: [
        'Memahami arah topik: guru menciptakan sekolah yang sejahtera dan menyenangkan.',
        'Merefleksikan stres, tantangan, dan perasaan Anda terhadap sekolah dan profesi guru.',
      ],
      bacaan: [
        p(
          'Topik keempat membahas **school well-being**, yaitu kesejahteraan atau kebahagiaan di lingkungan sekolah. Fokusnya: bagaimana guru dapat ikut menciptakan **sekolah yang sejahtera dan menyenangkan**, baik bagi peserta didik maupun bagi guru sendiri.',
        ),
        p(
          'Mengapa dimulai dari diri guru? Karena guru juga bagian dari warga sekolah. Kesejahteraan guru akan memengaruhi cara guru berkomunikasi, menanggapi peserta didik, dan membangun suasana kelas. Guru yang tertekan sulit menghadirkan suasana belajar yang hangat.',
        ),
        daftar(
          [
            '**Stres atau tantangan** apa yang sering Anda hadapi di sekolah? Bedakan yang **internal** (dari dalam diri, misalnya kelelahan, rasa kurang percaya diri) dan **eksternal** (dari luar, misalnya beban tugas, kondisi kelas).',
            'Bagaimana selama ini Anda **menghadapi** keadaan atau tantangan tersebut?',
            'Bagaimana kondisi lingkungan sekolah yang pernah Anda rasakan, termasuk saat Anda dulu menjadi peserta didik? Menyenangkan, bersih, atau sebaliknya? Apa yang Anda rasakan?',
            'Bagaimana pandangan Anda tentang **profesi guru**? Apakah profesi ini membahagiakan bagi Anda, dan mengapa?',
          ],
          'Empat pertanyaan refleksi diri dari buku ajar',
          true,
        ),
        kotak(
          'penting',
          'Refleksi ini bukan untuk menilai diri secara keras, melainkan untuk mengenali kondisi diri. Kesadaran diri adalah langkah awal mengelola emosi, dan guru yang mampu mengelola emosinya akan lebih mudah menciptakan lingkungan belajar yang positif.',
          'Catatan',
        ),
        kotak(
          'contoh',
          'Seorang guru produktif menulis: stres internal saya adalah mudah cemas ketika praktikum tidak selesai tepat waktu; stres eksternal saya adalah laboratorium komputer yang sering bermasalah. Selama ini saya cenderung memendamnya. Saya ingin mulai membicarakannya dengan rekan dan menata ulang alur praktikum.',
          'Ilustrasi jawaban (bukan isi buku ajar)',
        ),
        p(
          'Simpan jawaban Anda. Pada sesi-sesi berikutnya, Anda akan melihat bahwa stres guru, kondisi sekolah, relasi sosial, dan kesehatan ternyata saling terkait dalam konsep school well-being.',
        ),
      ],
      poin: [
        'School well-being = kesejahteraan atau kebahagiaan di lingkungan sekolah.',
        'Guru adalah bagian dari warga sekolah; kesejahteraannya ikut menentukan suasana belajar.',
        'Kenali stres internal dan eksternal serta cara Anda menghadapinya.',
        'Refleksi tentang profesi guru membantu melihat apa yang membuat Anda bahagia atau tertekan.',
      ],
      tugas: {
        petunjuk: 'Jawablah dengan jujur berdasarkan pengalaman Anda. Jawaban ini hanya untuk catatan belajar Anda.',
        isian: [
          'Stres atau tantangan apa yang sering Anda hadapi di sekolah? Tuliskan yang internal dan yang eksternal.',
          'Bagaimana Anda menghadapi keadaan atau tantangan tersebut selama ini?',
          'Bagaimana kondisi lingkungan sekolah yang pernah Anda rasakan, dan apa perasaan Anda di sana?',
          'Apakah profesi guru membahagiakan bagi Anda? Mengapa?',
        ],
      },
      cek: [
        Q(
          'Fokus topik school well-being menurut buku ajar adalah …',
          [
            'Bagaimana guru dapat menciptakan sekolah yang sejahtera dan menyenangkan',
            'Bagaimana sekolah menaikkan peringkat akademik',
            'Bagaimana menambah jumlah peserta didik baru',
            'Bagaimana mengurangi jam pelajaran',
          ],
          'Buku ajar menyebut topik ini membahas cara guru menciptakan sekolah yang sejahtera dan menyenangkan.',
        ),
        Q(
          'Rasa kurang percaya diri yang dialami guru saat mengajar termasuk stres …',
          ['Internal', 'Eksternal', 'Struktural', 'Akademik peserta didik'],
          'Stres yang bersumber dari dalam diri disebut internal.',
        ),
      ],
      sumber: `${SUMBER} subbab 4.1`,
    },

    // ───────────────────────── 2. EKSPLORASI KONSEP ─────────────────────────
    {
      id: 'm4t4s2',
      alur: 'konsep',
      judul: 'Konsep dan Dimensi School Well-Being',
      menit: 20,
      tujuan: [
        'Menjelaskan pengertian school well-being.',
        'Menguraikan empat dimensi Konu dan Rimpela serta ciri sekolah yang membahagiakan menurut Hascher.',
      ],
      pemantik: ['Bagaimana kontribusi pembelajaran sosial emosional untuk menciptakan lingkungan sekolah yang positif?'],
      bacaan: [
        p(
          'Setiap orang mencari kebahagiaan dan keseimbangan hidup. Diener (1984) menjelaskan bahwa **well-being** (kesejahteraan) berdampak pada sikap dan emosi. Orang yang merasa sejahtera cenderung menunjukkan sikap dan emosi positif; sebaliknya, orang yang tidak bahagia dengan kondisinya cenderung cemas dan menunjukkan sikap serta emosi negatif.',
        ),
        p(
          'Di sekolah, istilah yang lebih sering dipakai adalah kesehatan mental peserta didik. Padahal sekolah bukan hanya peserta didik; **guru juga harus sehat secara mental** agar mampu menciptakan pembelajaran yang menyenangkan. Konsep school well-being berangkat dari gagasan Allardt: well-being adalah **terpenuhinya kebutuhan dasar manusia**. Konu dan Rimpela (2002) mengembangkannya untuk konteks sekolah.',
        ),
        kotak(
          'penting',
          'School well-being adalah kondisi ketika individu dapat memenuhi kebutuhan dasarnya, baik materiil maupun non-materiil, di sekolah.',
          'Definisi',
        ),
        tabel(
          ['Dimensi', 'Makna', 'Contoh aspek'],
          [
            ['Having (memiliki)', 'Persepsi dan perasaan terhadap kondisi sekolah', 'Lingkungan fisik (nyaman, aman, tidak bising, sirkulasi udara, ruang terbuka), kondisi pembelajaran (kurikulum, jumlah peserta per kelas), layanan (kantin, ruang kesehatan, wali kelas, guru BK).'],
            ['Loving (mencintai)', 'Lingkungan sosial atau iklim sekolah', 'Hubungan dengan guru, teman sekelas, interaksi kelompok, relasi antarguru yang harmonis.'],
            ['Being (menjadi)', 'Pemenuhan diri; menghargai keberadaan diri', 'Guru bekerja baik dan menghargai perannya; peserta didik percaya diri dan bahagia belajar; sekolah melibatkan peserta didik dan mendorong kreativitas.'],
            ['Health (kesehatan)', 'Status kesehatan', 'Kesehatan fisik dan mental peserta didik serta guru.'],
          ],
          'Empat dimensi school well-being (Konu dan Rimpela, 2002)',
        ),
        daftar(
          [
            'Sikap dan emosi positif terhadap sekolah secara keseluruhan, dari peserta didik maupun guru.',
            'Peserta didik memiliki konsep diri akademik yang positif.',
            'Guru dan peserta didik menikmati aktivitas sekolah.',
            'Guru dan peserta didik bebas dari kecemasan untuk pergi ke sekolah.',
            'Guru dan peserta didik bebas dari berbagai keluhan tentang kondisi sekolah.',
            'Tidak ada masalah atau konflik berat di sekolah.',
          ],
          'Ciri sekolah yang membahagiakan (Hascher, dalam Jarvela, 2011)',
          true,
        ),
        p(
          'Kesejahteraan peserta didik sangat dipengaruhi kondisi sekolah: rencana pembelajaran, budaya sekolah, orientasi pendidikan, infrastruktur, fasilitas, kondisi kelas, serta dukungan guru dan manajemen sekolah. Karena anak cenderung meniru orang yang lebih tua, **guru perlu menjadi teladan** yang sejahtera dan sehat mental.',
        ),
      ],
      poin: [
        'Well-being memengaruhi sikap dan emosi; sejahtera cenderung positif, tidak bahagia cenderung cemas dan negatif.',
        'School well-being: terpenuhinya kebutuhan materiil dan non-materiil di sekolah.',
        'Empat dimensi Konu dan Rimpela: having, loving, being, health.',
        'Hascher menyebut enam ciri sekolah yang membahagiakan, termasuk bebas cemas dan bebas konflik berat.',
        'Guru harus sejahtera dan sehat mental karena menjadi teladan peserta didik.',
      ],
      tugas: {
        petunjuk: 'Gunakan sekolah tempat Anda mengajar sekarang sebagai bahan pengamatan.',
        isian: [
          'Sebutkan empat dimensi school well-being. Dimensi mana yang sudah kuat dan mana yang masih lemah di sekolah Anda?',
          'Dari enam ciri sekolah yang membahagiakan menurut Hascher, mana yang sudah tampak di sekolah Anda? Beri contoh.',
          'Menurut Anda, bagaimana peran pembelajaran sosial emosional dalam menciptakan school well-being?',
        ],
      },
      cek: [
        Q(
          'Dimensi school well-being yang berkaitan dengan relasi guru, teman sekelas, dan iklim sekolah adalah …',
          ['Loving', 'Having', 'Being', 'Health'],
          'Loving mengacu pada lingkungan sosial dan iklim sekolah.',
        ),
        Q(
          'Ketersediaan kantin, ruang kesehatan, wali kelas, dan guru BK termasuk dimensi …',
          ['Having', 'Loving', 'Being', 'Health'],
          'Having mencakup kondisi sekolah, termasuk layanan yang diterima peserta didik.',
        ),
        Q(
          'Sekolah yang mendorong kreativitas dan melibatkan peserta didik mencerminkan dimensi …',
          ['Being', 'Having', 'Health', 'Loving'],
          'Being mengacu pada pemenuhan diri dan sejauh mana sekolah melibatkan serta mendorong kreativitas peserta didik.',
        ),
      ],
      sumber: `${SUMBER} subbab 4.2 (bagian 1–2)`,
    },

    // ───────────────────────── 3. RUANG KOLABORASI ─────────────────────────
    {
      id: 'm4t4s3',
      alur: 'kolaborasi',
      judul: 'Strategi Penerapan School Well-Being: Iklim Ruang Kelas',
      menit: 20,
      tujuan: [
        'Mengenali empat tipe iklim ruang kelas menurut Borich.',
        'Mengamati dan mendiskusikan iklim kelas sendiri bersama rekan guru.',
      ],
      pemantik: ['Mengapa dalam mendukung school well-being perlu melibatkan berbagai pihak?'],
      bacaan: [
        p(
          'Iklim atau suasana kelas sangat memengaruhi kesejahteraan di sekolah. Borich (2015) menjelaskan **empat tipe iklim ruang kelas** berdasarkan dua hal: seberapa besar **kontrol** guru dan seberapa besar **kehangatan** yang dihadirkan.',
        ),
        tabel(
          ['Tipe iklim', 'Ciri-ciri'],
          [
            ['Kontrol tinggi, kehangatan rendah', 'Sangat berorientasi tugas; memakai hukuman atau mempermalukan; jarang memuji; inisiatif dari guru; berpusat pada guru.'],
            ['Kontrol tinggi, kehangatan tinggi', 'Memberi hadiah/pujian untuk perilaku yang diharapkan; menanggapi peserta didik; fokus pada tugas; inisiatif sebagian besar dari guru.'],
            ['Kontrol rendah, kehangatan tinggi', 'Sering memuji; aturan informal; peserta didik bebas menanggapi secara spontan; guru berperan sebagai moderator atau partisipan.'],
            ['Kontrol rendah, kehangatan rendah', 'Guru sering membentak; sedikit aturan; guru bicara hanya untuk meredam perilaku; minim kegiatan atau tugas.'],
          ],
          'Empat iklim ruang kelas (Borich, 2015)',
        ),
        p(
          'Tabel ini membantu guru bercermin. Pada topik-topik sebelumnya sudah dibahas bahwa guru dapat menjadi **agen perubahan** yang membuat iklim sekolah lebih sehat. Langkah pertamanya adalah menyadari iklim seperti apa yang sedang terjadi di kelas kita sendiri.',
        ),
        daftar(
          [
            'Amati kelas Anda saat ini. Iklim mana yang paling menggambarkannya?',
            'Siapa yang lebih berperan dalam pembelajaran: guru atau peserta didik?',
            'Bagaimana peran guru dan bagaimana peran peserta didik di kelas?',
            'Bila sempat menonton film tentang guru seperti "Laskar Pelangi" atau "Hichki" yang disebut buku ajar, bagaimana iklim kelasnya, peran gurunya, dan adakah perubahan perilaku peserta didik? Mengapa?',
          ],
          'Bahan diskusi kelompok (minimal 2 orang)',
          true,
        ),
        kotak(
          'contoh',
          'Dua guru RPL saling mengamati kelas. Guru A menemukan kelasnya cenderung "kontrol tinggi, kehangatan rendah": instruksi jelas, tetapi jarang memuji dan peserta didik takut bertanya. Guru B menemukan kelasnya hangat tetapi aturan praktikum kurang jelas. Keduanya lalu saling belajar: Guru A mulai memberi pujian spesifik, Guru B menyusun aturan laboratorium bersama peserta didik.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        kotak(
          'penting',
          'School well-being tidak bisa diciptakan satu orang. Iklim kelas dibentuk bersama oleh guru dan peserta didik, dan didukung oleh sekolah serta orang tua. Karena itulah berbagai pihak perlu dilibatkan.',
        ),
      ],
      poin: [
        'Iklim kelas ditentukan oleh tingkat kontrol dan kehangatan guru.',
        'Borich: empat tipe iklim kelas dari kombinasi kontrol tinggi/rendah dan kehangatan tinggi/rendah.',
        'Kontrol rendah dan kehangatan rendah ditandai guru membentak, sedikit aturan, dan minim kegiatan.',
        'Guru dapat menjadi agen perubahan dengan menyadari iklim kelasnya sendiri.',
      ],
      tugas: {
        petunjuk: 'Bila memungkinkan, minta rekan guru mengamati kelas Anda (atau saling mengamati), lalu diskusikan dan tuliskan hasilnya.',
        isian: [
          'Iklim kelas mana yang paling menggambarkan kelas Anda saat ini? Sebutkan buktinya.',
          'Siapa yang lebih berperan dalam pembelajaran di kelas Anda? Bagaimana peran Anda dan peran peserta didik?',
          'Apa satu perubahan yang ingin Anda lakukan untuk membuat iklim kelas lebih sehat, dan pihak mana yang perlu dilibatkan?',
        ],
      },
      cek: [
        Q(
          'Guru yang sering memuji, memakai aturan informal, dan berperan sebagai moderator menciptakan iklim kelas …',
          [
            'Kontrol rendah, kehangatan tinggi',
            'Kontrol tinggi, kehangatan rendah',
            'Kontrol rendah, kehangatan rendah',
            'Kontrol tinggi, kehangatan tinggi',
          ],
          'Ciri tersebut sesuai tipe kontrol rendah, kehangatan tinggi dalam tabel Borich.',
        ),
        Q(
          'Kelas yang sangat berorientasi tugas, memakai hukuman atau mempermalukan, dan jarang memuji termasuk iklim …',
          [
            'Kontrol tinggi, kehangatan rendah',
            'Kontrol rendah, kehangatan tinggi',
            'Kontrol tinggi, kehangatan tinggi',
            'Kontrol rendah, kehangatan rendah',
          ],
          'Itulah ciri kontrol tinggi, kehangatan rendah.',
        ),
      ],
      sumber: `${SUMBER} subbab 4.2 (bagian 4) dan 4.3`,
    },

    // ───────────────────────── 4. DEMONSTRASI KONTEKSTUAL ─────────────────────────
    {
      id: 'm4t4s4',
      alur: 'demonstrasi',
      judul: 'Penerapan School Well-Being dalam Pembelajaran',
      menit: 20,
      tujuan: [
        'Menganalisis interaksi guru dan peserta didik dalam sebuah dialog kelas.',
        'Merancang cara memotivasi peserta didik agar terlibat dalam pembelajaran.',
      ],
      bacaan: [
        p(
          'Buku ajar menyajikan dialog di kelas ketika seorang guru, Ibu Ananda, mengajarkan tentang **keberagaman**. Bacalah ringkasan alurnya dan perhatikan bagaimana guru menanggapi peserta didik.',
        ),
        tabel(
          ['Momen', 'Yang terjadi'],
          [
            ['Pembuka', 'Guru menyampaikan tujuan pelajaran, lalu bertanya: apa itu keberagaman?'],
            ['Jawaban awal', 'Budi menjawab "berbeda-beda". Guru menanyakan lebih lanjut kepada Ika dan Reni; keduanya belum yakin.'],
            ['Menggali', 'Tomi menyebut agama dan suku bangsa; guru memuji. Reni kemudian menambahkan suku, agama, bahasa, dan makanan.'],
            ['Perbedaan pendapat', 'Ditanya tentang konsekuensi keberagaman, Aldi menyebut rentan konflik, Tomi menyebut kaya budaya. Guru berkata akan menampung dulu semua pendapat.'],
            ['Menyimpulkan bersama', 'Guru menegaskan keduanya benar, lalu bertanya cara mencegah konflik. Muncul jawaban toleransi, saling menghormati, dan edukasi sejak dini.'],
          ],
          'Ringkasan dialog dari buku ajar',
        ),
        p('Beberapa hal yang dapat dicermati dari interaksi tersebut:'),
        daftar(
          [
            'Guru **menyampaikan tujuan** di awal sehingga peserta didik tahu arah pelajaran.',
            'Guru **memberi kesempatan** kepada beberapa peserta didik, termasuk yang awalnya ragu, tanpa mempermalukan.',
            'Guru **memberi pujian** pada jawaban yang baik.',
            'Guru **menampung pendapat yang berbeda** sebelum menyimpulkan, sehingga peserta didik merasa didengar.',
            'Guru **mengajukan pertanyaan lanjutan** yang mendorong peserta didik berpikir lebih dalam.',
          ],
          'Hal yang dapat dianalisis',
        ),
        p(
          'Bandingkan pola ini dengan empat iklim kelas Borich pada sesi sebelumnya. Tanyakan juga: peserta didik mana yang belum terlibat (misalnya Ika yang menjawab "tidak tahu"), dan bagaimana guru bisa memotivasinya?',
        ),
        kotak(
          'contoh',
          'Dalam kelas Bisnis Digital, guru bertanya "Apa risiko berjualan secara daring?" Saat seorang peserta didik berkata "tidak tahu", guru tidak berpindah begitu saja, tetapi bertanya ulang lebih sederhana: "Pernahkah kamu atau keluargamu kecewa saat belanja daring? Kenapa?" Pertanyaan yang dekat dengan pengalaman membuat peserta didik lebih berani menjawab.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Menyampaikan tujuan di awal membantu peserta didik memahami arah pelajaran.',
        'Pujian dan kesempatan berbicara membangun rasa aman dan percaya diri.',
        'Menampung pendapat berbeda membuat peserta didik merasa dihargai.',
        'Pertanyaan lanjutan mendorong berpikir lebih dalam.',
        'Perhatikan peserta didik yang belum terlibat dan rancang cara memotivasinya.',
      ],
      tugas: {
        petunjuk:
          'Analisis dialog di atas, lalu rancang cara Anda sendiri memotivasi peserta didik. Bila memungkinkan, praktikkan di kelas dan minta rekan mengamati.',
        isian: [
          'Bagaimana interaksi guru dan peserta didik dalam dialog tersebut? Iklim kelas apa yang tergambar?',
          'Apa yang akan Anda lakukan terhadap peserta didik yang menjawab "tidak tahu" atau "tidak yakin" agar tetap terlibat?',
          'Tuliskan rancangan singkat pembukaan dan tanya jawab untuk satu materi Anda yang dapat memotivasi peserta didik mengikuti pembelajaran.',
        ],
      },
      cek: [
        Q(
          'Saat Aldi dan Tomi berbeda pendapat tentang konsekuensi keberagaman, apa yang dilakukan Ibu Ananda?',
          [
            'Menampung semua pendapat terlebih dahulu sebelum menyimpulkan',
            'Menyalahkan salah satu peserta didik',
            'Mengabaikan perbedaan pendapat dan melanjutkan materi',
            'Meminta keduanya diam',
          ],
          'Guru berkata akan menampung pendapat dan bertanya apakah ada pendapat lain.',
        ),
        Q(
          'Perilaku guru yang paling mendukung rasa aman peserta didik dalam dialog tersebut adalah …',
          [
            'Memberi kesempatan dan pujian tanpa mempermalukan peserta didik yang ragu',
            'Menunjuk hanya peserta didik yang pintar',
            'Memberi hukuman pada jawaban yang salah',
            'Menjawab sendiri semua pertanyaan',
          ],
          'Kesempatan, pujian, dan sikap tidak mempermalukan membangun rasa aman (dimensi loving).',
        ),
      ],
      sumber: `${SUMBER} subbab 4.4`,
    },

    // ───────────────────────── 5. ELABORASI PEMAHAMAN ─────────────────────────
    {
      id: 'm4t4s5',
      alur: 'elaborasi',
      judul: 'Faktor yang Memengaruhi School Well-Being',
      menit: 20,
      tujuan: [
        'Menjelaskan faktor-faktor yang memengaruhi school well-being.',
        'Memahami bahwa seluruh warga sekolah, termasuk orang tua dan komunitas, berperan dalam menciptakannya.',
      ],
      pemantik: ['Bagaimana cara melibatkan orang tua dan komunitas di sekitar sekolah dalam menciptakan school well-being?'],
      bacaan: [
        p('Buku ajar merangkum tiga faktor utama yang memengaruhi school well-being.'),
        tabel(
          ['Faktor', 'Penjelasan'],
          [
            ['1. Stres guru', 'Ramberg dkk. (2019): beban kerja dan kewajiban membuat guru rentan stres. Stres membuat komunikasi guru dan peserta didik kurang lancar dan guru tidak dapat memberi dukungan penuh.'],
            ['2. Kemampuan sosial emosional (emotional literacy)', 'Roffey (2008): kemampuan memahami orang lain mendukung peserta didik beradaptasi dengan budaya sekolah dan meningkatkan proses belajar.'],
            ['3. Potensi dan motivasi peserta didik', 'Kepribadian peserta didik, termasuk motivasi belajar, kemampuan berkomunikasi, disiplin, dan kerja sama.'],
          ],
          'Faktor yang memengaruhi school well-being',
        ),
        kotak(
          'penting',
          'Guru adalah **agen penting** untuk menciptakan lingkungan sekolah yang sejahtera. Namun buku ajar menegaskan bahwa **semua warga sekolah** berperan, termasuk peserta didik.',
        ),
        p(
          'Mengapa stres guru begitu berpengaruh? Karena anak cenderung meniru orang yang lebih tua. Guru yang tertekan akan sulit berkomunikasi dengan baik dan sulit memberi dukungan. Sebaliknya, guru yang sejahtera dan sehat mental dapat menjadi teladan dan mengusahakan lingkungan yang sehat bagi peserta didik. Pengelolaan stres guru juga sudah dibahas pada Topik 2.',
        ),
        p(
          '**Melibatkan orang tua dan komunitas.** Pertanyaan esensial subbab ini mengajak guru memikirkan cara melibatkan orang tua dan komunitas sekitar sekolah. Buku ajar tidak memberikan resep langkah demi langkah; Anda diminta merumuskan pertanyaan tentang hal yang belum dipahami dan mendiskusikannya dengan rekan. Sebagai bahan berpikir, ingat kembali materi sebelumnya: mesosistem (hubungan rumah dan sekolah) memengaruhi relasi anak dengan teman dan guru, dan orang tua dapat menjadi rekan fasilitator dalam experiential learning.',
        ),
        daftar(
          [
            'Apa yang dapat dilakukan sekolah untuk menurunkan stres guru?',
            'Bagaimana melatih emotional literacy pada peserta didik di mata pelajaran saya?',
            'Bagaimana orang tua dapat ikut menjaga dimensi loving dan health anak di rumah?',
            'Apa peran komunitas atau dunia kerja sekitar sekolah dalam membuat peserta didik merasa dihargai (dimensi being)?',
          ],
          'Contoh pertanyaan untuk didiskusikan dengan rekan',
        ),
        kotak(
          'contoh',
          'Sebuah SMK mengundang orang tua dalam pameran karya peserta didik jurusan RPL dan Bisnis Digital. Peserta didik merasa karyanya dihargai, orang tua lebih memahami kegiatan anak di sekolah, dan guru mendapat kesempatan berdialog dengan orang tua tentang perkembangan anak.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Tiga faktor: stres guru, kemampuan sosial emosional (emotional literacy), serta potensi dan motivasi peserta didik.',
        'Stres guru menghambat komunikasi dan dukungan kepada peserta didik.',
        'Emotional literacy membantu peserta didik beradaptasi dengan budaya sekolah.',
        'Semua warga sekolah berperan; guru adalah agen penting.',
        'Rumuskan dan diskusikan cara melibatkan orang tua serta komunitas.',
      ],
      tugas: {
        petunjuk: 'Tuliskan analisis Anda dan pertanyaan yang ingin Anda diskusikan dengan rekan guru atau pimpinan sekolah.',
        isian: [
          'Dari tiga faktor yang memengaruhi school well-being, mana yang paling terasa di sekolah Anda? Jelaskan.',
          'Bagaimana stres yang Anda alami (lihat jawaban sesi 1) memengaruhi cara Anda berinteraksi dengan peserta didik?',
          'Tuliskan dua pertanyaan tentang school well-being yang belum Anda pahami, termasuk tentang cara melibatkan orang tua dan komunitas.',
        ],
      },
      cek: [
        Q(
          'Menurut Ramberg dkk. (2019) yang dikutip buku ajar, stres guru berdampak pada …',
          [
            'Komunikasi guru dan peserta didik yang kurang lancar serta dukungan yang tidak penuh',
            'Meningkatnya prestasi akademik peserta didik',
            'Bertambahnya fasilitas sekolah',
            'Berkurangnya jumlah mata pelajaran',
          ],
          'Stres guru membuat komunikasi kurang lancar dan guru tidak dapat memberi dukungan penuh.',
        ),
        Q(
          'Istilah emotional literacy menurut Roffey (2008) dalam buku ajar merujuk pada …',
          [
            'Kemampuan sosial emosional untuk memahami orang lain',
            'Kemampuan membaca cepat',
            'Kemampuan menulis laporan keuangan',
            'Kemampuan menggunakan teknologi digital',
          ],
          'Buku ajar menyebut kemampuan memahami orang lain (sosial emosional) sebagai emotional literacy.',
        ),
        Q(
          'Siapa yang berperan menciptakan school well-being menurut buku ajar?',
          [
            'Semua warga sekolah, dengan guru sebagai agen penting',
            'Hanya kepala sekolah',
            'Hanya guru BK',
            'Hanya peserta didik',
          ],
          'Buku ajar menegaskan semua warga sekolah berperan.',
        ),
      ],
      sumber: `${SUMBER} subbab 4.2 (bagian 3) dan 4.5`,
    },

    // ───────────────────────── 6. KONEKSI ANTAR MATERI ─────────────────────────
    {
      id: 'm4t4s6',
      alur: 'koneksi',
      judul: 'Integrasi School Well-Being di Sekolah',
      menit: 15,
      tujuan: [
        'Mengaitkan school well-being dengan experiential learning dan materi lain.',
        'Merumuskan cara membuat kelas lebih aktif dan mengakomodasi keragaman peserta didik.',
      ],
      bacaan: [
        p(
          'Buku ajar meminta Anda membuat **koneksi antar materi**: menghubungkan school well-being dengan topik lain yang sudah dipelajari, misalnya dengan **experiential learning** atau materi literasi untuk guru. Koneksi ini dapat dituliskan dalam jurnal refleksi atau dibuat dalam bentuk peta konsep.',
        ),
        tabel(
          ['Materi', 'Kaitan dengan school well-being'],
          [
            ['Kompetensi sosial emosional (Topik 1)', 'Kesadaran diri, pengelolaan diri, kesadaran sosial, keterampilan berelasi, dan pengambilan keputusan memperkuat iklim sosial (loving) dan pemenuhan diri (being).'],
            ['EMC2 dan pengelolaan stres (Topik 2)', 'Stres guru adalah salah satu faktor school well-being; mindfulness dan compassion membantu guru tetap sejahtera.'],
            ['Experiential learning (Topik 3)', 'Belajar dari pengalaman dan menyesuaikan dengan gaya belajar membuat peserta didik terlibat dan termotivasi.'],
            ['Ruang belajar peserta didik (Topik 3)', 'Lingkungan rumah, sekolah, dan masyarakat ikut menentukan kesejahteraan peserta didik.'],
          ],
          'Contoh peta keterkaitan',
        ),
        daftar(
          [
            'Bagaimana membuat kelas Anda lebih **aktif** dan peserta didik mau **terlibat**?',
            'Bagaimana Anda dapat **mengakomodasi** peserta didik yang beragam?',
            'Materi apa saja yang sudah Anda pelajari yang dapat digunakan untuk itu?',
            'Materi atau mata pelajaran lain apa yang dapat diterapkan bersamaan dengan topik ini?',
          ],
          'Pertanyaan refleksi integrasi dari buku ajar',
          true,
        ),
        p(
          'Kuncinya, school well-being bukan program terpisah. Ia tumbuh dari hal-hal yang sudah Anda pelajari: guru yang sadar emosinya, kelas yang hangat namun teratur, pembelajaran yang berangkat dari pengalaman, dan perhatian pada lingkungan peserta didik. Saat menyusun koneksi, cobalah menandai setiap materi dengan dimensi yang paling diperkuatnya (having, loving, being, atau health) agar terlihat dimensi mana yang sudah banyak Anda sentuh dan mana yang masih perlu perhatian.',
        ),
        kotak(
          'contoh',
          'Guru RPL memadukan experiential learning dan school well-being: peserta didik membuat aplikasi kecil untuk kebutuhan nyata kantin sekolah (pengalaman bermakna, dimensi being), bekerja dalam tim yang saling menghargai (loving), dan hasilnya membantu layanan kantin (having).',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'School well-being terhubung dengan kompetensi sosial emosional, EMC2, pengelolaan stres, dan experiential learning.',
        'Koneksi dapat dituangkan dalam jurnal refleksi atau peta konsep.',
        'Fokus integrasi: membuat kelas aktif dan mengakomodasi peserta didik yang beragam.',
        'School well-being tumbuh dari praktik sehari-hari, bukan program terpisah.',
      ],
      tugas: {
        petunjuk: 'Tuliskan koneksi antar materi menurut pemahaman Anda.',
        isian: [
          'Bagaimana Anda akan membuat kelas lebih aktif dan peserta didik mau terlibat? Materi apa yang Anda gunakan?',
          'Bagaimana school well-being berkaitan dengan experiential learning dalam mata pelajaran Anda?',
        ],
      },
      cek: [
        Q(
          'Contoh koneksi antar materi yang disarankan buku ajar untuk school well-being adalah menghubungkannya dengan …',
          ['Experiential learning dan materi literasi untuk guru', 'Akuntansi keuangan sekolah', 'Prosedur pengadaan barang', 'Jadwal ujian nasional'],
          'Buku ajar mencontohkan koneksi dengan experiential learning dan literasi untuk guru.',
        ),
        Q(
          'Mengapa pengelolaan stres guru berkaitan erat dengan school well-being?',
          [
            'Karena stres guru adalah salah satu faktor yang memengaruhi school well-being',
            'Karena stres guru tidak berpengaruh pada peserta didik',
            'Karena school well-being hanya mengurus fasilitas fisik',
            'Karena guru tidak termasuk warga sekolah',
          ],
          'Stres guru tercantum sebagai faktor pertama yang memengaruhi school well-being.',
        ),
      ],
      sumber: `${SUMBER} subbab 4.6`,
    },

    // ───────────────────────── 7. AKSI NYATA ─────────────────────────
    {
      id: 'm4t4s7',
      alur: 'aksi',
      judul: 'Aksi Nyata School Well-Being',
      menit: 20,
      tujuan: [
        'Merangkum konsep school well-being.',
        'Menyusun rencana aksi mengelola emosi dan menciptakan lingkungan positif bagi peserta didik yang beragam.',
      ],
      bacaan: [
        p('Mari rangkum kembali apa yang telah dipelajari sebelum menyusun aksi nyata.'),
        tabel(
          ['Konsep', 'Inti'],
          [
            ['Dimensi (Konu dan Rimpela, 2002)', 'Having (kondisi sekolah), loving (hubungan sosial), being (pemenuhan diri), health (kesehatan fisik dan mental peserta didik dan guru).'],
            ['Sekolah yang membahagiakan (Hascher)', 'Sikap dan emosi positif; konsep diri akademik positif; menikmati aktivitas sekolah; bebas cemas pergi ke sekolah; bebas keluhan tentang kondisi sekolah; tanpa konflik berat.'],
            ['Faktor yang memengaruhi', 'Stres guru; potensi dan motivasi peserta didik; kondisi sosial emosional peserta didik dan guru (emotional literacy).'],
            ['Iklim kelas (Borich)', 'Kombinasi kontrol dan kehangatan guru menentukan suasana kelas.'],
          ],
          'Rangkuman Topik 4',
        ),
        p(
          'Setelah memahami bahwa lingkungan, kondisi emosi, kepribadian, dan banyak hal lain memengaruhi school well-being, buku ajar meminta Anda menjawab dua pertanyaan pokok:',
        ),
        daftar(
          [
            'Bagaimana Anda sebagai guru **mengelola emosi** agar berpengaruh positif pada lingkungan pembelajaran?',
            'Bagaimana **menciptakan lingkungan positif** bagi peserta didik dengan kemampuan yang beragam?',
          ],
          'Pertanyaan aksi nyata',
          true,
        ),
        p(
          'Jadikan jawaban Anda sebagai rencana yang benar-benar dijalankan. Pilih satu atau dua perubahan kecil yang realistis, tetapkan waktunya, tentukan cara mengetahui keberhasilannya, lalu lakukan refleksi. Anda dapat memakai cara pengamatan dan pencatatan perilaku dari Topik 3 untuk melihat apakah ada perubahan.',
        ),
        kotak(
          'contoh',
          'Rencana seorang guru Bisnis Digital selama empat pekan: (1) mengelola emosi dengan jeda napas singkat sebelum menanggapi peserta didik yang terlambat mengumpulkan tugas; (2) membuka setiap pertemuan dengan menanyakan kabar dan memberi pujian spesifik minimal tiga kali; (3) menyediakan dua pilihan bentuk tugas agar peserta didik dengan kemampuan berbeda dapat berhasil. Ukuran keberhasilan: jumlah peserta didik yang aktif bertanya dicatat setiap pekan dan dibandingkan.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
        kotak(
          'penting',
          'Guru yang sejahtera adalah fondasi sekolah yang sejahtera. Merawat diri sendiri bukan egois; itu bagian dari tanggung jawab menciptakan school well-being.',
        ),
      ],
      poin: [
        'Empat dimensi: having, loving, being, health.',
        'Enam ciri sekolah yang membahagiakan menurut Hascher.',
        'Tiga faktor: stres guru, potensi dan motivasi peserta didik, emotional literacy.',
        'Aksi nyata berfokus pada pengelolaan emosi guru dan lingkungan positif bagi peserta didik yang beragam.',
        'Rencana aksi perlu waktu pelaksanaan, ukuran keberhasilan, dan refleksi.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana aksi nyata Anda. Jalankan di kelas, lalu kembali ke sini untuk menuliskan refleksinya.',
        isian: [
          'Apa yang akan Anda lakukan untuk mengelola emosi agar berpengaruh positif pada lingkungan pembelajaran?',
          'Apa langkah Anda untuk menciptakan lingkungan positif bagi peserta didik dengan kemampuan beragam? Kapan Anda melakukannya?',
          'Bagaimana Anda mengukur keberhasilan rencana ini (misalnya pengamatan perilaku, umpan balik peserta didik)?',
          'Refleksi setelah pelaksanaan: apa yang berhasil, apa hambatannya, dan apa yang akan Anda perbaiki?',
        ],
      },
      cek: [
        Q(
          'Dua pertanyaan pokok aksi nyata school well-being dalam buku ajar adalah tentang …',
          [
            'Cara guru mengelola emosi dan cara menciptakan lingkungan positif bagi peserta didik yang beragam',
            'Cara menaikkan nilai ujian dan menambah jam pelajaran',
            'Cara membangun gedung baru dan membeli peralatan',
            'Cara memilih ketua kelas dan menyusun jadwal piket',
          ],
          'Buku ajar meminta guru menjelaskan pengelolaan emosi dan cara menciptakan lingkungan positif.',
        ),
        Q(
          'Manakah yang termasuk faktor yang memengaruhi school well-being menurut rangkuman buku ajar?',
          [
            'Stres guru, potensi dan motivasi peserta didik, serta emotional literacy',
            'Warna seragam, lokasi sekolah, dan jumlah lantai gedung',
            'Jumlah mata pelajaran dan jadwal ujian',
            'Merek komputer laboratorium dan kecepatan internet',
          ],
          'Rangkuman menyebut tiga faktor tersebut.',
        ),
      ],
      sumber: `${SUMBER} subbab 4.7`,
    },
  ],

  tes: [
    Q(
      'School well-being menurut Konu dan Rimpela (2002) paling tepat diartikan sebagai …',
      [
        'Kondisi ketika individu dapat memenuhi kebutuhan dasar materiil dan non-materiil di sekolah',
        'Kondisi sekolah yang memiliki nilai ujian tertinggi',
        'Kesehatan mental peserta didik saja',
        'Ketersediaan gedung dan fasilitas mewah',
      ],
      'Definisi school well-being mencakup kebutuhan materiil dan non-materiil seluruh individu di sekolah.',
    ),
    Q(
      'Sekolah memperbaiki ventilasi kelas, mengurangi kebisingan, dan menambah ruang terbuka. Upaya ini memperkuat dimensi …',
      ['Having', 'Loving', 'Being', 'Health'],
      'Lingkungan fisik sekolah termasuk dimensi having.',
    ),
    Q(
      'Guru membiasakan kerja kelompok yang saling menghargai dan menjaga relasi harmonis antarguru. Upaya ini paling berkaitan dengan dimensi …',
      ['Loving', 'Having', 'Health', 'Being'],
      'Loving mengacu pada hubungan sosial dan iklim sekolah.',
    ),
    Q(
      'Manakah yang BUKAN ciri sekolah yang membahagiakan menurut Hascher?',
      [
        'Peserta didik merasa cemas setiap akan berangkat sekolah',
        'Guru dan peserta didik menikmati aktivitas sekolah',
        'Peserta didik memiliki konsep diri akademik yang positif',
        'Tidak ada konflik berat di sekolah',
      ],
      'Salah satu ciri justru bebas dari kecemasan untuk pergi ke sekolah.',
    ),
    Q(
      'Mengapa kesejahteraan guru penting bagi school well-being?',
      [
        'Guru yang stres sulit berkomunikasi dan memberi dukungan penuh, padahal guru menjadi teladan peserta didik',
        'Karena guru adalah satu-satunya pihak yang menentukan school well-being',
        'Karena kesejahteraan guru tidak berhubungan dengan peserta didik',
        'Karena guru yang sejahtera tidak perlu berinteraksi dengan peserta didik',
      ],
      'Buku ajar mengaitkan stres guru dengan komunikasi dan dukungan, serta menegaskan guru sebagai teladan.',
    ),
    Q(
      'Seorang guru sering membentak, aturan kelas minim, dan hampir tidak ada kegiatan belajar. Iklim kelas ini termasuk …',
      [
        'Kontrol rendah, kehangatan rendah',
        'Kontrol tinggi, kehangatan tinggi',
        'Kontrol rendah, kehangatan tinggi',
        'Kontrol tinggi, kehangatan rendah',
      ],
      'Ciri tersebut sesuai tipe kontrol rendah, kehangatan rendah menurut Borich.',
    ),
    Q(
      'Seorang guru memberi pujian untuk perilaku yang diharapkan dan menanggapi peserta didik, tetapi tetap fokus pada tugas dengan inisiatif utama dari guru. Iklim ini adalah …',
      [
        'Kontrol tinggi, kehangatan tinggi',
        'Kontrol rendah, kehangatan rendah',
        'Kontrol tinggi, kehangatan rendah',
        'Kontrol rendah, kehangatan tinggi',
      ],
      'Pujian dan tanggapan (hangat) disertai fokus tugas dan inisiatif guru (kontrol tinggi).',
    ),
    Q(
      'Dalam dialog Ibu Ananda, tindakan yang menunjukkan guru menghargai keragaman pendapat adalah …',
      [
        'Menampung pendapat Aldi dan Tomi lalu menyimpulkan bahwa keduanya mengandung kebenaran',
        'Hanya menerima jawaban Tomi karena paling tepat',
        'Meminta Ika keluar kelas karena tidak tahu',
        'Langsung memberikan jawaban tanpa bertanya',
      ],
      'Guru menampung pendapat lalu menegaskan keberagaman membuat kaya tetapi bisa memicu konflik.',
    ),
    Q(
      'Kemampuan memahami orang lain yang membantu peserta didik beradaptasi dengan budaya sekolah disebut …',
      ['Emotional literacy', 'Experiential learning', 'Mikrosistem', 'Konseptualisasi abstrak'],
      'Roffey (2008) menyebutnya emotional literacy.',
    ),
    Q(
      'Mengapa school well-being perlu melibatkan berbagai pihak, termasuk orang tua dan komunitas?',
      [
        'Karena kesejahteraan di sekolah dipengaruhi guru, peserta didik, kondisi sekolah, dan lingkungan di luar sekolah',
        'Karena guru tidak memiliki peran apa pun',
        'Karena orang tua yang menentukan kurikulum sekolah',
        'Karena school well-being hanya urusan fasilitas fisik',
      ],
      'Buku ajar menegaskan semua warga sekolah berperan, dan lingkungan peserta didik juga memengaruhi perkembangannya.',
    ),
  ],
};
