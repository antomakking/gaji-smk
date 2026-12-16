import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SB = 'Buku Ajar Filosofi Pendidikan dan Pendidikan Nilai (PPG 2025), Topik 1';

export const TOPIK: Topik = {
  id: 'm1t1',
  judul: 'Filsafat Pancasila dan Pemikiran Ki Hadjar Dewantara sebagai Landasan Pendidikan Nasional',
  ringkas:
    'Menggali visi pribadi sebagai guru, memahami pokok pikiran Ki Hadjar Dewantara dan Pancasila sebagai landasan pendidikan nasional, menguatkan budi pekerti lewat Trisentra/Catur Pusat Pendidikan, mendidik sesuai kodrat alam dan kodrat zaman, serta menyikapi keberagaman dengan Asas Trikon.',
  tujuan: [
    'Memahami filosofi pendidikan Indonesia berdasarkan pokok pemikiran Ki Hadjar Dewantara.',
    'Memahami Filsafat Pancasila sebagai landasan filosofi pendidikan Indonesia.',
    'Menerapkan filosofi pendidikan Ki Hadjar Dewantara sebagai landasan dalam merancang pembelajaran.',
    'Menyikapi keberagaman nilai yang muncul dengan berlandaskan nilai-nilai ke-Indonesia-an.',
  ],
  sesi: [
    // ───────────────────────── S1 MULAI DARI DIRI
    {
      id: 'm1t1s1',
      alur: 'mulai',
      judul: 'Mengenal Diri Sendiri: Siapa Dirimu sebagai Guru?',
      menit: 15,
      tujuan: [
        'Merefleksikan motivasi, alasan, dan tujuan pribadi menjadi guru.',
        'Mengevaluasi diri sebagai pendidik sebelum mempelajari filosofi pendidikan.',
      ],
      pemantik: ['Apa motivasi, alasan, dan tujuan Anda memilih profesi guru?'],
      bacaan: [
        p('Sebelum mempelajari filosofi pendidikan dan pendidikan nilai, kita mulai dari diri sendiri. Coba tengok kembali perjalanan Anda: dulu sebagai peserta didik, lalu suatu saat memutuskan menjadi pendidik. Apa yang sebenarnya mendorong keputusan itu? Pertanyaan sederhana ini penting, karena cara kita mendidik sangat dipengaruhi oleh **visi pribadi** yang kita bawa ke kelas setiap hari.'),
        p('Buku ajar mengajak guru merenung dengan jujur menggunakan **Diagram Y**, yaitu tiga pertanyaan reflektif yang saling melengkapi:'),
        daftar(
          [
            '**Apa motivasimu menjadi guru?** Dorongan dari dalam yang membuat Anda bertahan dan bersemangat.',
            '**Apa alasanmu menjadi guru?** Peristiwa, pengalaman, atau pertimbangan yang membuat Anda memilih profesi ini.',
            '**Apa tujuanmu menjadi guru?** Hal yang ingin Anda capai dan wariskan lewat profesi ini.',
          ],
          'Diagram Y: Mengenal Diri Sendiri',
        ),
        p('Jawaban setiap guru pada diagram ini mencerminkan **visi dan misi pribadinya** sebagai pendidik. Ada yang berangkat dari pengalaman masa lalu selama bersekolah, ada yang berangkat dari kepeduliannya pada kondisi pendidikan saat ini, dan ada yang berangkat dari impian tentang pendidikan di masa depan. Buku ajar menegaskan bahwa **semuanya adalah alasan yang sah dan otentik** untuk berkarier di dunia pendidikan. Jadi tidak ada jawaban benar atau salah, yang penting jujur.'),
        daftar(
          [
            'Apakah tujuan saya menjadi guru sudah tercapai?',
            'Persiapan apa yang saya lakukan agar dapat mengikuti materi ini dengan baik?',
            'Apa yang saya harapkan setelah mempelajari Filosofi Pendidikan dan Pendidikan Nilai?',
          ],
          'Evaluasi diri tahap pertama',
          true,
        ),
        p('Setelah itu, buku ajar mengajak guru mendalami perannya sebagai pendidik dengan tiga pertanyaan cermin. Ketiganya akan menjadi benang merah seluruh topik ini: menjadi **pembelajar sepanjang hayat**, mampu **menuntun kekuatan kodrat anak**, dan tetap **relevan dengan konteks zaman**.'),
        kotak('penting', 'Tuliskan jawaban Anda apa adanya. Jawaban ini akan Anda bandingkan kembali dengan pokok pikiran Ki Hadjar Dewantara pada sesi berikutnya, untuk melihat apakah visi pribadi Anda sejalan dengan visi pendidikan nasional.'),
        kotak(
          'contoh',
          'Seorang guru produktif RPL dulu bekerja sebagai pemrogram. Motivasinya: senang melihat siswa berhasil menjalankan program pertamanya. Alasannya: melihat banyak lulusan yang belum siap kerja. Tujuannya: lulusan SMK yang terampil sekaligus jujur dalam bekerja. Jawaban seperti ini sudah menggambarkan visi pribadi yang jelas.',
          'Ilustrasi (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Cara mendidik dipengaruhi visi pribadi guru; karena itu belajar dimulai dari refleksi diri.',
        'Diagram Y memuat tiga pertanyaan: motivasi, alasan, dan tujuan menjadi guru.',
        'Visi bisa berangkat dari pengalaman masa lalu, kepedulian masa kini, atau impian masa depan; semuanya sah dan otentik.',
        'Tiga cermin peran guru: pembelajar sepanjang hayat, menuntun kodrat anak, dan relevan dengan zaman.',
      ],
      tugas: {
        petunjuk: 'Jawablah dengan jujur dan singkat (3–5 kalimat per kotak). Jawaban ini menjadi “peta awal” yang akan Anda tengok lagi di akhir topik.',
        isian: [
          'Diagram Y: Apa motivasi, alasan, dan tujuan Anda menjadi guru?',
          'Apakah tujuan Anda menjadi guru sudah tercapai? Apa buktinya, dan apa yang belum?',
          'Cermin diri: Sejauh mana Anda sudah menjadi pembelajar sepanjang hayat, mampu menuntun kekuatan kodrat anak, dan relevan dengan konteks zaman?',
          'Apa yang Anda harapkan setelah mempelajari Filosofi Pendidikan dan Pendidikan Nilai?',
        ],
      },
      cek: [
        Q(
          'Menurut buku ajar, bagaimana menilai jawaban guru tentang alasannya menjadi guru (pengalaman masa lalu, kepedulian masa kini, atau impian masa depan)?',
          [
            'Semuanya alasan yang sah dan otentik untuk berkarier di dunia pendidikan',
            'Hanya alasan berdasarkan impian masa depan yang dianggap ideal',
            'Alasan berdasarkan pengalaman masa lalu kurang profesional',
            'Alasan harus sama dengan visi sekolah agar dianggap benar',
          ],
          'Buku ajar menyatakan ketiga sumber visi itu valid dan otentik; yang penting refleksinya jujur.',
        ),
        Q(
          'Tiga pertanyaan dalam Diagram Y “Mengenal Diri Sendiri” adalah tentang …',
          [
            'Motivasi, alasan, dan tujuan menjadi guru',
            'Kekuatan, kelemahan, dan peluang sebagai guru',
            'Materi, metode, dan media pembelajaran',
            'Fakta, perasaan, dan temuan setelah mengajar',
          ],
          'Diagram Y menanyakan apa motivasi, alasan, dan tujuan seseorang menjadi guru.',
        ),
      ],
      sumber: `${SB} Materi 1`,
    },
    // ───────────────────────── S2 EKSPLORASI KONSEP
    {
      id: 'm1t1s2',
      alur: 'konsep',
      judul: 'Pendidikan yang Memerdekakan dan Berpihak pada Peserta Didik',
      menit: 20,
      tujuan: [
        'Menjelaskan pokok-pokok pikiran Ki Hadjar Dewantara tentang tujuan pendidikan dan peran guru.',
        'Membandingkan visi pribadi dengan pokok pikiran Ki Hadjar Dewantara.',
      ],
      pemantik: [
        'Apakah visi saya tentang pendidikan sesuai dengan visi pendidikan nasional?',
        'Apakah tujuan pendidikan menurut saya sejalan dengan pemikiran Ki Hadjar Dewantara?',
        'Apakah pendidikan saat ini sesuai dengan yang saya impikan?',
      ],
      bacaan: [
        p('Setelah merumuskan visi pribadi, kini saatnya membandingkannya dengan pemikiran **Ki Hadjar Dewantara** (KHD), tokoh yang pemikirannya menjadi rujukan utama filosofi pendidikan Indonesia. Buku ajar merujuk biografi beliau berjudul *Dari Suwardi Suryaningrat sampai Ki Hajar Dewantara*, yang menunjukkan bahwa Suwardi Suryaningrat adalah nama beliau sebelum dikenal sebagai Ki Hadjar Dewantara.'),
        p('Menurut KHD, pendidikan adalah **daya upaya untuk memajukan tumbuhnya budi pekerti** (kekuatan batin, karakter), **pikiran, dan tubuh** anak. Pendidikan bertugas **menuntun** segala kekuatan kodrat yang ada pada anak, agar sebagai manusia dan sebagai anggota masyarakat mereka dapat mencapai **keselamatan dan kebahagiaan setinggi-tingginya**. Perhatikan kata kuncinya: guru *menuntun*, bukan memaksa atau mencetak. Kodrat dan potensi sudah ada pada anak; guru membantu potensi itu tumbuh sebaik mungkin.'),
        tabel(
          ['Pokok pikiran KHD', 'Artinya bagi guru'],
          [
            ['Tujuan: keselamatan dan kebahagiaan setinggi-tingginya', 'Ukuran keberhasilan bukan hanya nilai rapor, tetapi juga anak yang tumbuh utuh dan bahagia.'],
            ['Guru menuntun kodrat anak', 'Mengenal minat dan bakat anak, memfasilitasi belajar sesuai kebutuhan dan karakter belajarnya, serta membimbingnya berbudi pekerti mulia.'],
            ['Sistem among: asah, asih, asuh', 'Mengasah kemampuan, memberi kasih sayang, dan mengasuh dengan sabar.'],
            ['Pendidikan yang memerdekakan', 'Berorientasi pada kemandirian peserta didik, bukan ketergantungan pada guru.'],
            ['Berakar pada budaya bangsa dan menyenangkan', 'Suasana belajar yang nyaman dan menggembirakan, seperti semangat “Taman Siswa”.'],
          ],
          'Pokok-pokok pikiran Ki Hadjar Dewantara',
        ),
        p('Semua pokok pikiran itu bermuara pada satu sikap: **pendidikan yang berpihak pada anak**. Buku ajar menegaskan bahwa di abad informasi, peserta didik bisa belajar dari mana saja, sehingga guru tidak lagi sekadar sumber pengetahuan. Peran guru justru lebih besar dan strategis: **menuntun** peserta didik menjalani kodrat hidupnya sebaik mungkin.'),
        kotak('penting', 'Pendidikan yang ideal tidak hanya mencerdaskan, tetapi juga **memerdekakan**, membentuk karakter, dan memberdayakan manusia untuk berkontribusi positif bagi masyarakat.'),
        p('Pada sesi-sesi berikutnya Anda akan mempelajari pokok pikiran KHD lainnya secara lebih rinci: **budi pekerti** dan **Trisentra Pendidikan**, mendidik sesuai **kodrat alam dan kodrat zaman**, serta **Asas Trikon** untuk menyikapi keberagaman. Untuk sekarang, cukup pahami gagasan intinya: anak adalah pusat, guru adalah penuntun.'),
      ],
      poin: [
        'Pendidikan menurut KHD memajukan budi pekerti, pikiran, dan tubuh anak.',
        'Guru menuntun kekuatan kodrat anak agar mencapai keselamatan dan kebahagiaan setinggi-tingginya.',
        'Sistem among berisi nilai asah, asih, dan asuh.',
        'Pendidikan yang memerdekakan berorientasi pada kemandirian peserta didik.',
        'Di abad informasi, peran guru bergeser dari sumber pengetahuan menjadi penuntun.',
      ],
      tugas: {
        petunjuk: 'Bandingkan pokok pikiran KHD dengan jawaban Diagram Y Anda di sesi sebelumnya.',
        isian: [
          'Tuliskan minimal 3 pokok pikiran KHD yang berkaitan dengan tujuan pendidikan, peran guru, dan prinsip pembelajaran yang berpihak pada peserta didik.',
          'Apakah ada kesesuaian antara visi pribadi Anda dan pokok pikiran KHD? Jelaskan bagian yang sejalan dan yang belum.',
        ],
      },
      cek: [
        Q(
          'Menurut Ki Hadjar Dewantara, peran guru terhadap kodrat anak adalah …',
          [
            'Menuntun kekuatan kodrat anak agar tumbuh sebaik mungkin',
            'Mengganti kodrat anak sesuai keinginan guru',
            'Membentuk anak menjadi sama satu dengan yang lain',
            'Menyerahkan sepenuhnya kepada anak tanpa bimbingan',
          ],
          'Pendidikan menuntun segala kekuatan kodrat anak; guru tidak memaksa, tetapi juga tidak lepas tangan.',
        ),
        Q(
          'Nilai yang terkandung dalam sistem among adalah …',
          ['Asah, asih, dan asuh', 'Cipta, rasa, dan karsa', 'Kontinyu, konvergen, dan konsentris', 'Keluarga, sekolah, dan masyarakat'],
          'Sistem among mencakup nilai asah, asih, dan asuh. Kontinyu–konvergen–konsentris adalah Asas Trikon; keluarga–sekolah–masyarakat adalah Trisentra.',
        ),
        Q(
          'Mengapa peran guru di abad informasi disebut lebih besar dan strategis?',
          [
            'Karena peserta didik dapat belajar dari mana saja, sehingga guru berperan menuntun, bukan sekadar sumber pengetahuan',
            'Karena guru harus menguasai seluruh informasi di internet',
            'Karena peserta didik tidak lagi membutuhkan guru',
            'Karena tugas guru kini hanya mengawasi penggunaan teknologi',
          ],
        ),
      ],
      sumber: `${SB} Materi 2 dan Materi 3.7 (peran guru); pokok pikiran KHD dilengkapi dari Naskah Akademik Pembelajaran Mendalam (Landasan Pemikiran)`,
    },
    // ───────────────────────── S3 RUANG KOLABORASI
    {
      id: 'm1t1s3',
      alur: 'kolaborasi',
      judul: 'Pancasila sebagai Landasan Filosofi Pendidikan Nasional',
      menit: 20,
      tujuan: [
        'Menjelaskan nilai-nilai luhur Pancasila sebagai landasan filosofis pendidikan nasional.',
        'Mengaitkan Pancasila dengan konsep pendidikan budi pekerti Ki Hadjar Dewantara bersama rekan guru.',
      ],
      pemantik: ['Sejauh mana saya berperan sebagai pendidik yang mewariskan nilai-nilai luhur Pancasila?'],
      bacaan: [
        p('Bangsa Indonesia memiliki **Pancasila sebagai falsafah negara dan ideologi bangsa**. Karena itu, Pancasila selayaknya menjadi semangat dalam berkarya di segala bidang, termasuk pendidikan. Amanat ini juga tampak dalam **UU Sisdiknas No. 20 Tahun 2003**, yang menghendaki pendidikan mengembangkan potensi peserta didik menjadi manusia yang beriman dan bertakwa, berakhlak mulia, sehat, berilmu, cakap, kreatif, mandiri, demokratis, serta bertanggung jawab. Artinya, membentuk karakter dan nilai adalah **kewajiban** pendidikan, bukan tambahan.'),
        p('Buku ajar merumuskan lima nilai luhur Pancasila dengan istilah **“peri”**:'),
        tabel(
          ['Nilai luhur', 'Cakupannya'],
          [
            ['Peri ke-Tuhan-an', 'Mengakui dan menghormati keberadaan Tuhan Yang Maha Esa serta menjunjung tinggi toleransi antarumat beragama.'],
            ['Peri kemanusiaan', 'Menjunjung tinggi hak asasi manusia, keadilan, dan sikap saling menghormati.'],
            ['Peri kebangsaan', 'Mengembangkan semangat nasionalisme dan kebersamaan dalam keberagaman.'],
            ['Peri kerakyatan', 'Mengutamakan kepentingan masyarakat serta musyawarah dan mufakat dalam mengambil keputusan.'],
            ['Peri keadilan sosial', 'Menjamin kesejahteraan dan pemerataan bagi seluruh rakyat Indonesia.'],
          ],
          'Lima nilai luhur Pancasila',
        ),
        p('Pancasila berfungsi sebagai **sumber nilai utama** pendidikan karakter di Indonesia: pemersatu sekaligus pedoman. Bagaimana kaitannya dengan pemikiran KHD? Ingat, KHD memandang pendidikan sebagai upaya memajukan **budi pekerti** (kekuatan batin dan karakter), pikiran, dan tubuh anak. Nilai-nilai Pancasila memberi **isi dan arah** bagi budi pekerti tersebut, sedangkan pemikiran KHD memberi **cara**-nya: menuntun dengan asah, asih, dan asuh, sesuai kodrat anak.'),
        kotak('penting', 'Buku ajar mengajak guru bercermin: apakah dalam proses belajar sehari-hari kita sudah memperhatikan **kecerdasan budi pekerti (watak)** peserta didik, bukan hanya kecerdasan intelektualnya?'),
        kotak(
          'contoh',
          'Dalam proyek aplikasi kelas XI RPL, pembagian peran tim diputuskan lewat musyawarah (peri kerakyatan); siswa yang lebih mahir membantu temannya yang tertinggal (peri kemanusiaan); dan aplikasi yang dibuat memecahkan masalah warga sekitar sekolah (peri keadilan sosial). Nilai Pancasila hadir lewat cara belajar, bukan hanya lewat ceramah.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
        p('Sesi ini adalah **ruang kolaborasi**. Ajak satu atau dua rekan guru berdiskusi singkat. Bandingkan cara masing-masing menghadirkan nilai Pancasila di mata pelajaran yang berbeda, lalu catat masukan yang Anda peroleh.'),
      ],
      poin: [
        'Pancasila adalah falsafah negara dan ideologi bangsa sekaligus landasan filosofi pendidikan nasional.',
        'UU Sisdiknas No. 20 Tahun 2003 menegaskan pendidikan karakter dan nilai sebagai kewajiban.',
        'Lima nilai luhur: peri ke-Tuhan-an, kemanusiaan, kebangsaan, kerakyatan, dan keadilan sosial.',
        'Pancasila memberi isi dan arah budi pekerti; pemikiran KHD memberi cara menuntunnya.',
      ],
      tugas: {
        petunjuk: 'Diskusikan pertanyaan berikut dengan rekan guru di sekolah, lalu tuliskan hasilnya.',
        isian: [
          'Apa keterkaitan antara Pancasila sebagai landasan filosofi pendidikan nasional dan konsep pendidikan budi pekerti Ki Hadjar Dewantara?',
          'Sudahkah Anda memperhatikan kecerdasan budi pekerti atau watak peserta didik dalam proses belajar sehari-hari? Beri contoh.',
          'Sejauh mana Anda berperan mewariskan nilai-nilai luhur Pancasila? Nilai mana yang paling sering dan paling jarang Anda hadirkan?',
          'Masukan apa yang Anda peroleh dari rekan guru dalam diskusi ini?',
        ],
      },
      cek: [
        Q(
          'Musyawarah untuk mufakat dalam mengambil keputusan termasuk cakupan nilai …',
          ['Peri kerakyatan', 'Peri kebangsaan', 'Peri kemanusiaan', 'Peri keadilan sosial'],
          'Peri kerakyatan mencakup mengutamakan kepentingan masyarakat serta musyawarah dan mufakat.',
        ),
        Q(
          'Apa makna amanat UU Sisdiknas No. 20 Tahun 2003 bagi pendidikan karakter menurut buku ajar?',
          [
            'Pendidikan karakter dan nilai adalah kewajiban pendidikan',
            'Pendidikan karakter hanya tugas guru agama dan PPKn',
            'Pendidikan karakter cukup dilakukan di rumah',
            'Pendidikan karakter bersifat pilihan bagi sekolah kejuruan',
          ],
        ),
      ],
      sumber: `${SB} Materi 3; rincian nilai Pancasila dan UU Sisdiknas dari Topik 2 Materi 2`,
    },
    // ───────────────────────── S4 DEMONSTRASI KONTEKSTUAL
    {
      id: 'm1t1s4',
      alur: 'demonstrasi',
      judul: 'Penguatan Budi Pekerti melalui Tri Sentra Pendidikan',
      menit: 25,
      tujuan: [
        'Menjelaskan konsep Trisentra Pendidikan dan perkembangannya menjadi Catur Pusat Pendidikan.',
        'Menganalisis hubungan antarpusat pendidikan di sekolah sendiri.',
      ],
      pemantik: ['Cara pendidikan seperti apa yang dapat dijalankan di dalam dan di luar sekolah untuk menghidupkan kecerdasan sosial anak?'],
      bacaan: [
        p('Berita tentang pelajar yang terlibat tawuran, kecanduan game daring hingga membolos berbulan-bulan, atau terpapar judi daring mengingatkan kita: pendidikan budi pekerti sangat dibutuhkan, dan **guru serta sekolah memegang peran besar**. Namun sekolah tidak bisa bekerja sendirian.'),
        p('Dalam tulisannya tentang **Sistem Trisentra** (majalah *Wasita*, 1935), KHD menjelaskan bahwa anak hidup dalam **tiga lingkungan pergaulan** yang amat penting. Keberhasilan pendidikan tidak bisa disandarkan pada pendidik saja, tetapi juga pada lingkungan dan suasana belajarnya.'),
        tabel(
          ['Pusat', 'Peran utama', 'Catatan KHD'],
          [
            ['Keluarga', 'Mendidik budi pekerti dan perilaku sosial', 'Pusat pendidikan pertama dan terpenting; ikatan kasih di keluarga tak tertandingi lembaga mana pun.'],
            ['Perguruan (sekolah)', 'Mendidik sisi intelektual', 'Bisa menjadi lembaga “tidak berjiwa” bila hanya mengajarkan ilmu tanpa budi pekerti; sekolah harus menyatukan keluarga dan masyarakat.'],
            ['Pergaulan pemuda (masyarakat)', 'Membentuk watak dan pengendalian diri', 'Kuat pengaruhnya pada usia sekitar 14–20 tahun karena unsur solidaritas; perlu diperhatikan orang tua dan guru.'],
          ],
          'Trisentra Pendidikan',
        ),
        p('Ketiga pusat ini harus **bersatu, bekerja sama, dan memiliki visi yang sama**. Setiap pusat memahami kewajibannya dan mengakui hak pusat lainnya. Beberapa langkah yang disarankan KHD antara lain:'),
        daftar([
          'Sekolah menjadi perantara antara keluarga dan lingkungan pergaulan anak.',
          'Guru menjadi penasihat keluarga dalam hal pengajaran, sekaligus penasihat dan pembimbing anak.',
          'Sekolah memfasilitasi pertemuan dan tempat belajar orang tua; guru membimbing kegiatan luar sekolah seperti olahraga dan kesenian.',
          'Para guru memiliki visi dan pemahaman yang sama tentang pendidikan.',
          'Orang tua membentuk majelis orang tua dan mendukung kegiatan pendidikan; murid taat pada peraturan sekolah.',
        ]),
        p('Seiring perkembangan zaman, konsep ini berkembang menjadi **Catur Pusat Pendidikan**. Dalam siaran pers Kemendikdasmen (Desember 2024), keempat pusat itu adalah **rumah, sekolah, masyarakat, dan media sosial**. Media sosial menjadi pusat keempat karena anak kini bersosialisasi secara daring tanpa batas ruang dan waktu, sehingga terjadi pertukaran budaya dan nilai. Buku ajar juga mencatat bahwa jauh sebelumnya, **Nyai Ahmad Dahlan** telah mempelopori gagasan “Catur Pusat” dengan lingkungan tempat ibadah sebagai pusat keempat.'),
        kotak(
          'contoh',
          'Siswa Bisnis Digital aktif berjualan dan berinteraksi di media sosial. Guru dapat menjadikannya ruang pendidikan budi pekerti: membahas kejujuran dalam deskripsi produk, sopan santun membalas komentar pelanggan, dan bijak memilih konten, sambil berkomunikasi dengan orang tua tentang kebiasaan daring anak.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Trisentra: keluarga, sekolah, dan pergaulan pemuda (masyarakat).',
        'Keluarga mendidik budi pekerti; sekolah mendidik intelektual; pergaulan membentuk watak dan pengendalian diri.',
        'Sekolah harus menjadi pusat yang menyatukan, bukan menjauhkan anak dari keluarga dan masyarakat.',
        'Catur Pusat Pendidikan menambahkan media sosial sebagai pusat keempat.',
        'Keberhasilan pendidikan menuntut visi yang sama dan kerja sama antarpusat.',
      ],
      tugas: {
        petunjuk: 'Terapkan konsep Trisentra dan Catur Pusat pada sekolah Anda sendiri. Jika memungkinkan, diskusikan dengan rekan guru.',
        isian: [
          'Bagaimana pola hubungan antara keluarga, sekolah, masyarakat, dan media sosial dalam konteks sekolah Anda saat ini?',
          'Bagaimana memastikan bahwa pusat-pusat pendidikan di sekolah Anda memiliki visi dan misi yang sama?',
          'Apa yang dapat dilakukan agar tercipta kerja sama yang harmonis antarpusat pendidikan?',
          'Apa peran Anda sebagai guru dalam konsep Trisentra dan Catur Pusat Pendidikan? Sudahkah Anda menjalankannya?',
        ],
      },
      cek: [
        Q(
          'Menurut KHD, pusat pendidikan yang pertama dan terpenting adalah …',
          ['Keluarga', 'Sekolah', 'Pergaulan pemuda', 'Media sosial'],
          'Keluarga adalah pusat pendidikan pertama dan terpenting; ikatan kasih di keluarga tidak dapat disamai lembaga mana pun.',
        ),
        Q(
          'Kapan sekolah berisiko menjadi lembaga yang “tidak berjiwa”?',
          [
            'Bila hanya menghadirkan ilmu pengetahuan tanpa pendidikan budi pekerti dan budi kemasyarakatan',
            'Bila terlalu sering mengundang orang tua ke sekolah',
            'Bila guru menjadi pembimbing kegiatan luar sekolah',
            'Bila sekolah memperhatikan pergaulan anak di masyarakat',
          ],
        ),
        Q(
          'Dalam Catur Pusat Pendidikan versi Kemendikdasmen, pusat keempat setelah rumah, sekolah, dan masyarakat adalah …',
          ['Media sosial', 'Dunia usaha dan industri', 'Organisasi siswa', 'Lembaga bimbingan belajar'],
          'Media sosial menjadi pusat keempat karena anak berinteraksi dan bertukar nilai secara daring.',
        ),
      ],
      sumber: `${SB} Materi 4`,
    },
    // ───────────────────────── S5 ELABORASI PEMAHAMAN
    {
      id: 'm1t1s5',
      alur: 'elaborasi',
      judul: 'Mendidik Sesuai Kodrat Alam dan Kodrat Zaman',
      menit: 20,
      tujuan: [
        'Menjelaskan makna mendidik sesuai kodrat alam dan kodrat zaman.',
        'Merancang penyesuaian materi dan strategi pembelajaran dengan konteks peserta didik.',
      ],
      pemantik: ['Masih relevankah mengajar dengan pola yang sama seperti saat kita bersekolah dulu?'],
      bacaan: [
        p('Berbagai fenomena sosial yang melanda generasi muda tidak lepas dari situasi dan kondisi lingkungan tempat peserta didik hidup saat ini. Karena itu, pendidikan harus mampu **menjawab tantangan sesuai zamannya**. Di sinilah pentingnya pokok pikiran KHD tentang **kodrat keadaan**, yang terdiri atas **kodrat alam** dan **kodrat zaman**.'),
        kotak('kutipan', '“Segala perubahan yang terjadi pada murid, dihubungkan dengan kodrat keadaan, baik alam maupun zaman.”', 'Ki Hadjar Dewantara'),
        tabel(
          ['Kodrat', 'Maknanya bagi guru'],
          [
            ['Kodrat alam', 'Memperhatikan keunikan setiap peserta didik: kebutuhan belajar, kebiasaan belajar, kesiapan belajar, dan karakter; serta menyesuaikan pembelajaran dengan lingkungan tempat peserta didik berada.'],
            ['Kodrat zaman', 'Menyesuaikan materi dan strategi pembelajaran dengan perkembangan zaman tempat peserta didik hidup, bukan zaman ketika guru dulu bersekolah.'],
          ],
          'Dua sisi kodrat keadaan',
        ),
        p('Mendidik sesuai kodrat alam berarti guru tidak memperlakukan semua anak sama rata. Setiap anak datang dengan latar belakang, kesiapan, dan cara belajar yang berbeda. Kodrat alam juga mencakup **lingkungan** fisik dan sosial: belajar di kota berbeda dengan belajar di daerah pesisir atau pegunungan.'),
        p('Mendidik sesuai kodrat zaman berarti guru menyadari bahwa keadaan peserta didik saat ini berbeda dengan keadaan guru ketika menjadi pelajar. Pola pembelajaran yang dulu efektif belum tentu masih relevan. Kedua kodrat ini membuat pendidikan selalu bersifat **kontekstual**.'),
        daftar(
          [
            'Apa perbedaan keadaan saat saya sekolah dengan keadaan peserta didik saat ini?',
            'Apakah pola belajar yang dulu saya alami masih relevan untuk peserta didik sekarang?',
            'Bagaimana saya merespons keragaman dan keunikan peserta didik?',
            'Bagaimana saya menyesuaikan pembelajaran dengan lingkungan peserta didik?',
          ],
          'Pertanyaan refleksi dari buku ajar',
          true,
        ),
        kotak(
          'contoh',
          '**Kodrat alam:** di kelas X RPL ada siswa yang sudah mahir membuat situs dan ada yang baru pertama kali memegang laptop; guru menyiapkan tugas bertingkat sesuai kesiapan. **Kodrat zaman:** siswa Bisnis Digital tumbuh bersama lokapasar dan media sosial, sehingga latihan pemasaran memakai platform yang benar-benar mereka temui, bukan hanya contoh dari buku lama.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
      ],
      poin: [
        'Kodrat keadaan terdiri atas kodrat alam dan kodrat zaman.',
        'Kodrat alam: keunikan peserta didik (kebutuhan, kebiasaan, kesiapan belajar, karakter) dan lingkungannya.',
        'Kodrat zaman: materi dan strategi disesuaikan dengan zaman peserta didik, bukan zaman guru.',
        'Kedua kodrat menjadikan pendidikan selalu kontekstual.',
      ],
      tugas: {
        petunjuk: 'Perdalam pemahaman Anda dengan membandingkan masa sekolah Anda dan masa peserta didik sekarang.',
        isian: [
          'Apa perbedaan keadaan ketika Anda bersekolah dengan keadaan peserta didik Anda saat ini? Apakah pola belajar lama masih relevan?',
          'Bagaimana Anda akan merespons keragaman dan keunikan peserta didik di kelas Anda (kodrat alam)?',
          'Berikan satu contoh konkret bagaimana Anda menyesuaikan materi dan strategi pembelajaran dengan konteks lingkungan dan zaman peserta didik.',
        ],
      },
      cek: [
        Q(
          'Guru memberi tugas berbeda tingkat kesulitannya karena kesiapan belajar siswa berbeda-beda. Ini contoh mendidik sesuai …',
          ['Kodrat alam', 'Kodrat zaman', 'Asas konvergen', 'Catur Pusat Pendidikan'],
          'Kodrat alam mencakup keunikan setiap peserta didik, termasuk kesiapan belajarnya.',
        ),
        Q(
          'Pernyataan yang paling sesuai dengan prinsip kodrat zaman adalah …',
          [
            'Materi dan strategi disesuaikan dengan zaman tempat peserta didik hidup',
            'Guru mengajar persis seperti cara ia dulu diajar agar konsisten',
            'Teknologi baru sebaiknya dihindari agar siswa fokus',
            'Kodrat zaman hanya berlaku untuk mata pelajaran teknologi',
          ],
        ),
      ],
      sumber: `${SB} Materi 5`,
    },
    // ───────────────────────── S6 KONEKSI ANTAR MATERI
    {
      id: 'm1t1s6',
      alur: 'koneksi',
      judul: 'Bagaimana Mendidik secara Kontekstual: Kasus Ali',
      menit: 25,
      tujuan: [
        'Mengoneksikan konsep peran guru (among), Catur Pusat Pendidikan, serta kodrat alam dan zaman pada sebuah kasus.',
        'Menyusun rencana aksi untuk peserta didik yang mengalami kesulitan beradaptasi.',
      ],
      pemantik: ['Apa yang dapat dilakukan seorang wali kelas ketika peserta didik barunya kehilangan semangat belajar?'],
      bacaan: [
        p('Mendidik sesuai kodrat alam dan kodrat zaman menjadikan pendidikan **kontekstual**: tidak hanya menyesuaikan diri dengan peserta didik, tetapi juga dengan latar belakang sosial budaya dan perkembangan zaman. Buku ajar mengaitkannya dengan ungkapan Ali bin Abu Thalib yang sejalan dengan pemikiran KHD:'),
        kotak('kutipan', '“Didiklah anak sesuai dengan zamannya karena mereka hidup pada zamannya bukan pada zamanmu.”', 'Ali bin Abu Thalib, dikutip dalam buku ajar'),
        p('Kini saatnya mengoneksikan semua konsep yang sudah dipelajari pada satu kasus nyata.'),
        kotak(
          'kasus',
          'Ali adalah siswa kelas 10 yang periang dan aktif. Ia lahir di perkotaan, bergaul luas di rumah dan sekolah, aktif di ekstrakurikuler futsal bersama kakak kelas, dan bergabung dengan pemuda sekitar rumah yang sama-sama menyukai olahraga. Prestasi akademiknya cukup baik meski tidak menonjol.\n\nSaat naik ke kelas 11, ayahnya dipromosikan dan keluarga pindah ke **daerah pesisir**. Orang tuanya menyiapkan kepindahan dengan baik, termasuk memilih sekolah baru. Ali masuk kelas 11D dengan **Pak Maman** sebagai wali kelas. Belum sampai seminggu, semangatnya menurun: enggan berangkat sekolah, tidak ikut kegiatan intrakurikuler maupun ekstrakurikuler, dan lebih banyak berdiam di rumah. Kepada ibunya, Ali mengaku **tidak punya teman** dan **cuaca di luar terlalu panas**. Ibu Ali lalu menemui Pak Maman.',
          'Kasus: Mendidik secara Kontekstual',
        ),
        tabel(
          ['Konsep', 'Pertanyaan pemandu untuk Pak Maman'],
          [
            ['Peran guru (sistem among: asah, asih, asuh)', 'Bagaimana Pak Maman menuntun Ali dengan kasih sayang tanpa memaksa? Kemampuan apa yang bisa diasah?'],
            ['Catur Pusat Pendidikan', 'Bagaimana bekerja sama dengan keluarga Ali, teman sekelas, lingkungan pemuda setempat, dan (bila relevan) media sosial?'],
            ['Kodrat alam', 'Apa yang berbeda dari lingkungan pesisir dibanding kota asal Ali? Bagaimana minat dan kekuatan Ali dapat dijadikan jembatan?'],
            ['Kodrat zaman', 'Kegiatan apa yang relevan dengan dunia remaja saat ini dan bisa membuat Ali kembali terlibat?'],
          ],
          'Koneksikan kasus dengan konsep',
        ),
        p('Buku ajar tidak memberikan satu jawaban benar. Yang diminta adalah **rencana aksi** dan **rancangan pembelajaran** untuk Ali yang menghubungkan ketiga konsep di atas. Setelah menyusunnya, diskusikan dengan rekan guru, catat masukannya, lalu sempurnakan rencana Anda.'),
        kotak('penting', 'Perhatikan bahwa ibu Ali sudah mengambil langkah pertama dengan menemui wali kelas. Ini contoh nyata pusat keluarga dan pusat sekolah yang saling terhubung, persis seperti yang diharapkan dalam Trisentra.'),
      ],
      poin: [
        'Pendidikan kontekstual menyesuaikan diri dengan peserta didik, latar sosial budaya, dan zaman.',
        'Masalah adaptasi peserta didik perlu dilihat dari berbagai sisi: peran guru, pusat-pusat pendidikan, dan kodrat keadaan.',
        'Minat dan kekuatan peserta didik dapat menjadi jembatan untuk kembali terlibat dalam belajar.',
        'Rencana yang baik diperkaya oleh masukan rekan sejawat.',
      ],
      tugas: {
        petunjuk: 'Posisikan diri Anda sebagai Pak Maman. Susun rencana untuk Ali, lalu mintalah masukan dari rekan guru.',
        isian: [
          'Rencana aksi Pak Maman untuk Ali: langkah apa saja, dengan siapa saja (keluarga, teman, masyarakat), dan dalam urutan bagaimana?',
          'Rancangan pembelajaran atau kegiatan kelas yang kontekstual bagi Ali dan teman-teman barunya (kaitkan dengan kodrat alam dan kodrat zaman).',
          'Masukan apa yang Anda peroleh dari rekan guru, dan bagaimana Anda menyempurnakan rencana tersebut?',
        ],
      },
      cek: [
        Q(
          'Ali mengatakan cuaca pesisir terlalu panas untuk beraktivitas di luar rumah. Dari sudut pandang KHD, hal ini terutama berkaitan dengan …',
          ['Kodrat alam', 'Kodrat zaman', 'Integritas intelektual', 'Asas kontinyu'],
          'Lingkungan fisik tempat peserta didik berada termasuk kodrat alam.',
        ),
        Q(
          'Langkah yang paling sejalan dengan konsep Catur Pusat Pendidikan dalam kasus Ali adalah …',
          [
            'Pak Maman bekerja sama dengan keluarga Ali dan melibatkan teman serta lingkungan pergaulan barunya',
            'Pak Maman menyerahkan masalah sepenuhnya kepada orang tua karena terjadi di rumah',
            'Pak Maman memberi sanksi karena Ali tidak ikut kegiatan sekolah',
            'Pak Maman menyarankan Ali kembali ke sekolah lamanya',
          ],
        ),
      ],
      sumber: `${SB} Materi 6`,
    },
    // ───────────────────────── S7 AKSI NYATA
    {
      id: 'm1t1s7',
      alur: 'aksi',
      judul: 'Menyikapi Keberagaman dengan Asas Trikon',
      menit: 25,
      tujuan: [
        'Menjelaskan Asas Trikon (kontinyu, konvergen, konsentris) dalam menyikapi keberagaman.',
        'Menyusun refleksi 4F dan rencana aksi nyata di kelas.',
      ],
      pemantik: ['Bagaimana guru bersikap terbuka pada pengaruh zaman dan budaya lain tanpa membuat peserta didik kehilangan jati dirinya?'],
      bacaan: [
        p('Kodrat keadaan juga mencakup **adat istiadat** masing-masing peserta didik. Dalam pidato penerimaan gelar Doktor Honoris Causa dari Universitas Gadjah Mada (19 Desember 1956), KHD menyinggung bahwa bangsa-bangsa memiliki perikehidupannya sendiri-sendiri. Kasus Ali yang pindah dari kota ke daerah pesisir menunjukkan bahwa keberagaman itu nyata di kelas kita, termasuk **perbedaan nilai** yang dibawa setiap peserta didik dari keluarga dan lingkungannya.'),
        p('Untuk menyikapinya, KHD mengemukakan **Asas Trikon**, yang terdiri atas tiga asas:'),
        daftar(['**Kontinyu**', '**Konvergen**', '**Konsentris**'], 'Tiga asas dalam Asas Trikon'),
        p('Menurut buku ajar, Asas Trikon membantu guru menerapkan **pembelajaran bermakna** yang **terbuka sesuai konteks alam dan zaman**, namun tetap **mengedepankan identitas diri** masing-masing peserta didik. Jadi guru tidak menutup diri dari perubahan, tetapi juga tidak membiarkan peserta didik tercerabut dari akar budayanya.'),
        kotak(
          'contoh',
          '**Kontinyu:** proyek web RPL menampilkan profil kuliner atau kerajinan khas daerah siswa. **Konvergen:** siswa mempelajari praktik desain aplikasi dari luar negeri lalu menyesuaikannya dengan kebutuhan pengguna lokal. **Konsentris:** saat berkolaborasi dengan teman dari daerah dan budaya berbeda, siswa saling menghargai sambil tetap bangga pada identitasnya.',
          'Ilustrasi di SMK (bukan isi buku ajar)',
        ),
        p('Sebagai penutup Topik 1, buku ajar meminta refleksi dengan **kerangka 4F**:'),
        daftar(
          [
            '**Facts (fakta):** fakta atau konteks nyata yang terkait materi.',
            '**Feeling (perasaan):** perasaan Anda setelah mempelajari materi.',
            '**Finding (temuan):** hikmah atau pelajaran yang Anda dapat.',
            '**Future (masa depan):** apa yang akan Anda lakukan ke depan sebagai pendidik.',
          ],
          'Refleksi 4F',
          true,
        ),
        p('Bagian **Future** inilah aksi nyata Anda. Buatlah rencana yang kecil, konkret, dan bisa dicoba dalam dua sampai empat minggu ke depan, misalnya satu pembelajaran yang menerapkan kodrat alam dan zaman atau Asas Trikon. Tentukan juga cara mengetahui apakah aksi itu berhasil.'),
      ],
      poin: [
        'Kodrat keadaan juga mencakup adat istiadat dan nilai yang dibawa peserta didik.',
        'Asas Trikon: kontinyu, konvergen, dan konsentris.',
        'Trikon membantu pembelajaran yang terbuka pada konteks alam dan zaman tanpa menghilangkan identitas diri peserta didik.',
        'Refleksi 4F: Facts, Feeling, Finding, Future; bagian Future menjadi rencana aksi.',
      ],
      tugas: {
        petunjuk: 'Tuliskan refleksi 4F dan rencana aksi nyata Anda. Bila memungkinkan, bagikan rencana ini kepada rekan guru atau kepala sekolah.',
        isian: [
          'Facts dan Feeling: fakta nyata di kelas atau sekolah Anda yang terkait materi Topik 1, dan perasaan Anda setelah mempelajarinya.',
          'Finding: pelajaran terpenting yang Anda dapat, termasuk satu contoh penerapan masing-masing asas Trikon (kontinyu, konvergen, konsentris) di kelas Anda.',
          'Future (rencana aksi): apa yang akan Anda lakukan, di kelas mana, dan kapan dimulai?',
          'Bagaimana Anda mengukur keberhasilan aksi tersebut, dan kapan Anda akan merefleksikan hasilnya?',
        ],
      },
      cek: [
        Q(
          'Asas Trikon terdiri atas …',
          ['Kontinyu, konvergen, dan konsentris', 'Asah, asih, dan asuh', 'Keluarga, sekolah, dan masyarakat', 'Transformasi, transaksi, dan trans-internalisasi'],
        ),
        Q(
          'Menurut buku ajar, manfaat utama Asas Trikon bagi guru adalah …',
          [
            'Menerapkan pembelajaran yang terbuka sesuai konteks alam dan zaman, namun tetap mengedepankan identitas diri peserta didik',
            'Menyeragamkan nilai seluruh peserta didik agar tidak terjadi perbedaan',
            'Menolak semua pengaruh budaya luar agar identitas terjaga',
            'Mengganti budaya lokal dengan budaya global yang lebih maju',
          ],
        ),
        Q(
          'Dalam kerangka refleksi 4F, bagian yang berisi rencana tindakan guru ke depan adalah …',
          ['Future', 'Facts', 'Feeling', 'Finding'],
        ),
      ],
      sumber: `${SB} Materi 7`,
    },
  ],
  tes: [
    Q(
      'Seorang guru berkata, “Tugas saya membuat semua siswa berpikir dan bertindak persis seperti yang saya inginkan.” Pandangan ini bertentangan dengan pemikiran KHD karena …',
      [
        'KHD memandang guru sebagai penuntun kekuatan kodrat anak, bukan pencetak anak sesuai kehendak guru',
        'KHD menyerahkan pendidikan sepenuhnya kepada keluarga',
        'KHD menekankan pendidikan hanya pada kecerdasan intelektual',
        'KHD melarang guru memberikan bimbingan kepada anak',
      ],
      'Pendidikan menurut KHD menuntun kodrat yang sudah ada pada anak agar tumbuh sebaik mungkin.',
    ),
    Q(
      'Menurut KHD, pendidikan adalah daya upaya untuk memajukan tumbuhnya …',
      ['Budi pekerti, pikiran, dan tubuh anak', 'Nilai rapor dan prestasi lomba', 'Keterampilan kerja semata', 'Kepatuhan anak pada guru'],
    ),
    Q(
      'Seorang guru memastikan keputusan kelompok diambil melalui musyawarah dan setiap pendapat dihargai. Nilai luhur Pancasila yang paling ia hidupkan adalah …',
      ['Peri kerakyatan', 'Peri ke-Tuhan-an', 'Peri kebangsaan', 'Peri keadilan sosial'],
      'Musyawarah dan mufakat termasuk cakupan peri kerakyatan.',
    ),
    Q(
      'Hubungan Pancasila dan pemikiran KHD dalam pendidikan budi pekerti paling tepat digambarkan sebagai …',
      [
        'Pancasila memberi isi dan arah nilai, pemikiran KHD memberi cara menuntunnya',
        'Pancasila hanya untuk pelajaran PPKn, KHD untuk pelajaran lain',
        'Keduanya bertentangan sehingga guru harus memilih salah satu',
        'Pancasila mengatur sekolah, KHD mengatur keluarga',
      ],
    ),
    Q(
      'Dalam Trisentra Pendidikan, lingkungan yang berperan membentuk watak dan pengendalian diri anak, terutama pada usia sekitar 14–20 tahun, adalah …',
      ['Pergaulan pemuda (masyarakat)', 'Keluarga', 'Perguruan (sekolah)', 'Media sosial'],
    ),
    Q(
      'Sebuah sekolah hanya fokus pada nilai ujian dan jarang berkomunikasi dengan orang tua. Menurut pemikiran Trisentra, risikonya adalah …',
      [
        'Sekolah menjadi lembaga yang “tidak berjiwa” dan menjauhkan anak dari keluarga serta masyarakat',
        'Siswa menjadi terlalu dekat dengan keluarganya',
        'Pergaulan pemuda menjadi pusat pendidikan yang paling kuat secara positif',
        'Tidak ada risiko karena tugas sekolah memang hanya mengembangkan intelektual',
      ],
    ),
    Q(
      'Media sosial dimasukkan sebagai pusat pendidikan keempat karena …',
      [
        'Anak bersosialisasi secara daring tanpa batas ruang dan waktu sehingga terjadi pertukaran budaya dan nilai',
        'Media sosial menggantikan peran keluarga',
        'Sekolah tidak lagi dibutuhkan di era digital',
        'Media sosial hanya berisi konten pendidikan',
      ],
    ),
    Q(
      'Guru yang tetap mengajar persis seperti cara ia diajar 20 tahun lalu, tanpa melihat keadaan siswa sekarang, kurang memperhatikan …',
      ['Kodrat zaman', 'Kodrat alam', 'Asas konsentris', 'Peri kebangsaan'],
    ),
    Q(
      'Dalam kasus Ali yang pindah dari kota ke daerah pesisir, langkah wali kelas yang paling sesuai dengan pendidikan kontekstual adalah …',
      [
        'Mengenali minat dan kekuatan Ali, bekerja sama dengan keluarga, dan menjembatani Ali dengan teman serta lingkungan barunya',
        'Menunggu Ali beradaptasi sendiri karena itu urusan pribadinya',
        'Memberi peringatan tertulis karena Ali tidak mengikuti kegiatan',
        'Memindahkan Ali ke kelas lain tanpa berbicara dengannya',
      ],
    ),
    Q(
      'Guru mengajak siswa mempelajari praktik dari budaya lain, memadukannya dengan kebutuhan lokal, sambil tetap bangga pada identitas daerahnya. Sikap ini mencerminkan …',
      ['Asas Trikon', 'Sistem Trisentra', 'Kerangka 4F', 'Diagram Y'],
      'Asas Trikon membantu pembelajaran yang terbuka pada konteks alam dan zaman sambil tetap mengedepankan identitas diri.',
    ),
  ],
};
