import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const BA = 'Buku Ajar Pembelajaran Sosial Emosional (PPG 2025), Topik 2';

export const TOPIK: Topik = {
  id: 'm4t2',
  judul: 'Peran Guru sebagai Teladan',
  ringkas:
    'Guru adalah figur terdekat yang ditiru peserta didik. Topik ini membahas mengapa guru memerlukan pembelajaran sosial emosional, kompetensi EMC2 (Empathy, Mindfulness, Compassion, Critical Inquiry), teknik mindfulness untuk guru, kolaborasi dengan guru BK, hingga rencana aksi menjadi teladan sosial emosional di kelas.',
  tujuan: [
    'Menganalisis peran guru sebagai teladan.',
    'Menghubungkan keterampilan sosial emosional dengan profesionalisme guru.',
    'Menganalisis kemampuan sosial emosional yang sudah dimiliki dan cara mengembangkannya.',
    'Menyusun kerangka pembelajaran berbasis sosial emosional sesuai mata pelajaran.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm4t2s1',
      alur: 'mulai',
      judul: 'Peran Guru sebagai Teladan: Berkaca dari Pengalaman Sekolah',
      menit: 15,
      tujuan: [
        'Memahami mengapa keteladanan menjadi peran penting guru.',
        'Merefleksikan iklim sekolah yang pernah dialami sebagai peserta didik atau pengajar.',
      ],
      pemantik: [
        'Apa yang membuat komunitas sekolah bersatu dan bangga atas sekolahnya?',
        'Apakah peserta didik di sekolah Anda sudah dibekali keterampilan untuk belajar sepanjang hayat?',
      ],
      bacaan: [
        p(
          '**Keteladanan** adalah salah satu peran yang perlu dikuasai guru. Melalui keteladanan, peserta didik memperoleh pembelajaran bermakna secara langsung. Ketika mereka melihat contoh dari figur yang dekat dengan mereka, mereka cenderung menirukan hal baik yang dilakukan guru. Karena itu, pengaruh guru sangat besar, baik dari sisi pribadi, sikap, maupun cara mengelola emosi.',
        ),
        p(
          'Buku ajar mengingatkan bahwa sekolah sering dianggap peserta didik sebagai tempat yang **melelahkan**, penuh tugas yang tidak berkesudahan, dan kadang mereka tidak memahami maksud tugas tersebut. Di sinilah guru memerlukan keterampilan sosial emosional untuk membantu peserta didik dalam komunitas belajar. Guru dapat menjadi **teladan, contoh, dan agen** yang menciptakan perubahan di lingkungan sekolah.',
        ),
        kotak(
          'kutipan',
          '"Belajar mandiri, dalam arti belajar sendiri tanpa ada yang mengajarimu apa pun, mempunyai nilai yang sangat besar." – Robert Kraft',
        ),
        p(
          'Untuk menjadi pribadi yang mampu memberi teladan, mulailah dengan menengok pengalaman Anda sendiri, baik ketika dulu menjadi peserta didik maupun sekarang sebagai pengajar.',
        ),
        daftar(
          [
            'Apa yang bisa dibanggakan dari sekolah Anda?',
            'Seberapa puas Anda terhadap iklim atau kondisi sekolah? Puas karena apa, tidak puas karena apa?',
            'Apakah guru dan peserta didik menunjukkan performa yang baik, antusias, dan berprestasi?',
            'Apakah sering terjadi konflik: antarpeserta didik, antarguru, atau antara peserta didik dan guru?',
            'Apa yang membuat komunitas sekolah bersatu dan bangga atas sekolahnya?',
            'Apakah peserta didik sudah dibekali keterampilan untuk hidup dan belajar sepanjang waktu (continuous learning)?',
          ],
          'Pertanyaan refleksi pengalaman di sekolah',
          true,
        ),
        kotak(
          'penting',
          'Refleksi ini membantu Anda melihat hubungan antara iklim sekolah, perilaku guru, dan sikap peserta didik. Iklim yang positif tidak muncul begitu saja; ia dibentuk antara lain oleh teladan sehari-hari para guru.',
        ),
        p(
          'Di akhir topik ini Anda diharapkan mampu memetakan dan menganalisis peran guru sebagai teladan, serta menganalisis keterampilan sosial emosional yang sudah Anda miliki.',
        ),
      ],
      poin: [
        'Keteladanan membuat peserta didik belajar langsung dari figur terdekatnya.',
        'Pengaruh guru mencakup pribadi, sikap, dan pengelolaan emosi.',
        'Sekolah bisa terasa melelahkan bagi peserta didik; guru perlu keterampilan sosial emosional untuk membantu mereka.',
        'Guru dapat menjadi teladan, contoh, dan agen perubahan di sekolah.',
      ],
      tugas: {
        petunjuk: 'Jawab berdasarkan pengalaman Anda, sebagai peserta didik dahulu atau sebagai guru saat ini.',
        isian: [
          'Seberapa puas Anda terhadap iklim sekolah tempat Anda belajar atau mengajar? Jelaskan alasannya.',
          'Konflik apa yang paling sering Anda amati di sekolah (antarpeserta didik, antarguru, atau guru dan peserta didik)? Bagaimana biasanya diselesaikan?',
          'Siapa guru yang paling Anda teladani semasa sekolah? Sikap atau cara mengelola emosi apa dari beliau yang masih Anda ingat?',
        ],
      },
      cek: [
        Q(
          'Mengapa keteladanan guru berpengaruh besar pada peserta didik?',
          [
            'Karena peserta didik cenderung menirukan hal baik dari figur yang dekat dengan mereka.',
            'Karena peserta didik hanya belajar dari buku teks.',
            'Karena keteladanan menggantikan seluruh kegiatan pembelajaran.',
            'Karena guru dinilai hanya dari penampilan fisiknya.',
          ],
        ),
        Q(
          'Menurut buku ajar, guru dengan keterampilan sosial emosional dapat berperan sebagai ...',
          ['Teladan, contoh, dan agen perubahan di sekolah', 'Pengawas ujian semata', 'Petugas administrasi kelas', 'Penilai disiplin yang memberi hukuman'],
        ),
      ],
      sumber: `${BA}, pengantar dan subbab 2.1`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm4t2s2',
      alur: 'konsep',
      judul: 'PSE dalam Konteks Keteladanan Guru dan Kompetensi EMC2',
      menit: 25,
      tujuan: [
        'Menjelaskan tiga hal yang perlu diingat guru sebagai pendidik dan agen perubahan.',
        'Menjelaskan empat kompetensi EMC2 dan tiga kategori empati.',
      ],
      pemantik: [
        'Bagaimana peran guru sebagai panutan (role model) dalam pembelajaran sosial emosional?',
        'Mengapa guru memerlukan pembelajaran sosial emosional?',
      ],
      bacaan: [
        p(
          'Novick, Kress, dan Elias (2002) menjelaskan **tiga hal** yang perlu diingat guru sebagai pendidik dan agen perubahan:',
        ),
        daftar(
          [
            '**Kepedulian (caring relationship) adalah dasar pembelajaran.** Hubungan yang baik antara peserta didik dan guru membuat peserta didik berani mengeksplorasi, bertanya, berpendapat, dan mengekspresikan diri.',
            '**Emosi memengaruhi suasana belajar.** Peserta didik yang merasakan kelas menyenangkan dan kondusif cenderung menikmati pembelajaran.',
            '**Tujuan dan pemecahan masalah memberi arah dan energi.** Guru yang memahami tujuan dan fungsi aktivitas lebih menikmati proses mengajar; peserta didik yang tahu tujuannya lebih termotivasi.',
          ],
          undefined,
          true,
        ),
        p(
          'UNESCO dan Mahatma Gandhi Institute of Education menjelaskan empat kompetensi yang diperlukan dalam pendidikan dan relasi sosial, disingkat **EMC2**: Empathy, Mindfulness, Compassion, dan Critical Inquiry. Program pendidikan yang berlandaskan EMC2 terbukti membangun situasi belajar yang positif (Parry, 2020). Keempatnya perlu diasah guru agar pembelajaran dan layanan BK berjalan baik.',
        ),
        tabel(
          ['Kompetensi', 'Pengertian singkat'],
          [
            ['Empathy (empati)', 'Memahami peserta didik secara mendalam dalam situasi pribadi maupun sosial, serta peduli pada emosi yang tampak dari perilaku mereka (Meyers dkk., 2019).'],
            ['Mindfulness', 'Sadar akan pengalaman yang dialami sehingga mau menerima situasi apa pun tanpa menghakimi diri sendiri (Keng dkk., 2011).'],
            ['Compassion (welas asih/bela rasa)', 'Merasakan dan memahami perasaan orang lain, tetapi tetap dengan batasan tertentu.'],
            ['Critical Inquiry (inkuiri kritis)', 'Memperoleh informasi melalui pengamatan, pengalaman, pemikiran, penalaran, dan penilaian diri, lalu menganalisisnya untuk dipahami.'],
          ],
          'Empat kompetensi EMC2',
        ),
        tabel(
          ['Kategori', 'Penjelasan'],
          [
            ['Cognitive empathy (kognitif)', 'Mengetahui dan memahami perasaan orang lain; diperoleh lewat pembelajaran yang terbuka dan bersahabat, mengumpulkan informasi, serta mempelajari situasi dan perspektif orang lain.'],
            ['Emotional empathy (emosional)', 'Ikut merasakan apa yang orang lain rasakan; biasanya tumbuh dari interaksi sehingga dapat memahami dan menghargai perasaan orang lain.'],
            ['Actionable empathy (perilaku)', 'Memberi respons atau tindakan yang sesuai dengan perasaan orang lain; Goleman menyebutnya compassionate empathy.'],
          ],
          'Tiga kategori empati menurut Goleman (2007, dalam Hoerr, 2010)',
        ),
        p(
          'Mindfulness dapat dilatih, misalnya dengan menenangkan diri, yang dianggap dapat mengurangi bias dan perilaku negatif (Lueke & Gibson, 2015). Buku ajar menyebut tiga teknik: **two feet one breath**, **set intentions**, dan **"I am aware" technique**. Langkah-langkahnya akan Anda praktikkan pada sesi demonstrasi. Ketiga kompetensi itu kemudian dilengkapi dengan **inkuiri kritis** agar guru menganalisis situasi secara cermat.',
        ),
      ],
      poin: [
        'Tiga hal penting bagi guru (Novick, Kress & Elias): kepedulian, emosi memengaruhi suasana belajar, serta tujuan dan pemecahan masalah.',
        'EMC2 = Empathy, Mindfulness, Compassion, Critical Inquiry (UNESCO dan Mahatma Gandhi Institute of Education).',
        'Empati punya tiga kategori: kognitif, emosional, dan perilaku (actionable/compassionate).',
        'Mindfulness: sadar akan pengalaman dan menerima situasi tanpa menghakimi diri.',
        'Critical inquiry: mengolah informasi dari pengamatan, pengalaman, dan penalaran untuk dipahami.',
      ],
      tugas: {
        petunjuk: 'Jawab untuk menguatkan pemahaman konsep EMC2.',
        isian: [
          'Dengan kata-kata Anda sendiri, apa fungsi EMC2 bagi guru dan mengapa penting dipahami?',
          'Ceritakan satu pengalaman ketika Anda menunjukkan empati kepada peserta didik. Termasuk kategori empati yang mana (kognitif, emosional, atau perilaku)?',
        ],
      },
      cek: [
        Q(
          'Kepanjangan EMC2 dalam buku ajar adalah ...',
          [
            'Empathy, Mindfulness, Compassion, Critical Inquiry',
            'Emotion, Motivation, Communication, Collaboration',
            'Empathy, Management, Character, Creativity',
            'Education, Mindset, Competence, Curiosity',
          ],
        ),
        Q(
          'Guru melihat peserta didik murung, lalu menghampiri dan menawarkan bantuan yang sesuai perasaannya. Ini contoh empati ...',
          ['Actionable empathy (perilaku)', 'Cognitive empathy (kognitif)', 'Emotional empathy (emosional)', 'Critical inquiry'],
          'Empati perilaku adalah memberi respons atau tindakan sesuai perasaan orang lain.',
        ),
        Q(
          'Menurut Novick, Kress, dan Elias, dasar pembelajaran adalah ...',
          ['Hubungan yang dilandasi kepedulian (caring relationship)', 'Jumlah tugas yang diberikan', 'Ketegasan hukuman', 'Kelengkapan sarana teknologi'],
        ),
      ],
      sumber: `${BA}, subbab 2.2`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm4t2s3',
      alur: 'kolaborasi',
      judul: 'Kompetensi Guru sebagai Teladan dan Agen Perubahan',
      menit: 25,
      tujuan: [
        'Menganalisis faktor yang memengaruhi penerapan keterampilan sosial emosional dan kaitannya dengan profesionalisme guru.',
        'Mengambil pelajaran dari kisah guru sebagai agen perubahan.',
      ],
      pemantik: [
        'Apa tantangan bagi guru untuk menjadi teladan, khususnya dalam hal sosial emosional?',
        'Mengapa guru yang memiliki kemampuan sosial emosional yang baik dapat menjadi agen perubahan di sekolah?',
      ],
      bacaan: [
        p(
          'Pada ruang kolaborasi ini Anda berdiskusi dalam kelompok kecil (minimal dua orang) untuk memahami faktor-faktor yang memengaruhi penerapan keterampilan sosial emosional dan hubungannya dengan profesionalisme guru.',
        ),
        p(
          '**Guru sebagai agen perubahan.** Buku ajar merangkum gagasan bahwa guru dapat menjadi agen perubahan di lingkungan sekolah. Sekolah dan pendidik perlu fokus meningkatkan pemahaman dan kemampuan berpikir kritis peserta didik, serta mendorong mereka berperan aktif dan bersemangat. Pembelajaran sosial emosional memberi dasar bagi pembelajaran yang positif dan dapat meningkatkan kemampuan peserta didik; guru adalah agen yang mencontohkan dan mengajarkan kemampuan sosial emosional tersebut.',
        ),
        daftar(
          [
            'Apa tantangan bagi guru untuk menjadi contoh atau teladan, khususnya dalam hal sosial emosional?',
            'Kasus apa yang pernah Anda amati dalam proses belajar mengajar terkait hal tersebut?',
            'Bagaimana sekolah dapat mendukung pembelajaran sosial emosional, dan apa tantangannya bagi sekolah?',
            'Apakah karakteristik peserta didik memengaruhi penerapan pembelajaran sosial emosional? Bagaimana menghadapi kendalanya?',
          ],
          'Lembar diskusi kelompok',
          true,
        ),
        p(
          '**Belajar dari film.** Buku ajar mengajak Anda mengingat film **Laskar Pelangi**, yang memberi gambaran profil seorang guru dan situasi sekolahnya. Catat hal penting yang muncul di pikiran Anda, lalu kaitkan dengan peran guru sebagai agen perubahan. Sebagai alternatif, buku ajar menyebut film **Negeri 5 Menara** dan **Sokola Rimba**. Pertanyaan kuncinya: bagaimana perilaku guru sebagai agen perubahan berhubungan dengan pembelajaran sosial emosional?',
        ),
        kotak(
          'penting',
          'Bila belum pernah menonton filmnya, Anda dapat memakai kisah guru inspiratif yang Anda kenal langsung. Yang dianalisis adalah perilaku guru: bagaimana ia membangun hubungan peduli, mengelola emosi, dan menumbuhkan semangat peserta didik.',
        ),
        kotak(
          'contoh',
          'Di sebuah SMK, guru RPL melihat beberapa peserta didik putus asa karena program mereka terus error. Alih-alih menegur, guru bercerita tentang kesalahan yang pernah ia buat saat belajar pemrograman, lalu mengajak kelas menganggap error sebagai petunjuk. Perlahan, peserta didik lebih berani bertanya. Guru di sini menjadi teladan dalam mengelola frustrasi.',
          'Ilustrasi konteks SMK (bukan isi buku ajar)',
        ),
        p(
          'Saat berdiskusi, ingat tiga hal dari Novick, Kress, dan Elias: kepedulian sebagai dasar, emosi yang memengaruhi suasana belajar, serta tujuan dan pemecahan masalah yang memberi arah. Gunakan ketiganya sebagai lensa untuk menganalisis kasus maupun film.',
        ),
      ],
      poin: [
        'Penerapan keterampilan sosial emosional dipengaruhi tantangan guru, dukungan sekolah, dan karakteristik peserta didik.',
        'Guru yang memiliki kemampuan sosial emosional baik dapat menjadi agen perubahan.',
        'Sekolah perlu menumbuhkan pemahaman, berpikir kritis, dan keaktifan peserta didik.',
        'Kisah guru dalam film (Laskar Pelangi, Negeri 5 Menara, Sokola Rimba) dapat dianalisis sebagai contoh agen perubahan.',
      ],
      tugas: {
        petunjuk:
          'Kerjakan sendiri, lalu sebaiknya diskusikan dengan satu atau dua rekan guru dan lengkapi jawaban Anda.',
        isian: [
          'Apa tantangan terbesar Anda untuk menjadi teladan dalam hal sosial emosional? Sertakan satu kasus yang pernah Anda alami atau amati.',
          'Bagaimana sekolah Anda dapat mendukung pembelajaran sosial emosional, dan apa tantangannya?',
          'Dari film atau kisah guru inspiratif yang Anda kenal, perilaku apa yang menunjukkan guru sebagai agen perubahan? Kaitkan dengan pembelajaran sosial emosional.',
        ],
      },
      cek: [
        Q(
          'Menurut rangkuman buku ajar, sekolah dan pendidik sebagai agen perubahan perlu fokus pada ...',
          [
            'Meningkatkan pemahaman dan kemampuan berpikir kritis peserta didik serta mendorong mereka aktif.',
            'Menambah jumlah ujian agar peserta didik disiplin.',
            'Mengurangi interaksi guru dengan peserta didik.',
            'Menyeragamkan cara belajar semua peserta didik.',
          ],
        ),
        Q(
          'Film yang disebut buku ajar sebagai bahan refleksi guru sebagai agen perubahan adalah ...',
          ['Laskar Pelangi, Negeri 5 Menara, dan Sokola Rimba', 'Hanya film dokumenter luar negeri', 'Film animasi anak-anak', 'Rekaman rapat dinas pendidikan'],
        ),
      ],
      sumber: `${BA}, subbab 2.3 (dengan rangkuman Materi 2 subbab 2.2)`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm4t2s4',
      alur: 'demonstrasi',
      judul: 'Guru sebagai Teladan: Mempraktikkan Teknik Mindfulness',
      menit: 20,
      tujuan: [
        'Mempraktikkan tiga teknik mindfulness untuk mengelola emosi guru.',
        'Menyajikan hasil analisis tentang guru sebagai agen perubahan secara menarik.',
      ],
      bacaan: [
        p(
          'Demonstrasi kontekstual mengarahkan Anda merancang peragaan bagaimana guru berperan membentuk sosial emosional yang baik di sekolah, sekaligus mempraktikkan metode mengelola emosi sebagai dasar menyusun modul ajar/RPP. Mulailah dari diri sendiri dengan tiga teknik mindfulness (Conden & Gonchar, 2017):',
        ),
        daftar(
          [
            '**Two feet one breath** – ambil posisi nyaman (berdiri, duduk bersila, atau di kursi), pejamkan mata, rileks, dan pikirkan hal positif. Tarik napas panjang sekitar 10 detik, tahan 5 detik, lalu hembuskan perlahan.',
            '**Set intentions** – duduk tenang, tarik dan hembuskan napas sampai tenang. Ingat kembali tujuan dan niat utama Anda sebagai pengajar. Tuliskan, lalu tempel di tempat yang mudah terlihat.',
            '**"I am aware" technique** – cari tempat tenang, tutup mata, sadari keberadaan Anda dan emosi yang dirasakan. Pikirkan pekerjaan Anda: apa yang sudah baik dalam mengajar, apa yang perlu ditingkatkan, dan peristiwa penting (critical incident) apa yang mengingatkan Anda. Tuliskan hasil perenungan itu.',
          ],
          'Tiga teknik mindfulness',
          true,
        ),
        p(
          '**Aktivitas tambahan.** Berjalanlah mengelilingi gedung sekolah (atau bayangkan kelas daring Anda). Tengok kelas-kelas dan bayangkan peserta didik di dalamnya. Lalu tanyakan pada diri sendiri: kapan saya merasakan emosi positif seperti bangga, bahagia, dan bersemangat? Kapan saya merasakan emosi negatif? Apa pemicunya dalam pekerjaan saya?',
        ),
        p(
          '**Presentasi kelompok.** Buku ajar meminta kelompok mempresentasikan hasil diskusi dan analisis film tentang guru sebagai agen perubahan selama 10–15 menit, secara lisan atau pameran hasil kerja (gallery walk), dan dibuat menarik, misalnya dengan lagu atau video. Penilaiannya memakai rubrik berikut:',
        ),
        tabel(
          ['Indikator', 'Bobot', 'Yang dilihat'],
          [
            ['Penguasaan materi', '40%', 'Menjelaskan dengan baik dan lancar, ada eksplorasi dan perbandingan, ada hal baru.'],
            ['Penyajian/interaksi', '30%', 'Menarik dan interaktif (video, role play, inovasi lain), melibatkan penonton.'],
            ['Kesimpulan/insight', '20%', 'Kesimpulan dan pemahaman yang tepat.'],
            ['Sumber/referensi', '10%', 'Ditulis rapi, minimal 10 tahun terakhir.'],
          ],
          'Rubrik penilaian presentasi kelompok',
        ),
        kotak(
          'contoh',
          'Di sekolah, presentasi ini dapat dibawakan dalam forum rapat guru atau kelompok kerja guru, misalnya lima menit "berbagi praktik baik" tentang teknik mindfulness yang sudah dicoba sebelum mengajar.',
          'Ilustrasi pelaksanaan di sekolah (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Two feet one breath: tarik napas ±10 detik, tahan 5 detik, hembuskan perlahan.',
        'Set intentions: ingat dan tuliskan kembali tujuan/niat utama sebagai pengajar.',
        '"I am aware": sadari emosi, apa yang sudah baik, dan apa yang perlu ditingkatkan.',
        'Kenali pemicu emosi positif dan negatif dalam pekerjaan Anda.',
        'Rubrik presentasi: materi 40%, penyajian 30%, insight 20%, referensi 10%.',
      ],
      tugas: {
        petunjuk:
          'Praktikkan ketiga teknik mindfulness (boleh dalam beberapa hari), lalu tuliskan hasilnya.',
        isian: [
          'Setelah mencoba "two feet one breath", apa yang Anda rasakan? Kapan teknik ini paling berguna di hari mengajar Anda?',
          'Tuliskan niat dan tujuan utama Anda sebagai pengajar (hasil "set intentions").',
          'Hasil "I am aware": apa yang sudah baik dalam cara Anda mengajar, apa yang perlu ditingkatkan, dan peristiwa apa yang memicunya?',
          'Kapan Anda paling sering merasakan emosi positif dan negatif di sekolah, dan apa pemicunya?',
        ],
      },
      cek: [
        Q(
          'Teknik mindfulness yang dilakukan dengan mengingat kembali tujuan dan niat utama sebagai pengajar, lalu menuliskannya, adalah ...',
          ['Set intentions', 'Two feet one breath', '"I am aware" technique', 'Critical inquiry'],
        ),
        Q(
          'Dalam teknik two feet one breath, langkah pernapasan yang dicontohkan buku ajar adalah ...',
          [
            'Tarik napas panjang sekitar 10 detik, tahan 5 detik, lalu hembuskan perlahan.',
            'Bernapas cepat berulang kali selama satu menit.',
            'Menahan napas selama mungkin tanpa menghembuskan.',
            'Bernapas lewat mulut sambil berjalan cepat.',
          ],
        ),
        Q(
          'Indikator dengan bobot terbesar pada rubrik presentasi kelompok adalah ...',
          ['Penguasaan materi (40%)', 'Penyajian/interaksi (30%)', 'Kesimpulan/insight (20%)', 'Sumber/referensi (10%)'],
        ),
      ],
      sumber: `${BA}, subbab 2.4`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm4t2s5',
      alur: 'elaborasi',
      judul: 'Strategi Penerapan: Memperdalam Empati, Compassion, dan Mindfulness',
      menit: 20,
      tujuan: [
        'Menjelaskan mengapa empati perlu diimbangi compassion agar guru tidak tertekan.',
        'Mengenali ciri compassion dan cara pandang mindfulness dalam menghadapi tantangan mengajar.',
      ],
      pemantik: ['Konsep sosial emosional apa yang belum Anda pahami dan ingin Anda diskusikan dengan praktisi?'],
      bacaan: [
        p(
          'Pada tahap elaborasi, buku ajar menyarankan menghadirkan narasumber, misalnya guru penggerak, guru sekolah mitra, atau praktisi psikologi pendidikan, untuk berbagi cara menghadapi peserta didik yang beragam dan menciptakan lingkungan sekolah yang baik. Di sekolah, Anda dapat belajar dari rekan yang berpengalaman atau guru BK. Bekal untuk berdiskusi adalah pemahaman lebih dalam tentang EMC2 berikut.',
        ),
        p(
          '**Empati bisa melelahkan.** Keterampilan empati dapat menimbulkan stres bila guru tidak mampu membatasi diri dari emosi negatif orang lain. Karena itu empati perlu diimbangi **compassion** (welas asih): tetap merasakan dan memahami perasaan orang lain, tetapi dengan batasan. Menurut MacBeth dan Gumley (2012), jarak yang terbentuk berkat compassion membuat seseorang bisa fokus membantu secara objektif sekaligus mundur sejenak untuk mengamati situasi, sehingga dapat menentukan cara terbaik. Compassion juga mengurangi tekanan pribadi akibat respons berlebihan terhadap perasaan orang lain (Barton & Garvis, 2019).',
        ),
        tabel(
          ['Atribut', 'Artinya'],
          [
            ['Sensitivity', 'Responsif terhadap perasaan orang lain sehingga tahu bantuan apa yang dibutuhkan.'],
            ['Sympathy', 'Menunjukkan kepedulian terhadap orang lain.'],
            ['Empathy', 'Memahami perspektif orang lain.'],
            ['Motivation/caring', 'Menunjukkan respons peduli yang memotivasi orang lain.'],
            ['Distress tolerance', 'Menoleransi emosi sendiri saat melihat penderitaan orang lain tanpa merasa kewalahan.'],
            ['Non-judgement', 'Menerima kondisi atau perasaan orang lain tanpa frustrasi, marah, atau jijik.'],
          ],
          'Enam atribut compassion menurut Gilbert (Strauss dkk., 2016)',
        ),
        daftar(
          [
            'Mampu menerima diri sendiri, baik kelebihan maupun kelemahan.',
            'Mampu menerima kesalahan atau kegagalan sebagai hal umum yang juga dialami orang lain.',
            'Memiliki kesadaran tentang keterhubungan antara segala sesuatu.',
          ],
          'Ciri orang dengan compassion tinggi',
        ),
        p(
          '**Mindfulness** juga berarti memberi perhatian secara sengaja pada kondisi saat ini dengan rasa ingin tahu dan kebaikan: melihat kenyataan apa adanya, tidak dilebih-lebihkan atau dikurangi, tanpa menghakimi. Dengan begitu guru tidak larut dalam pikiran atau perasaan negatif dan dapat merespons secara objektif dan efektif. **Critical inquiry** melengkapinya: mengumpulkan informasi dan menilai berbagai sudut pandang sebelum menyimpulkan suatu situasi.',
        ),
        kotak(
          'contoh',
          'Seorang peserta didik Bisnis Digital menangis karena usaha daring kelompoknya gagal. Guru yang hanya berempati ikut sedih dan bingung. Guru yang ber-compassion tetap peduli, tetapi tenang mengajak peserta didik melihat apa yang bisa diperbaiki, dan menganggap kegagalan sebagai pengalaman yang wajar.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Empati tanpa batas dapat menimbulkan stres; perlu diimbangi compassion.',
        'Compassion memberi jarak sehat sehingga guru membantu secara objektif.',
        'Enam atribut compassion: sensitivity, sympathy, empathy, motivation/caring, distress tolerance, non-judgement.',
        'Mindfulness: melihat kenyataan apa adanya tanpa menghakimi, agar respons objektif dan efektif.',
        'Critical inquiry: kumpulkan informasi dan nilai berbagai sudut pandang sebelum menyimpulkan.',
      ],
      tugas: {
        petunjuk:
          'Tuliskan refleksi konsep. Pertanyaan Anda dapat didiskusikan dengan rekan guru, guru BK, atau narasumber yang berpengalaman.',
        isian: [
          'Konsep sosial emosional apa yang masih belum Anda pahami? Tuliskan sebagai pertanyaan untuk didiskusikan.',
          'Pernahkah Anda merasa lelah secara emosi karena ikut larut dalam masalah peserta didik? Bagaimana compassion dapat membantu Anda?',
          'Dari enam atribut compassion, mana yang sudah kuat pada diri Anda dan mana yang perlu dikembangkan?',
        ],
      },
      cek: [
        Q(
          'Mengapa empati perlu diimbangi compassion?',
          [
            'Agar guru tetap peduli tetapi memiliki batasan sehingga tidak tertekan dan dapat membantu secara objektif.',
            'Agar guru tidak perlu memahami perasaan peserta didik sama sekali.',
            'Karena compassion berarti menjauhi peserta didik yang bermasalah.',
            'Karena empati hanya berlaku bagi guru BK.',
          ],
        ),
        Q(
          'Kemampuan menerima kondisi atau perasaan orang lain tanpa menunjukkan frustrasi, marah, atau jijik disebut ...',
          ['Non-judgement', 'Distress tolerance', 'Sensitivity', 'Sympathy'],
        ),
        Q(
          'Salah satu ciri orang dengan compassion tinggi adalah ...',
          [
            'Menerima kesalahan atau kegagalan sebagai hal umum yang juga dialami orang lain.',
            'Tidak pernah mengakui kelemahan diri.',
            'Selalu menyalahkan diri sendiri atas setiap kegagalan.',
            'Menghindari keterlibatan dengan masalah orang lain.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 2.5 (dengan pendalaman dari subbab 2.2 dan ringkasan subbab 2.7)`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm4t2s6',
      alur: 'koneksi',
      judul: 'Penerapan SEL: Koneksi dengan Mapel Lain dan Kolaborasi Guru BK',
      menit: 20,
      tujuan: [
        'Mengaitkan pembelajaran sosial emosional (SEL) dengan mata pelajaran, hubungan interpersonal, dan metode pembelajaran.',
        'Menjelaskan peran guru BK dan bentuk kolaborasinya dengan guru mata pelajaran.',
      ],
      bacaan: [
        p(
          'Buku ajar meminta Anda membuat koneksi antara SEL dan topik lain, misalnya **hubungan interpersonal, kebahagiaan, dan metode pembelajaran**, dalam bentuk poster, infografis, atau peta pikiran. Salah satu koneksi terpenting adalah kerja sama dengan **guru Bimbingan Konseling (BK)**.',
        ),
        daftar(
          [
            '**Fasilitator pengembangan diri** – membantu peserta didik mengelola emosi, mengambil keputusan, dan berinteraksi.',
            '**Konselor** – mendampingi peserta didik mengatasi tantangan emosional dan sosial, mengenali perasaan, serta mengelola stres dan konflik.',
            '**Penyedia lingkungan yang mendukung** – membantu menciptakan iklim sekolah yang aman dan inklusif.',
            '**Penyusun program SEL** – merancang pelatihan keterampilan sosial, pengelolaan emosi, empati, dan kerja sama.',
            '**Penghubung** – menjembatani peserta didik, guru, orang tua, dan pihak sekolah.',
          ],
          'Peran guru BK dalam pengembangan SEL',
        ),
        daftar(
          [
            'Pelatihan bersama, misalnya lokakarya pengelolaan emosi, komunikasi, serta pencegahan dan penyelesaian konflik di kelas.',
            'Integrasi SEL dalam mapel; buku ajar mencontohkan guru bahasa Indonesia melatih empati lewat analisis karakter cerita, dan guru matematika melatih berpikir kritis serta keputusan yang bijaksana.',
            'Kegiatan penguatan keterampilan sosial: kerja kelompok, diskusi, atau proyek sosial.',
            'Penyuluhan kepada orang tua tentang mendukung SEL di rumah.',
          ],
          'Bentuk kolaborasi guru mapel dan guru BK',
        ),
        tabel(
          ['Langkah', 'Isi singkat'],
          [
            ['1. Identifikasi kebutuhan', 'Diskusi antarguru; survei atau wawancara peserta didik tentang tantangan sosial emosional mereka.'],
            ['2. Program pelatihan bersama', 'Rancang pelatihan SEL bagi guru dan cara mengintegrasikannya ke pembelajaran.'],
            ['3. Integrasi dalam kurikulum', 'Temukan titik masuk SEL di tiap mapel (misalnya empati dan toleransi di PPKn); buat bahan ajar yang memuat SEL.'],
            ['4. Kegiatan sosial emosional', 'Proyek kelompok, diskusi, atau drama, didampingi guru BK.'],
            ['5. Evaluasi dan refleksi', 'Umpan balik dari peserta didik, guru, dan orang tua; pertemuan refleksi.'],
            ['6. Penyuluhan orang tua', 'Tips praktis mendampingi anak di rumah.'],
          ],
          'Contoh rencana aksi kolaborasi SEL dari buku ajar',
        ),
        kotak(
          'contoh',
          'Guru produktif RPL dan guru BK sepakat: saat proyek kelompok membuat aplikasi, guru BK hadir di satu pertemuan untuk melatih cara menyampaikan kritik dan menyelesaikan konflik tim. Guru mapel lalu menilai kerja sama dengan lembar observasi yang disusun bersama.',
          'Ilustrasi konteks SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'SEL terkait dengan hubungan interpersonal, kebahagiaan, metode pembelajaran, dan semua mapel.',
        'Guru BK berperan sebagai fasilitator, konselor, penyedia lingkungan suportif, penyusun program, dan penghubung.',
        'Kolaborasi: pelatihan bersama, integrasi SEL di mapel, kegiatan penguatan, penyuluhan orang tua.',
        'Rencana aksi kolaborasi: identifikasi kebutuhan, pelatihan, integrasi kurikulum, kegiatan, evaluasi, penyuluhan orang tua.',
      ],
      tugas: {
        petunjuk: 'Buat koneksi antar materi secara tertulis. Anda boleh membuat peta pikirannya di kertas.',
        isian: [
          'Apa kaitan SEL dengan mata pelajaran yang Anda ajarkan? Sebutkan satu materi yang cocok menjadi titik masuk SEL.',
          'Bentuk kolaborasi apa yang paling mungkin Anda lakukan bersama guru BK di sekolah ini?',
        ],
      },
      cek: [
        Q(
          'Langkah pertama dalam contoh rencana aksi kolaborasi SEL adalah ...',
          [
            'Mengidentifikasi kebutuhan dan tujuan pengembangan SEL, misalnya lewat diskusi guru dan survei peserta didik.',
            'Langsung mengadakan drama sekolah.',
            'Membagikan rapor kepada orang tua.',
            'Menghapus mapel yang tidak terkait SEL.',
          ],
        ),
        Q(
          'Peran guru BK sebagai penghubung berarti ...',
          [
            'Menjembatani peserta didik, guru, orang tua, dan pihak sekolah agar pengembangan SEL berjalan baik.',
            'Menggantikan guru mapel saat berhalangan.',
            'Mengurus administrasi penerimaan peserta didik baru.',
            'Menentukan nilai akhir semua mata pelajaran.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 2.6 dan Materi 3 subbab 2.2 (kolaborasi guru dengan guru BK)`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm4t2s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Rencana Pembelajaran Berbasis EMC2',
      menit: 25,
      tujuan: [
        'Menyusun program pengembangan sosial emosional untuk diri sendiri sebagai guru.',
        'Merancang kegiatan kelas berbasis EMC2 beserta tantangan dan cara mengukurnya.',
      ],
      bacaan: [
        p(
          '**Ringkasan topik.** Belajar sosial emosional adalah proses mengenali dan mengelola emosi, menyelesaikan masalah, membangun relasi yang baik, berempati, membuat keputusan yang tepat, dan bertanggung jawab. Tujuannya preventif dan promotif. CASEL merumuskan lima kompetensi: kesadaran diri, manajemen diri, pengambilan keputusan yang bertanggung jawab, kesadaran sosial, dan keterampilan sosial. PSE dapat diajarkan secara rutin, terintegrasi dalam mapel, dan menjadi budaya sekolah. Agar guru mampu menjadi teladan, ia mengasah **EMC2**.',
        ),
        tabel(
          ['Kompetensi', 'Inti untuk guru'],
          [
            ['Empathy', 'Memahami cara orang lain berpikir dan merasa melalui pengambilan perspektif. Ada empati kognitif (memahami pikiran dan keyakinan orang lain) dan afektif (merasakan perasaan orang lain).'],
            ['Mindfulness', 'Memberi perhatian secara sengaja pada saat ini, menerima kenyataan apa adanya tanpa menghakimi.'],
            ['Compassion', 'Terbuka terhadap penderitaan diri dan orang lain secara tidak defensif dan tidak menghakimi, dengan keterlibatan kognitif dan emosional.'],
            ['Critical Inquiry', 'Mengumpulkan informasi dan mengevaluasi berbagai ide atau perspektif agar analisis situasi tepat.'],
          ],
          'EMC2 dalam ringkasan buku ajar',
        ),
        p(
          'Aksi nyata topik ini terdiri dari dua bagian. **Pertama, program untuk diri sendiri:** apa yang perlu Anda persiapkan untuk mengajar, apa kelebihan dan kekurangan Anda terkait emosi, dan bagaimana Anda akan mengembangkan kemampuan sosial emosional. **Kedua, rencana kelas:** kegiatan pembelajaran berbasis EMC2 yang akan Anda jalankan, lengkap dengan tantangan yang mungkin dihadapi.',
        ),
        kotak(
          'contoh',
          'Rencana: setiap awal pelajaran produktif, guru melakukan "two feet one breath" bersama kelas selama satu menit (mindfulness), lalu peserta didik menuliskan satu perasaan hari itu (empati dan kesadaran diri). Saat review proyek, peserta didik wajib memberi masukan dengan prinsip tidak menghakimi (compassion) dan menyertakan alasan berbasis data uji (critical inquiry). Tantangan: peserta didik merasa canggung di awal; waktu pelajaran terbatas. Ukuran keberhasilan: catatan observasi suasana review dan refleksi peserta didik setelah empat pekan.',
          'Ilustrasi rencana di kelas SMK (bukan isi buku ajar)',
        ),
        kotak(
          'penting',
          'Menjadi teladan berarti mempraktikkan dulu sebelum mengajarkan. Rencana untuk kelas akan lebih kuat bila Anda juga menjalankan program pengembangan diri Anda sendiri.',
        ),
      ],
      poin: [
        'Aksi nyata = program pengembangan sosial emosional diri + rencana kelas berbasis EMC2.',
        'Kenali kelebihan dan kekurangan Anda terkait emosi sebelum merancang kegiatan kelas.',
        'Rencana kelas memuat kegiatan, tantangan yang mungkin muncul, dan cara mengukur keberhasilan.',
        'Guru yang mempraktikkan EMC2 pada dirinya menjadi teladan nyata bagi peserta didik.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana aksi nyata Anda. Setelah dijalankan, kembali ke sesi ini dan lengkapi refleksinya.',
        isian: [
          'Program untuk diri sendiri: apa kelebihan dan kekurangan Anda terkait emosi, dan langkah apa yang akan Anda lakukan untuk mengembangkannya?',
          'Rencana kelas berbasis EMC2: apa kegiatannya, di kelas dan mapel apa, serta kapan dilaksanakan?',
          'Tantangan apa yang mungkin Anda hadapi, dan bagaimana Anda mengukur keberhasilan rencana ini?',
          'Refleksi setelah pelaksanaan: apa yang berhasil, apa yang sulit, dan apa yang akan Anda ubah?',
        ],
      },
      cek: [
        Q(
          'Aksi nyata pada topik Peran Guru sebagai Teladan meminta guru menyusun ...',
          [
            'Program pengembangan sosial emosional untuk diri sendiri dan rencana pembelajaran berbasis EMC2 beserta tantangannya.',
            'Laporan keuangan kegiatan kelas.',
            'Soal ujian akhir semester saja.',
            'Daftar hukuman bagi peserta didik yang melanggar.',
          ],
        ),
        Q(
          'Menurut ringkasan buku ajar, empati afektif adalah ...',
          [
            'Kemampuan merasakan perasaan orang lain.',
            'Kemampuan memahami pikiran dan keyakinan orang lain tentang suatu hal.',
            'Kemampuan mengumpulkan dan mengevaluasi informasi.',
            'Kemampuan menenangkan diri dengan pernapasan.',
          ],
        ),
      ],
      sumber: `${BA}, subbab 2.7`,
    },
  ],
  tes: [
    Q(
      'Pernyataan yang paling tepat tentang keteladanan guru adalah ...',
      [
        'Peserta didik memperoleh pembelajaran bermakna dengan meniru hal baik dari guru, termasuk cara mengelola emosi.',
        'Keteladanan hanya berkaitan dengan penampilan dan kerapian guru.',
        'Keteladanan tidak diperlukan bila materi pelajaran sudah dikuasai.',
        'Keteladanan cukup ditunjukkan saat upacara sekolah.',
      ],
    ),
    Q(
      'Seorang guru menjelaskan tujuan setiap aktivitas di awal pelajaran sehingga peserta didik lebih termotivasi. Ini sesuai dengan poin Novick, Kress, dan Elias tentang ...',
      [
        'Tujuan dan pemecahan masalah yang memberi arah dan energi belajar.',
        'Kepedulian sebagai dasar pembelajaran.',
        'Emosi yang memengaruhi suasana belajar.',
        'Pentingnya hukuman yang konsisten.',
      ],
    ),
    Q(
      'EMC2 dirumuskan oleh ...',
      [
        'UNESCO dan Mahatma Gandhi Institute of Education',
        'CASEL dan Kemendikbud',
        'Goleman dan Gardner',
        'Novick, Kress, dan Elias',
      ],
    ),
    Q(
      'Guru memahami bahwa peserta didiknya diam karena khawatir jawabannya salah, setelah mengamati dan menanyakan situasinya. Ini paling tepat disebut ...',
      ['Cognitive empathy', 'Emotional empathy', 'Distress tolerance', 'Set intentions'],
      'Empati kognitif: mengetahui dan memahami perasaan orang lain melalui pengumpulan informasi dan pemahaman perspektif.',
    ),
    Q(
      'Guru yang ikut larut dalam setiap masalah peserta didik hingga stres sebaiknya mengembangkan ...',
      [
        'Compassion, yaitu peduli dengan batasan sehingga dapat membantu secara objektif.',
        'Sikap tidak peduli agar tidak terbebani.',
        'Empati emosional yang lebih kuat lagi.',
        'Kebiasaan menghindari peserta didik bermasalah.',
      ],
    ),
    Q(
      'Atribut compassion "distress tolerance" berarti ...',
      [
        'Mampu menoleransi emosi diri saat melihat penderitaan orang lain tanpa merasa kewalahan.',
        'Mampu menunjukkan simpati dengan kata-kata.',
        'Mampu memahami perspektif orang lain.',
        'Mampu menerima perasaan orang lain tanpa marah.',
      ],
    ),
    Q(
      'Sebelum masuk kelas yang sulit, seorang guru duduk tenang dan mengingat kembali alasan ia memilih menjadi pengajar. Teknik yang ia gunakan adalah ...',
      ['Set intentions', 'Two feet one breath', '"I am aware" technique', 'Gallery walk'],
    ),
    Q(
      'Mindfulness dalam buku ajar paling tepat dimaknai sebagai ...',
      [
        'Melihat dan menerima kenyataan apa adanya tanpa menghakimi, sehingga respons menjadi objektif.',
        'Menekan semua emosi negatif agar tidak terlihat.',
        'Memikirkan masa lalu secara terus-menerus.',
        'Membandingkan diri dengan guru lain.',
      ],
    ),
    Q(
      'Contoh integrasi SEL dalam mapel yang disebut buku ajar adalah ...',
      [
        'Guru bahasa Indonesia melatih empati melalui analisis karakter dalam cerita.',
        'Guru BK menggantikan seluruh jam pelajaran matematika.',
        'Peserta didik dilarang berdiskusi agar fokus.',
        'Guru hanya menilai hasil akhir tanpa melihat proses.',
      ],
    ),
    Q(
      'Seorang guru ingin peserta didik menganalisis masalah proyek dengan mengumpulkan data dan menimbang berbagai pendapat sebelum memutuskan. Kompetensi EMC2 yang dilatih adalah ...',
      ['Critical Inquiry', 'Mindfulness', 'Compassion', 'Empathy'],
    ),
  ],
};
