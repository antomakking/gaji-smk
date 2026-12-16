import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Buku Ajar Pembelajaran Mendalam dan Asesmen Umum (PPG 2025), Topik 1';

export const TOPIK: Topik = {
  id: 'm3t1',
  judul: 'Pendekatan Understanding by Design (UbD) dalam Perencanaan Pembelajaran',
  ringkas:
    'Mempelajari Understanding by Design (Backward Design): tujuh prinsipnya, tiga langkah perencanaan mundur (tujuan, asesmen, kegiatan), cara menelaah rencana pembelajaran dengan rubrik, hingga menyusun rencana pembelajaran berbasis UbD untuk kelas sendiri.',
  tujuan: [
    'Menelaah prinsip-prinsip pendekatan Understanding by Design dalam perencanaan pembelajaran.',
    'Menganalisis rencana pembelajaran sendiri menggunakan rubrik checklist berbasis UbD.',
    'Mengembangkan perencanaan pembelajaran yang memuat tiga tahap UbD: tujuan, bukti/asesmen, dan kegiatan belajar.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm3t1s1',
      alur: 'mulai',
      judul: 'Refleksi Awal Merancang Perencanaan Pembelajaran',
      menit: 15,
      tujuan: [
        'Merefleksikan pengalaman pribadi dalam menyusun perencanaan pembelajaran selama ini.',
        'Menilai diri sendiri dengan rubrik refleksi awal sebelum mempelajari UbD.',
      ],
      pemantik: [
        'Ketika menyusun rencana pembelajaran, apa yang biasanya Anda tentukan lebih dulu: materi, kegiatan, atau tujuan dan buktinya?',
      ],
      bacaan: [
        p(
          'Guru tidak mengajar secara spontan. Setiap kegiatan di kelas semestinya lahir dari perencanaan yang matang. Buku ajar mengutip Ornstein dan Hunkins (2018): rencana yang disusun guru disebut **potential curriculum** (kurikulum yang masih berupa rencana), yang kemudian menjadi acuan ketika pembelajaran benar-benar berlangsung di kelas (**actual curriculum**).',
        ),
        p(
          'Pembelajaran yang dirancang dengan baik bertujuan mengantar murid untuk **memahami konsep secara utuh**, **menerapkan pengetahuan dalam dunia nyata**, serta **mengembangkan kemampuan berpikir kritis dan reflektif**. Karena itu, langkah pertama sebelum belajar pendekatan baru adalah bercermin: seperti apa cara saya merencanakan pembelajaran selama ini? Refleksi awal ini membantu guru memperbaiki kualitas perencanaan berdasarkan data, bukan sekadar perasaan.',
        ),
        tabel(
          ['No', 'Pernyataan refleksi', 'Pilihan jawaban'],
          [
            ['1', 'Saya menetapkan tujuan pembelajaran yang bermakna dan relevan bagi murid.', 'Selalu / Jarang / Tidak pernah'],
            ['2', 'Saya menentukan indikator dan bukti keberhasilan belajar yang jelas dan terukur.', 'Selalu / Jarang / Tidak pernah'],
            ['3', 'Bentuk penilaian saya memungkinkan murid menunjukkan pemahaman, bukan sekadar jawaban benar.', 'Selalu / Jarang / Tidak pernah'],
            ['4', 'Aktivitas yang saya rancang selaras dengan tujuan dan mendorong pemahaman mendalam.', 'Selalu / Jarang / Tidak pernah'],
            ['5', 'Kegiatan yang saya rancang relevan, menantang, dan mempertimbangkan keberagaman murid.', 'Selalu / Jarang / Tidak pernah'],
          ],
          'Rubrik refleksi awal (ringkasan Tabel 1.1)',
        ),
        p(
          'Isilah rubrik di atas dengan jujur. Hasilnya menjadi asesmen diri: sejauh mana rencana pembelajaran Anda selama ini sudah membantu murid memahami konsep secara menyeluruh, menerapkannya dalam konteks nyata, dan berpikir kritis-reflektif. Pernyataan yang masih "jarang" atau "tidak pernah" bukan kegagalan, melainkan petunjuk bagian mana yang perlu diperkuat.',
        ),
        p(
          'Ada banyak pendekatan perencanaan pembelajaran yang bisa dipelajari guru. Topik ini berfokus pada satu pendekatan, yaitu **Understanding by Design (UbD)**, mulai dari kerangka konsepnya hingga praktik menyusun rencana pembelajaran dengan pendekatan tersebut.',
        ),
        kotak(
          'contoh',
          'Seorang guru produktif RPL biasanya memulai rencana dari daftar materi: "Pertemuan 1 variabel, pertemuan 2 percabangan." Saat mengisi rubrik, ia sadar pernyataan nomor 2 dan 3 masih "jarang": ia belum pernah menuliskan bukti seperti apa yang menunjukkan murid benar-benar paham percabangan, selain nilai ulangan pilihan ganda.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Rencana guru (potential curriculum) menjadi acuan pembelajaran nyata di kelas (actual curriculum).',
        'Pembelajaran yang baik mengarah pada pemahaman utuh, penerapan nyata, dan berpikir kritis-reflektif.',
        'Refleksi awal berbasis rubrik membantu guru memperbaiki perencanaan berdasarkan data.',
        'Jawaban "jarang" atau "tidak pernah" adalah petunjuk area yang perlu diperkuat, bukan kegagalan.',
      ],
      tugas: {
        petunjuk:
          'Isi rubrik refleksi awal di atas untuk diri Anda sendiri, lalu jawab pertanyaan berikut secara jujur dan singkat.',
        isian: [
          'Tuliskan hasil rubrik Anda: pernyataan nomor berapa yang "selalu", "jarang", dan "tidak pernah"?',
          'Ceritakan bagaimana biasanya Anda menyusun rencana pembelajaran: apa yang Anda tentukan pertama kali, dan mengapa?',
          'Menurut Anda, bagian mana dari perencanaan Anda yang paling perlu diperbaiki agar murid memahami konsep secara mendalam?',
        ],
      },
      cek: [
        Q(
          'Dalam buku ajar, rencana pembelajaran yang disusun guru sebelum mengajar disebut ...',
          ['Potential curriculum', 'Actual curriculum', 'Hidden curriculum', 'Kurikulum operasional'],
          'Rencana guru disebut potential curriculum yang kemudian menjadi acuan actual curriculum, yaitu pembelajaran yang benar-benar terjadi.',
        ),
        Q(
          'Apa manfaat utama mengisi rubrik refleksi awal sebelum mempelajari UbD?',
          [
            'Mengetahui kekuatan dan kelemahan perencanaan sendiri sebagai dasar perbaikan berbasis data',
            'Memperoleh nilai untuk penilaian kinerja guru',
            'Membuktikan bahwa rencana yang lama sudah sempurna',
            'Menggantikan penyusunan rencana pembelajaran',
          ],
          'Refleksi awal adalah asesmen diri agar guru tahu bagian mana yang perlu diperkuat.',
        ),
      ],
      sumber: `${SUMBER} subbab 1.1`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm3t1s2',
      alur: 'konsep',
      judul: 'Prinsip UbD dan Tiga Langkah Perencanaan Mundur',
      menit: 25,
      tujuan: [
        'Menjelaskan pengertian dan tujuh prinsip pendekatan UbD.',
        'Menyebutkan tiga langkah utama perencanaan dengan UbD dan cara merumuskan tujuan pembelajaran.',
      ],
      pemantik: ['Apa yang seharusnya diketahui, dipahami, dan mampu dilakukan murid di akhir pembelajaran?'],
      bacaan: [
        p(
          '**Understanding by Design (UbD)**, dikenal juga sebagai **Backward Design** (desain mundur), adalah pendekatan perencanaan pembelajaran yang dipelopori Grant Wiggins dan Jay McTighe (2005). Pendekatan ini menekankan **pemahaman mendalam** murid terhadap materi. Disebut "mundur" karena perencanaan dimulai dari hasil akhir yang diinginkan, bukan dari buku teks atau daftar kegiatan.',
        ),
        daftar(
          [
            'Pembelajaran lebih baik bila direncanakan dengan tujuan yang jelas; kerangka UbD membantu tanpa aturan kaku.',
            'UbD memfokuskan kurikulum pada kemampuan murid memahami dan menerapkan apa yang dipelajari dalam konteks dunia nyata.',
            'Pemahaman terlihat ketika murid mandiri memaknai dan mentransfer belajarnya lewat kinerja nyata; enam aspek pemahaman menjadi indikatornya.',
            'Kurikulum efektif direncanakan terbalik melalui tiga tahap (hasil yang diinginkan, bukti, rencana pembelajaran), sehingga buku teks diperlakukan sebagai sumber belajar, bukan kurikulum, dan kegiatan tidak sibuk tanpa tujuan.',
            'Guru adalah pelatih pemahaman: memastikan belajar benar-benar terjadi, bukan sekadar mengajar lalu menganggap murid sudah paham.',
            'Meninjau kurikulum berdasarkan kriteria meningkatkan kualitasnya dan memicu diskusi profesional.',
            'UbD adalah perbaikan berkelanjutan: hasil belajar murid memberi informasi penyesuaian kurikulum.',
          ],
          'Tujuh prinsip UbD (Wiggins & McTighe, 2005)',
          true,
        ),
        tabel(
          ['Langkah', 'Pertanyaan kunci'],
          [
            ['1. Menentukan tujuan', 'Apa yang harus diketahui, dipahami, dan mampu dilakukan murid?'],
            ['2. Menentukan asesmen', 'Bukti apa yang menunjukkan tujuan itu sudah tercapai?'],
            ['3. Merancang kegiatan', 'Pengalaman belajar apa yang membawa murid ke tujuan dan bukti tersebut?'],
          ],
          'Tiga langkah perencanaan UbD',
        ),
        p(
          '**Langkah 1: menentukan tujuan pembelajaran.** Tujuan harus jelas, terukur, dan sesuai kebutuhan murid. Wiggins dan McTighe menyarankan guru bertanya pada diri sendiri tiga hal:',
        ),
        daftar(
          [
            'Apa yang seharusnya diketahui, dipahami, dan mampu dilakukan murid? (isi materi yang menjadi prioritas)',
            'Apa hasil akhir yang diharapkan dari unit ini, dan pemahaman mendalam apa yang ingin dicapai?',
            'Gagasan besar dan pemahaman penting apa yang harus bertahan pada diri murid?',
          ],
          undefined,
          true,
        ),
        p(
          'Gagasan besar dan pemahaman penting disebut **pemahaman yang bertahan lama** (enduring understanding), yaitu ide-ide yang guru harapkan tetap diingat murid lama setelah pembelajaran selesai.',
        ),
        kotak(
          'contoh',
          'Unit "Pemasaran Digital" di Bisnis Digital. Bukan sekadar "murid mengetahui jenis media sosial", tetapi gagasan besar: "Konten yang efektif dirancang berdasarkan kebutuhan dan perilaku audiens." Gagasan ini tetap berguna walaupun platform media sosial terus berganti.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'UbD (Backward Design) dipelopori Wiggins dan McTighe (2005) dan berfokus pada pemahaman mendalam.',
        'Perencanaan dimulai dari hasil akhir, lalu bukti, baru kemudian kegiatan.',
        'Buku teks adalah sumber belajar, bukan kurikulum.',
        'Guru berperan sebagai pelatih pemahaman yang memeriksa apakah belajar benar-benar terjadi.',
        'Tujuan yang baik memuat gagasan besar dan pemahaman yang bertahan lama.',
      ],
      cek: [
        Q(
          'Urutan tiga langkah perencanaan dengan pendekatan UbD yang tepat adalah ...',
          [
            'Menentukan tujuan, menentukan asesmen, merancang kegiatan',
            'Merancang kegiatan, menentukan tujuan, menentukan asesmen',
            'Memilih buku teks, merancang kegiatan, menentukan asesmen',
            'Menentukan asesmen, merancang kegiatan, menentukan tujuan',
          ],
          'UbD direncanakan mundur: dari hasil yang diinginkan, lalu bukti, baru kegiatan.',
        ),
        Q(
          'Menurut prinsip UbD, bagaimana seharusnya buku teks diperlakukan?',
          [
            'Sebagai sumber belajar, bukan sebagai kurikulum',
            'Sebagai kurikulum utama yang diikuti halaman demi halaman',
            'Tidak boleh digunakan sama sekali',
            'Sebagai satu-satunya acuan asesmen',
          ],
          'Proses tiga tahap membantu menghindari kebiasaan memperlakukan buku teks sebagai kurikulum.',
        ),
        Q(
          'Ide yang diharapkan tetap diingat murid lama setelah pembelajaran selesai disebut ...',
          ['Pemahaman yang bertahan lama', 'Indikator ketercapaian', 'Materi prasyarat', 'Tujuan administratif'],
          'Gagasan besar dan pemahaman penting disebut pemahaman yang bertahan lama.',
        ),
      ],
      sumber: `${SUMBER} subbab 1.2`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm3t1s3',
      alur: 'kolaborasi',
      judul: 'Bukti Pemahaman dan Pengalaman Belajar dalam UbD',
      menit: 25,
      tujuan: [
        'Menjelaskan enam aspek pemahaman sebagai dasar merancang asesmen.',
        'Membedakan Assessment of, for, dan as Learning.',
        'Menganalisis rancangan kegiatan belajar bersama rekan guru dengan pertanyaan kunci UbD.',
      ],
      bacaan: [
        p(
          '**Langkah 2: menentukan asesmen.** Tahap ini sering diwujudkan sebagai penentuan **bukti ketercapaian tujuan** yang dapat diamati dan dinilai. Guru memikirkan variasi dan kedalaman tugas asesmen yang cukup untuk meyakinkan bahwa murid sudah mencapai kemampuan yang diinginkan. Menurut Wiggins dan McTighe, orang yang benar-benar memahami mampu:',
        ),
        tabel(
          ['Aspek', 'Tanda yang terlihat'],
          [
            ['Menjelaskan', 'Menguraikan konsep dengan bahasa sendiri, mengajarkannya ke orang lain, memberi alasan atas jawabannya.'],
            ['Menafsirkan', 'Memaknai data, teks, dan pengalaman melalui gambar, analogi, atau cerita.'],
            ['Menerapkan', 'Menggunakan dan menyesuaikan pengetahuan dalam konteks baru yang kompleks.'],
            ['Perspektif', 'Melihat gambaran besar dan mengenali berbagai sudut pandang.'],
            ['Empati', 'Memahami dengan peka dan menempatkan diri pada posisi orang lain.'],
            ['Pengetahuan diri', 'Sadar akan cara berpikirnya (metakognisi) dan merefleksikan makna belajarnya.'],
          ],
          'Enam aspek pemahaman',
        ),
        p(
          'Untuk menangkap pemahaman sedalam itu, asesmen tidak cukup hanya **Assessment of Learning** (asesmen atas hasil belajar, di akhir). Perlu dilengkapi **Assessment for Learning** (asesmen untuk memperbaiki proses belajar) dan **Assessment as Learning** (asesmen sebagai bagian dari belajar, misalnya murid menilai dan merefleksikan dirinya). Asesmen yang baik menilai kedalaman pemahaman, penerapan pengetahuan, dan perkembangan keterampilan yang relevan.',
        ),
        p(
          '**Langkah 3: merancang pengalaman dan kegiatan belajar.** Kegiatan tidak hanya memberi informasi, tetapi juga merangsang berpikir kritis, refleksi, dan penerapan konsep dalam konteks nyata. Guru dapat memandu rancangannya dengan pertanyaan berikut:',
        ),
        daftar([
          'Bagaimana saya mendukung murid memahami gagasan dan proses penting?',
          'Bagaimana saya menyiapkan mereka menerapkan secara mandiri apa yang dipelajari dalam konteks nyata?',
          'Pengetahuan dan keterampilan pendukung apa yang mereka butuhkan?',
          'Aktivitas, urutan, dan sumber daya apa yang paling sesuai dengan tujuan?',
        ]),
        p(
          'Pemahaman mendalam tidak bisa disalin dari kepala guru ke kepala murid. Murid harus aktif membangun makna, menerapkannya pada situasi baru, dan menerima umpan balik tepat waktu (Schunk, 2012). Karena itu peran guru meluas dari "orang bijak di atas panggung" menjadi **aktivator**, **fasilitator**, dan **kolaborator** belajar murid.',
        ),
        kotak(
          'kasus',
          'Rencana guru: Tujuan "Murid memahami basis data relasional." Asesmen: 20 soal pilihan ganda tentang istilah. Kegiatan: guru ceramah 2 x 45 menit lalu murid mencatat. Diskusikan: apakah asesmen ini menjadi bukti pemahaman? Aspek pemahaman mana yang belum tersentuh? Kegiatan seperti apa yang lebih membuat murid aktif membangun makna?',
          'Kasus untuk dianalisis (ilustrasi konteks SMK)',
        ),
      ],
      poin: [
        'Asesmen dalam UbD = bukti ketercapaian tujuan yang dapat diamati dan dinilai.',
        'Enam aspek pemahaman: menjelaskan, menafsirkan, menerapkan, perspektif, empati, pengetahuan diri.',
        'Asesmen perlu memadukan Assessment of, for, dan as Learning.',
        'Pemahaman dibangun aktif oleh murid dengan umpan balik tepat waktu.',
        'Guru berperan sebagai aktivator, fasilitator, dan kolaborator.',
      ],
      tugas: {
        petunjuk:
          'Analisis kasus dalam kotak di atas, sebaiknya bersama satu atau dua rekan guru di sekolah. Tuliskan hasil diskusi Anda.',
        isian: [
          'Apakah 20 soal pilihan ganda tentang istilah cukup sebagai bukti pemahaman? Jelaskan alasannya dengan mengacu pada enam aspek pemahaman.',
          'Usulkan satu bentuk asesmen yang lebih menunjukkan pemahaman, dan sebutkan unsur Assessment for/as Learning di dalamnya.',
          'Usulkan perubahan kegiatan belajar agar murid aktif membangun makna dan peran guru menjadi fasilitator.',
        ],
      },
      cek: [
        Q(
          'Murid mampu menggunakan konsep yang dipelajari untuk memecahkan masalah di situasi baru yang kompleks. Ini menunjukkan aspek pemahaman ...',
          ['Menerapkan', 'Empati', 'Menafsirkan', 'Pengetahuan diri'],
          'Menerapkan berarti menggunakan dan menyesuaikan pengetahuan secara efektif dalam konteks baru.',
        ),
        Q(
          'Murid menilai hasil kerjanya sendiri dengan rubrik lalu menuliskan apa yang perlu diperbaiki. Ini contoh ...',
          ['Assessment as Learning', 'Assessment of Learning', 'Asesmen sumatif akhir semester', 'Asesmen administratif'],
          'Assessment as Learning menjadikan asesmen bagian dari proses belajar dan refleksi murid.',
        ),
        Q(
          'Mengapa pemahaman mendalam tidak bisa "disalin" dari guru ke murid?',
          [
            'Karena murid harus aktif membangun makna, menerapkannya, dan menerima umpan balik',
            'Karena guru tidak boleh menjelaskan materi sama sekali',
            'Karena pemahaman hanya bisa diukur dengan ujian tertulis',
            'Karena materi pelajaran selalu terlalu sulit',
          ],
          'Buku ajar menegaskan murid harus aktif membangun makna dan menerapkannya dengan dukungan umpan balik.',
        ),
      ],
      sumber: `${SUMBER} subbab 1.2`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm3t1s4',
      alur: 'demonstrasi',
      judul: 'Menganalisis Rencana Pembelajaran dengan Prinsip UbD',
      menit: 25,
      tujuan: [
        'Menelaah rencana pembelajaran sendiri dengan rubrik checklist berbasis UbD.',
        'Mengidentifikasi kekuatan dan ruang perbaikan rencana pembelajaran.',
      ],
      bacaan: [
        p(
          'Setelah memahami tiga langkah UbD, saatnya menelaah dokumen perencanaan yang sudah Anda susun. Telaah ini **bukan sekadar pemeriksaan administratif** atau kelengkapan dokumen, melainkan refleksi mendalam: apakah rancangan benar-benar mengarah pada pemahaman konseptual yang utuh dan bermakna bagi murid?',
        ),
        p(
          'Salah satu alatnya adalah rubrik berbentuk checklist. Setiap pernyataan diberi tanda **Sudah** atau **Belum**. Kegiatan ini sebaiknya dilakukan bersama rekan sejawat, kepala sekolah, atau pengawas, dan diselesaikan sebelum melanjutkan ke sesi berikutnya.',
        ),
        tabel(
          ['Langkah UbD', 'Item yang diperiksa (Sudah/Belum)'],
          [
            ['1. Tujuan', 'Tujuan mengarah pada pemahaman mendalam dan penerapan dalam konteks nyata.'],
            ['1. Tujuan', 'Ada pertanyaan esensial yang mendorong eksplorasi dan refleksi murid.'],
            ['1. Tujuan', 'Tujuan, asesmen, dan langkah pembelajaran mengarah pada kebutuhan murid.'],
            ['1. Tujuan', 'Tujuan, asesmen, dan langkah pembelajaran selaras dan saling memperkuat.'],
            ['2. Asesmen', 'Asesmen memberi umpan balik yang bermanfaat untuk perbaikan proses belajar.'],
            ['2. Asesmen', 'Asesmen menunjukkan ketercapaian tujuan dengan mempertimbangkan karakteristik murid.'],
            ['2. Asesmen', 'Instrumen memiliki kriteria yang jelas dan terukur.'],
            ['2. Asesmen', 'Murid dapat menunjukkan pemahaman melalui berbagai cara.'],
            ['2. Asesmen', 'Asesmen mendorong penerapan pengetahuan dalam konteks baru atau nyata.'],
            ['3. Kegiatan', 'Murid aktif membangun pemahaman melalui eksplorasi berbagai sumber dan pengalaman.'],
            ['3. Kegiatan', 'Ada ruang mengaitkan konsep dengan situasi atau persoalan nyata.'],
            ['3. Kegiatan', 'Murid merefleksikan proses dan hasil praktiknya, lalu menentukan langkah lanjutan secara mandiri.'],
            ['3. Kegiatan', 'Interaksi menguatkan sikap saling menghargai antara guru dan murid serta antarmurid.'],
          ],
          'Rubrik checklist perencanaan berbasis UbD (ringkasan Tabel 1.2)',
        ),
        p(
          'Setelah rubrik diisi, Anda memiliki **peta kekuatan dan ruang perbaikan**. Perhatikan terutama keselarasan: tujuan, asesmen, dan kegiatan harus terjalin utuh. Hasil analisis ini menjadi dasar menyempurnakan rencana, sehingga rencana akhir bukan hanya dokumen panduan, melainkan komitmen menghadirkan pengalaman belajar yang otentik, mendalam, dan berpusat pada pemahaman murid.',
        ),
        kotak(
          'contoh',
          'Guru Bisnis Digital menelaah modul ajarnya tentang "Perhitungan Harga Pokok Penjualan". Hasilnya: item tujuan sudah lengkap, tetapi belum ada pertanyaan esensial, dan asesmen hanya berupa soal hitungan. Perbaikannya: menambahkan pertanyaan esensial "Bagaimana penentuan harga memengaruhi keberlangsungan usaha?" dan tugas menghitung harga produk usaha kecil di sekitar sekolah.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Telaah rencana pembelajaran adalah refleksi mendalam, bukan pemeriksaan administratif.',
        'Rubrik checklist memeriksa ketiga langkah UbD: tujuan, asesmen, kegiatan.',
        'Keselarasan tujuan, asesmen, dan kegiatan adalah inti rencana berbasis UbD.',
        'Telaah lebih bermakna bila dilakukan bersama rekan sejawat, kepala sekolah, atau pengawas.',
      ],
      tugas: {
        petunjuk:
          'Ambil satu rencana pembelajaran/modul ajar yang pernah Anda susun. Telaah dengan rubrik checklist di atas (bila bisa, bersama rekan guru), lalu tuliskan hasilnya.',
        isian: [
          'Sebutkan rencana pembelajaran yang Anda telaah (mata pelajaran, kelas, topik).',
          'Item mana saja yang sudah terpenuhi (Sudah)? Tuliskan kekuatan utama rencana Anda.',
          'Item mana yang belum terpenuhi (Belum)? Tuliskan perbaikan konkret untuk setiap item tersebut.',
        ],
      },
      cek: [
        Q(
          'Tujuan utama menelaah rencana pembelajaran dengan rubrik UbD adalah ...',
          [
            'Merefleksikan kedalaman rancangan dalam mendorong pemahaman konseptual murid',
            'Memastikan semua kolom format administrasi terisi',
            'Membandingkan nilai rencana antar guru',
            'Mengurangi jumlah kegiatan pembelajaran',
          ],
          'Rubrik tidak hanya menilai kelengkapan dokumen, tetapi kedalaman rancangan dalam mendorong pemahaman.',
        ),
        Q(
          'Item "Ada pertanyaan esensial yang mendorong eksplorasi dan refleksi murid" termasuk dalam langkah UbD ...',
          ['Menentukan tujuan pembelajaran', 'Menentukan asesmen', 'Merancang kegiatan', 'Diseminasi hasil'],
          'Dalam rubrik, pertanyaan esensial diperiksa pada langkah 1 (tujuan).',
        ),
      ],
      sumber: `${SUMBER} subbab 1.3`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm3t1s5',
      alur: 'elaborasi',
      judul: 'Diseminasi Hasil Analisis dan Tantangan Menerapkan UbD',
      menit: 20,
      tujuan: [
        'Memilih cara berbagi hasil analisis perencanaan kepada rekan sejawat.',
        'Mengidentifikasi tantangan pribadi dalam menerapkan UbD melalui refleksi kritis.',
      ],
      bacaan: [
        p(
          '**Berbagi hasil pemikiran.** Hasil analisis rencana pembelajaran sebaiknya tidak disimpan sendiri. Dalam pendekatan pembelajaran mendalam, kemitraan melalui kolaborasi dan pertukaran ide antarpendidik menjadi fondasi praktik pendidikan yang bermakna dan kontekstual. Buku ajar menawarkan beberapa pilihan diseminasi:',
        ),
        daftar(
          [
            'Membagikan hasil telaah di media sosial dan meminta pendapat rekan sejawat.',
            'Membagikan di grup jejaring rekan sejawat dan meminta 1–2 rekan menanggapi.',
            'Menulis di blog pribadi dan membuka kolom komentar untuk masukan.',
            'Mempresentasikan di rapat guru, diikuti diskusi terbuka untuk umpan balik.',
          ],
          'Pilihan cara diseminasi',
          true,
        ),
        p('Pilih satu cara yang paling relevan untuk Anda; bentuk lain di luar keempat pilihan itu juga boleh.'),
        p(
          '**Mengenali tantangan.** Pemahaman yang kuat tentang langkah dan prinsip UbD adalah fondasi pengalaman belajar yang mendalam. Guru perlu jujur menilai sejauh mana ia memahami setiap langkah. Buku ajar menyediakan format refleksi kritis berikut:',
        ),
        tabel(
          ['Langkah UbD', 'Kolom refleksi yang diisi'],
          [
            ['Menentukan tujuan pembelajaran', 'Apa yang saya ketahui / Apa yang ingin saya ketahui / Bagaimana saya dapat mengetahuinya / Apa yang telah saya pelajari'],
            ['Menentukan asesmen', 'Empat kolom yang sama'],
            ['Merancang kegiatan pembelajaran', 'Empat kolom yang sama'],
          ],
          'Refleksi kritis perencanaan berbasis UbD (ringkasan Tabel 1.3)',
        ),
        p(
          'Mengidentifikasi tantangan **bukan pengakuan kelemahan**, melainkan langkah awal pertumbuhan profesional. Kesadaran ini adalah wujud berpikir kritis dan reflektif yang menjadi jantung perencanaan berkualitas. Dengan mengetahui area yang perlu dikuatkan, guru lebih siap mencari solusi, berkolaborasi, dan mengasah keterampilan, sehingga UbD berubah dari konsep teoretis menjadi praktik nyata.',
        ),
        kotak(
          'contoh',
          'Contoh isian baris "Menentukan asesmen": Yang saya ketahui: asesmen harus menjadi bukti tujuan. Yang ingin saya ketahui: cara menilai proyek aplikasi murid secara adil. Cara mengetahuinya: berdiskusi dengan guru produktif senior dan mencoba rubrik proyek. Yang telah saya pelajari: rubrik dengan kriteria jelas membuat umpan balik lebih terarah.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Diseminasi adalah bagian dari refleksi dan pembelajaran berkelanjutan guru.',
        'Pilihan diseminasi: media sosial, grup rekan sejawat, blog, atau rapat guru.',
        'Refleksi kritis memakai empat pertanyaan: yang diketahui, ingin diketahui, cara mengetahui, yang telah dipelajari.',
        'Mengenali tantangan adalah langkah awal pertumbuhan profesional, bukan tanda kelemahan.',
      ],
      tugas: {
        petunjuk:
          'Isi refleksi kritis untuk ketiga langkah UbD, lalu rencanakan cara Anda membagikan hasil analisis sesi sebelumnya. Anda dapat mendiskusikannya dengan rekan guru di sekolah.',
        isian: [
          'Langkah UbD mana yang paling menantang bagi Anda? Isi keempat kolom refleksi kritis untuk langkah tersebut.',
          'Cara diseminasi apa yang Anda pilih (misalnya rapat guru atau grup rekan sejawat)? Kepada siapa dan kapan?',
          'Tuliskan umpan balik yang Anda terima dari rekan (atau yang Anda harapkan), dan apa yang akan Anda ubah karenanya.',
        ],
      },
      cek: [
        Q(
          'Bagaimana buku ajar memandang kegiatan mengidentifikasi tantangan dalam menerapkan UbD?',
          [
            'Sebagai langkah awal pertumbuhan profesional',
            'Sebagai pengakuan bahwa guru tidak kompeten',
            'Sebagai tugas administratif yang boleh dilewati',
            'Sebagai alasan untuk tidak menerapkan UbD',
          ],
          'Mengidentifikasi tantangan adalah langkah awal yang fundamental untuk pertumbuhan profesional.',
        ),
        Q(
          'Mengapa guru dianjurkan mendiseminasikan hasil analisis perencanaannya?',
          [
            'Kolaborasi dan pertukaran ide antarpendidik menjadi fondasi praktik yang bermakna',
            'Agar rencana pembelajaran mendapat nilai tambahan',
            'Karena diwajibkan sebagai syarat kenaikan pangkat',
            'Agar rekan guru menyalin rencana tersebut apa adanya',
          ],
          'Dalam pembelajaran mendalam, kemitraan dan pertukaran ide antarpendidik adalah fondasi penting.',
        ),
      ],
      sumber: `${SUMBER} subbab 1.4 dan 1.5`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm3t1s6',
      alur: 'koneksi',
      judul: 'UbD dan Strategi Perencanaan Pembelajaran',
      menit: 15,
      tujuan: [
        'Mengaitkan prinsip UbD dengan strategi perencanaan yang pernah digunakan.',
        'Menjelaskan cara UbD membantu merancang pembelajaran yang mendalam.',
      ],
      bacaan: [
        p(
          'Untuk memperdalam pemahaman, buku ajar mengajak guru menggambarkan **hubungan antara prinsip UbD dan berbagai strategi perencanaan yang pernah digunakan**. Gunakan bentuk visual seperti peta konsep (mind map), poster, atau diagram. Aktivitas ini membantu guru merefleksikan diri, membangun pemahaman konseptual yang mendalam, dan menjadi bahan perbaikan berkelanjutan dalam merancang pembelajaran.',
        ),
        p(
          'Saat membuat peta konsep, perhatikan apa yang membedakan UbD dari cara tradisional. Cara tradisional sering dimulai dari **aktivitas atau materi pelajaran**, sedangkan UbD dimulai dari **hasil akhir yang diinginkan**. Buku ajar merangkum beberapa cara UbD membantu guru merancang pembelajaran mendalam:',
        ),
        daftar([
          '**Perencanaan mundur**: memulai dari apa yang harus diketahui, dipahami, dan mampu dilakukan murid di akhir unit. Ini membantu guru menetapkan tujuan yang jelas, mengenali ide-ide penting yang ingin dipahami dan diterapkan murid jauh setelah materi selesai, serta merumuskan pertanyaan esensial yang mengaktifkan proses berpikir murid.',
          '**Transfer pembelajaran**: tidak hanya mengajarkan fakta, tetapi memastikan murid paham mengapa fakta itu penting dan bagaimana menerapkannya dalam berbagai situasi.',
          '**Pergeseran peran guru**: dari "penyampai materi" menjadi aktivator, fasilitator, dan kolaborator yang aktif memeriksa apakah murid benar-benar paham, bukan sekadar mengajar lalu menganggap murid sudah paham (Smith & Colby, 2007).',
        ]),
        tabel(
          ['Aspek', 'Perencanaan berbasis materi/aktivitas', 'Perencanaan berbasis UbD'],
          [
            ['Titik awal', 'Daftar materi atau kegiatan', 'Hasil akhir dan gagasan besar'],
            ['Asesmen', 'Disusun setelah kegiatan, sering di akhir', 'Ditentukan sebelum kegiatan sebagai bukti'],
            ['Peran buku teks', 'Menjadi kurikulum', 'Menjadi sumber belajar'],
            ['Peran guru', 'Penyampai materi', 'Pelatih pemahaman dan fasilitator'],
          ],
          'Ringkasan perbandingan (disusun dari uraian buku ajar)',
        ),
        p(
          'Peta konsep Anda tidak perlu rumit. Yang penting, terlihat jelas strategi mana yang selama ini sudah sejalan dengan prinsip UbD dan strategi mana yang perlu digeser.',
        ),
        kotak(
          'contoh',
          'Di tengah peta: "UbD". Cabang 1 "Tujuan" dihubungkan ke strategi yang sudah biasa dipakai guru, misalnya merumuskan tujuan dari CP. Cabang 2 "Bukti" dihubungkan ke proyek aplikasi kasir sederhana. Cabang 3 "Kegiatan" dihubungkan ke pembelajaran berbasis proyek dan diskusi kelompok. Garis putus-putus menandai bagian yang belum selaras.',
          'Ilustrasi peta konsep guru RPL',
        ),
      ],
      poin: [
        'Peta konsep membantu melihat keterkaitan prinsip UbD dengan strategi yang pernah digunakan.',
        'Cara tradisional dimulai dari materi/aktivitas; UbD dimulai dari hasil akhir.',
        'Pertanyaan esensial mengaktifkan proses berpikir dan eksplorasi ide kunci.',
        'Transfer pembelajaran: murid tahu mengapa sesuatu penting dan bisa menerapkannya di berbagai situasi.',
      ],
      tugas: {
        petunjuk:
          'Buat peta konsep sederhana (boleh di kertas) yang menghubungkan prinsip UbD dengan strategi perencanaan yang pernah Anda gunakan, lalu uraikan isinya di sini.',
        isian: [
          'Strategi perencanaan apa saja yang pernah Anda gunakan, dan prinsip UbD mana yang sudah sejalan dengannya?',
          'Strategi mana yang perlu Anda geser agar sesuai dengan perencanaan mundur? Mengapa?',
        ],
      },
      cek: [
        Q(
          'Perbedaan utama UbD dengan perencanaan tradisional menurut buku ajar adalah ...',
          [
            'UbD dimulai dari hasil akhir yang diinginkan, bukan dari aktivitas atau materi',
            'UbD tidak memerlukan tujuan pembelajaran',
            'UbD hanya memakai asesmen sumatif',
            'UbD menghapus peran guru di kelas',
          ],
          'Cara tradisional sering dimulai dari aktivitas atau materi; UbD dari hasil akhir.',
        ),
        Q(
          'Memastikan murid memahami mengapa sebuah fakta penting dan dapat menerapkannya di berbagai situasi disebut ...',
          ['Transfer pembelajaran', 'Hafalan bermakna', 'Remedial', 'Pengayaan materi'],
          'Buku ajar menyebutnya transfer pembelajaran.',
        ),
      ],
      sumber: `${SUMBER} subbab 1.6 dan 1.7`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm3t1s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Menyusun Rencana Pembelajaran Berbasis UbD',
      menit: 25,
      tujuan: [
        'Menyusun rencana pembelajaran untuk satu topik yang mencerminkan tiga tahap UbD.',
        'Merencanakan pelaksanaan dan cara mengukur keberhasilannya di kelas.',
      ],
      bacaan: [
        p(
          'UbD memberi kerangka yang sistematis untuk merancang pembelajaran yang berorientasi pada pemahaman mendalam. Sebagai tindak lanjut, guru diharapkan mengembangkan gagasan dari pemahamannya tentang UbD dan mengaitkannya dengan kebutuhan pembelajaran di sekolah masing-masing. Langkah konkretnya adalah menyusun rencana pembelajaran yang mencerminkan **tiga tahap utama UbD**. Dengan begitu guru menjadi perancang pembelajaran yang reflektif, adaptif, dan berorientasi pada peningkatan pemahaman murid.',
        ),
        daftar(
          [
            'Tuliskan ide atau pemahaman penting yang Anda peroleh setelah mempelajari UbD.',
            'Pilih satu topik yang ingin dikembangkan dengan pendekatan UbD.',
            'Susun rencana pembelajaran yang memuat: (a) tujuan bermakna yang berfokus pada pemahaman, (b) asesmen yang menunjukkan bukti pemahaman murid, (c) kegiatan yang membangun pemahaman secara bertahap dan kontekstual.',
            'Gunakan format rencana yang biasa Anda pakai, lalu sesuaikan strukturnya agar mencerminkan tahapan UbD.',
          ],
          'Langkah aksi nyata',
          true,
        ),
        tabel(
          ['Tahap', 'Yang perlu Anda tulis'],
          [
            ['1. Hasil yang diinginkan', 'Tujuan, gagasan besar/pemahaman yang bertahan lama, pertanyaan esensial.'],
            ['2. Bukti', 'Tugas kinerja atau produk, asesmen formatif (for/as learning), kriteria penilaian.'],
            ['3. Rencana belajar', 'Urutan kegiatan, sumber belajar, dukungan, dan kesempatan refleksi murid.'],
          ],
          'Kerangka ringkas rencana UbD',
        ),
        p(
          'Ingat urutannya: tulis tahap 1 dan 2 **sebelum** menyusun kegiatan. Setelah selesai, periksa kembali rencana Anda dengan rubrik checklist dari Sesi 4 untuk memastikan ketiganya selaras.',
        ),
        kotak(
          'contoh',
          'Topik: Membuat formulir login (RPL, kelas XI). Tahap 1: gagasan besar "Aplikasi yang baik melindungi data penggunanya"; pertanyaan esensial "Mengapa validasi masukan penting bagi keamanan aplikasi?" Tahap 2: murid membuat formulir login dengan validasi dan menjelaskan alasannya di depan kelompok, dinilai dengan rubrik. Tahap 3: studi kasus kebocoran data sederhana, praktik bertahap, umpan balik sebaya, dan jurnal refleksi.',
          'Ilustrasi konteks SMK',
        ),
        kotak(
          'penting',
          'Jalankan rencana ini di kelas, kumpulkan bukti belajar murid, lalu gunakan hasilnya untuk memperbaiki rencana. Inilah prinsip perbaikan berkelanjutan dalam UbD.',
        ),
      ],
      poin: [
        'Aksi nyata = rencana pembelajaran satu topik yang memuat tiga tahap UbD.',
        'Tujuan dan bukti ditulis sebelum kegiatan.',
        'Format rencana yang biasa dipakai boleh digunakan, asal strukturnya mencerminkan UbD.',
        'Hasil belajar murid menjadi dasar perbaikan rencana berikutnya.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana aksi nyata Anda. Isi setiap kotak dengan konkret agar dapat langsung dijalankan di kelas.',
        isian: [
          'Ide atau pemahaman penting apa yang Anda peroleh dari mempelajari UbD?',
          'Apa topik yang Anda pilih, dan kapan akan dilaksanakan (kelas, minggu/tanggal)? Tuliskan tujuan, gagasan besar, dan pertanyaan esensialnya.',
          'Bagaimana Anda mengukur keberhasilannya? Tuliskan bukti/asesmen dan kriteria penilaian, lalu garis besar kegiatan belajarnya.',
          'Setelah dilaksanakan: apa yang berhasil, apa yang belum, dan apa yang akan Anda perbaiki?',
        ],
      },
      cek: [
        Q(
          'Dalam aksi nyata UbD, bagian rencana yang sebaiknya ditulis paling akhir adalah ...',
          ['Kegiatan pembelajaran', 'Tujuan pembelajaran', 'Bukti/asesmen pemahaman', 'Pertanyaan esensial'],
          'Kegiatan dirancang setelah tujuan dan bukti ditetapkan.',
        ),
        Q(
          'Bagaimana buku ajar menyarankan penggunaan format rencana pembelajaran dalam aksi nyata?',
          [
            'Memakai format yang biasa digunakan, lalu menyesuaikan strukturnya dengan tahapan UbD',
            'Wajib memakai format baru yang sama sekali berbeda',
            'Tidak perlu format, cukup daftar kegiatan',
            'Menyalin format rencana guru lain apa adanya',
          ],
          'Guru menggunakan format yang biasa dipakai dan menyesuaikan strukturnya.',
        ),
      ],
      sumber: `${SUMBER} subbab 1.7`,
    },
  ],

  tes: [
    Q(
      'Pendekatan Understanding by Design dikenal juga dengan sebutan ...',
      ['Backward Design', 'Forward Design', 'Teaching at the Right Level', 'Culturally Responsive Teaching'],
      'UbD juga disebut Backward Design karena perencanaan dimulai dari hasil akhir.',
    ),
    Q(
      'Seorang guru memulai rencana dengan membuka buku teks dan membagi babnya per pertemuan. Menurut UbD, apa kelemahan cara ini?',
      [
        'Buku teks diperlakukan sebagai kurikulum, bukan sumber belajar, dan tujuan belum jelas',
        'Buku teks seharusnya tidak dipakai sama sekali',
        'Pembagian per pertemuan membuat asesmen terlalu banyak',
        'Cara ini sudah sesuai dengan perencanaan mundur',
      ],
      'Prinsip UbD menghindari menjadikan buku teks sebagai kurikulum.',
    ),
    Q(
      'Guru menetapkan bahwa murid harus membuat dan mempresentasikan rencana usaha sebagai bukti pemahaman, sebelum merancang kegiatannya. Langkah UbD manakah yang sedang ia lakukan?',
      ['Menentukan asesmen (bukti)', 'Menentukan tujuan', 'Merancang kegiatan', 'Diseminasi'],
      'Menentukan bukti ketercapaian tujuan adalah langkah kedua UbD.',
    ),
    Q(
      'Murid dapat memahami alasan pelanggan yang kecewa terhadap sebuah layanan dengan menempatkan diri pada posisi pelanggan. Aspek pemahaman yang tampak adalah ...',
      ['Empati', 'Menafsirkan', 'Pengetahuan diri', 'Menjelaskan'],
      'Empati berarti memahami secara peka dan menempatkan diri pada posisi orang lain.',
    ),
    Q(
      'Mengapa asesmen dalam UbD tidak cukup hanya Assessment of Learning?',
      [
        'Pemahaman mendalam perlu dipantau dan dibangun lewat Assessment for dan as Learning juga',
        'Karena Assessment of Learning dilarang dalam kurikulum',
        'Karena nilai akhir tidak perlu dilaporkan',
        'Karena asesmen hanya boleh dilakukan murid sendiri',
      ],
      'Untuk mencapai tingkat pemahaman UbD, asesmen perlu dilengkapi for dan as learning.',
    ),
    Q(
      'Peran guru yang ditekankan dalam UbD adalah ...',
      [
        'Pelatih pemahaman: aktivator, fasilitator, dan kolaborator yang memeriksa apakah murid benar-benar paham',
        'Penyampai materi yang menuntaskan seluruh isi buku',
        'Pengawas yang hanya menilai di akhir unit',
        'Penonton yang membiarkan murid belajar tanpa arahan',
      ],
      'UbD menggeser peran guru dari penyampai materi menjadi pelatih pemahaman.',
    ),
    Q(
      'Dalam rubrik checklist UbD, item "Tujuan, asesmen, dan langkah pembelajaran selaras dan saling memperkuat" menekankan ...',
      ['Keselarasan antarkomponen rencana', 'Jumlah kegiatan yang banyak', 'Kelengkapan format administrasi', 'Penggunaan media digital'],
      'Inti rencana UbD adalah keterjalinan tujuan, asesmen, dan kegiatan.',
    ),
    Q(
      'Empat kolom refleksi kritis yang digunakan untuk mengenali tantangan menerapkan UbD adalah ...',
      [
        'Yang saya ketahui, yang ingin saya ketahui, bagaimana saya mengetahuinya, yang telah saya pelajari',
        'Kekuatan, kelemahan, peluang, ancaman',
        'Selalu, jarang, tidak pernah, belum tahu',
        'Tujuan, materi, metode, evaluasi',
      ],
      'Format refleksi kritis (Tabel 1.3) memakai empat pertanyaan tersebut.',
    ),
    Q(
      'Prinsip UbD tentang perbaikan berkelanjutan berarti ...',
      [
        'Hasil belajar murid memberi informasi untuk menyesuaikan kurikulum dan rencana',
        'Rencana yang sudah dibuat tidak boleh diubah lagi',
        'Guru mengganti pendekatan setiap minggu',
        'Perbaikan hanya dilakukan oleh pengawas',
      ],
      'Performa belajar murid memberi informasi penyesuaian yang diperlukan.',
    ),
    Q(
      'Gagasan besar yang baik dalam tujuan pembelajaran UbD memiliki ciri ...',
      [
        'Tetap bermakna dan diingat murid lama setelah pembelajaran selesai',
        'Berupa daftar istilah yang harus dihafal',
        'Hanya berlaku untuk satu soal ujian',
        'Selalu diambil dari judul bab buku teks',
      ],
      'Gagasan besar disebut pemahaman yang bertahan lama.',
    ),
  ],
};
