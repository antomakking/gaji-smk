import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Buku Ajar Pembelajaran Mendalam dan Asesmen Umum (PPG 2025), Topik 2';

export const TOPIK: Topik = {
  id: 'm3t2',
  judul: 'Merancang Pembelajaran Terdiferensiasi',
  ringkas:
    'Memahami perbedaan individu murid sebagai aset, memetakan kebutuhan belajar (kesiapan, minat, profil belajar), menerapkan diferensiasi konten, proses, produk, dan lingkungan belajar, mengaitkannya dengan UbD, hingga menyusun rencana pembelajaran terdiferensiasi.',
  tujuan: [
    'Menelaah konsep dan prinsip pembelajaran terdiferensiasi.',
    'Menganalisis praktik pembelajaran terdiferensiasi berdasarkan aspek konten, proses, produk, dan lingkungan belajar.',
    'Merancang pembelajaran terdiferensiasi yang berorientasi pada kebutuhan belajar murid.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm3t2s1',
      alur: 'mulai',
      judul: 'Pembelajaran yang Berorientasi pada Perbedaan Individu Murid',
      menit: 15,
      tujuan: [
        'Merefleksikan keberagaman murid di kelas sendiri.',
        'Menjelaskan mengapa perbedaan individu murid dipandang sebagai peluang, bukan hambatan.',
      ],
      pemantik: ['Apakah semua murid di kelas Anda belajar dengan cara, kecepatan, dan minat yang sama?'],
      bacaan: [
        p(
          'Setiap murid memiliki karakteristik dan latar belakang yang berbeda. Keberagaman ini langsung berdampak pada **kebutuhan belajar yang tidak seragam**. Agar pengalaman belajar bermakna dan mendalam, pembelajaran perlu bersifat **adaptif dan responsif** terhadap perbedaan tersebut.',
        ),
        p(
          'Buku ajar menegaskan bahwa memahami perbedaan individu adalah fondasi pendidikan modern: setiap murid adalah pribadi unik dengan karakteristik, kebutuhan, dan potensi yang berbeda. Guru juga perlu membangun **hubungan emosional** dengan murid melalui komunikasi yang empatik dan pengakuan atas keunikan masing-masing. Murid yang merasa dihargai akan lebih termotivasi untuk terlibat aktif.',
        ),
        p(
          'Perbedaan individu **bukan hambatan**, melainkan peluang untuk menyajikan pembelajaran yang lebih peka. Langkah pertamanya adalah mengakui bahwa setiap anak memiliki kekuatan kognitif, minat, latar belakang sosio-emosional, dan tingkat kesiapan yang beragam. Dari sini guru beralih dari pendekatan **"satu ukuran untuk semua"** menuju pendekatan yang **terdiferensiasi**, yaitu:',
        ),
        daftar([
          'Merancang aktivitas yang mengakomodasi beragam cara murid memproses informasi.',
          'Menyediakan pilihan cara murid menunjukkan pemahaman.',
          'Memanfaatkan kekuatan unik setiap murid untuk memperkaya pengalaman belajar seluruh kelas.',
        ]),
        p(
          'Contoh dari buku ajar: seorang murid unggul dalam pemecahan masalah logis, yang lain lebih terampil dalam ekspresi artistik atau penalaran spasial, ada pula yang sangat berminat pada topik tertentu. Guru dapat menanggapinya dengan menawarkan berbagai jalur eksplorasi, materi dengan tingkat kedalaman berbeda, dan proyek berbasis minat. Dengan memandang perbedaan sebagai **aset**, guru membuka inovasi pedagogis dan menciptakan lingkungan belajar yang inklusif, tempat setiap murid merasa dihargai dan berkesempatan mencapai potensinya.',
        ),
        kotak(
          'contoh',
          'Di satu kelas X RPL, ada murid yang sudah terbiasa membuat game sederhana, ada yang baru pertama kali memegang laptop, ada yang lebih suka mendesain tampilan, dan ada yang senang menjelaskan ke temannya. Jika semua diberi tugas dan cara belajar yang sama persis, sebagian akan bosan dan sebagian lain tertinggal.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Keberagaman murid menimbulkan kebutuhan belajar yang tidak seragam.',
        'Pembelajaran perlu adaptif dan responsif terhadap perbedaan individu.',
        'Hubungan emosional dan komunikasi empatik membuat murid merasa dihargai dan termotivasi.',
        'Perbedaan murid adalah aset dan peluang, bukan hambatan.',
        'Diferensiasi menggantikan pendekatan "satu ukuran untuk semua".',
      ],
      tugas: {
        petunjuk: 'Pikirkan satu kelas yang Anda ajar saat ini, lalu jawab pertanyaan berikut.',
        isian: [
          'Gambarkan keberagaman murid di kelas tersebut: perbedaan kesiapan, minat, cara belajar, atau latar belakang apa yang Anda amati?',
          'Selama ini, bagaimana Anda menanggapi perbedaan tersebut? Apakah cenderung "satu ukuran untuk semua"?',
          'Sebutkan satu kekuatan unik murid yang bisa Anda manfaatkan untuk memperkaya belajar seluruh kelas.',
        ],
      },
      cek: [
        Q(
          'Bagaimana buku ajar memandang perbedaan individu murid dalam pembelajaran?',
          [
            'Sebagai peluang dan aset untuk menyajikan pembelajaran yang lebih peka',
            'Sebagai hambatan yang harus dihilangkan',
            'Sebagai alasan memisahkan murid ke kelas yang berbeda',
            'Sebagai hal yang tidak perlu diperhatikan guru',
          ],
          'Perbedaan individu dipandang sebagai peluang dan aset.',
        ),
        Q(
          'Pendekatan yang ingin ditinggalkan melalui pembelajaran terdiferensiasi adalah ...',
          ['"Satu ukuran untuk semua"', 'Pembelajaran berpusat pada murid', 'Pembelajaran berbasis minat', 'Kelompok belajar fleksibel'],
          'Guru beralih dari "satu ukuran cocok untuk semua" menuju pendekatan terdiferensiasi.',
        ),
      ],
      sumber: `${SUMBER} subbab 2.1`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm3t2s2',
      alur: 'konsep',
      judul: 'Memenuhi Kebutuhan Murid dan Diferensiasi Konten',
      menit: 25,
      tujuan: [
        'Menjelaskan dasar pembelajaran yang berpihak pada kebutuhan murid.',
        'Menyebutkan empat aspek diferensiasi menurut Tomlinson.',
        'Memberi contoh diferensiasi konten berdasarkan kesiapan, minat, dan profil belajar.',
      ],
      bacaan: [
        p(
          'Setiap murid berbeda dalam kemampuan, minat, gaya belajar, dan latar belakang pengetahuan. Karena itu guru perlu menciptakan pembelajaran yang adaptif, yang dikenal sebagai **pembelajaran yang berpihak pada kebutuhan murid** dan menekankan prinsip keadilan dalam pendidikan (Banks, 2009). Sejalan dengan John Dewey (1938), pendidikan bukan sekadar transfer ilmu, melainkan interaksi murid dengan lingkungan belajarnya untuk membangun pemahaman yang mendalam dan aplikatif.',
        ),
        p(
          'Langkah awalnya adalah **memetakan karakteristik murid**: kesiapan belajar, minat, gaya belajar, dan latar belakang. Pemetaan ini sejalan dengan gagasan Vygotsky (1978) tentang zona perkembangan proksimal dan **scaffolding**, yaitu dukungan guru yang membantu murid maju dari apa yang sudah bisa ke apa yang hampir bisa.',
        ),
        p(
          'Kerangka pembelajaran terdiferensiasi dikembangkan oleh **Carol Ann Tomlinson**. Guru dapat menyesuaikan pembelajaran melalui tiga pilar, yaitu **konten, proses, dan produk**, ditambah **lingkungan belajar** yang aman, menghargai, dan menantang. Dalam kurikulum nasional, diferensiasi juga sejalan dengan prinsip pembelajaran mendalam: **berkesadaran, bermakna, dan menggembirakan**.',
        ),
        p(
          '**Diferensiasi konten** berfokus pada bagaimana materi disajikan, yaitu menyesuaikan materi atau informasi yang dipelajari murid. Guru dapat mempertimbangkan tiga hal:',
        ),
        tabel(
          ['Dasar', 'Arti', 'Contoh penyesuaian konten'],
          [
            ['Kesiapan belajar', 'Pengetahuan/keterampilan awal murid tentang topik', 'Teks dengan tingkat kesulitan berbeda; materi pengantar bagi yang membutuhkan; materi lebih kompleks bagi yang sudah menguasai dasar; ragam sumber (buku, video, artikel, podcast).'],
            ['Minat', 'Topik atau aspek yang menarik perhatian murid', 'Pilihan topik penelitian; contoh/ilustrasi sesuai minat; mengaitkan materi dengan hobi atau pengalaman murid.'],
            ['Profil belajar', 'Cara murid paling efektif belajar', 'Penyajian visual, auditori, atau kinestetik; pilihan belajar mandiri, berpasangan, atau kelompok kecil; ragam moda pembelajaran.'],
          ],
          'Diferensiasi konten',
        ),
        kotak(
          'contoh',
          'Topik "Dasar HTML". Murid yang belum pernah membuat halaman web mendapat lembar panduan bergambar langkah demi langkah; murid yang sudah mahir mendapat tantangan membuat tata letak dengan tabel dan formulir. Materi tersedia dalam bentuk video tutorial dan teks, dan contoh halaman yang dibuat boleh bertema hobi masing-masing (sepak bola, kuliner, musik).',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Pembelajaran berpihak pada murid menekankan prinsip keadilan (Banks, 2009).',
        'Pemetaan kebutuhan mencakup kesiapan, minat, gaya/profil belajar, dan latar belakang.',
        'Scaffolding membantu murid maju dalam zona perkembangan proksimalnya (Vygotsky).',
        'Empat aspek diferensiasi Tomlinson: konten, proses, produk, lingkungan belajar.',
        'Diferensiasi konten disesuaikan dengan kesiapan, minat, dan profil belajar.',
      ],
      cek: [
        Q(
          'Guru menyiapkan teks dengan tingkat kesulitan berbeda untuk murid yang kemampuan awalnya berbeda. Ini diferensiasi konten berdasarkan ...',
          ['Kesiapan belajar', 'Minat', 'Profil belajar', 'Lingkungan belajar'],
          'Kesiapan belajar adalah tingkat pengetahuan atau keterampilan awal murid.',
        ),
        Q(
          'Tiga pilar utama diferensiasi menurut Tomlinson adalah ...',
          ['Konten, proses, produk', 'Tujuan, asesmen, kegiatan', 'Minat, bakat, prestasi', 'Visual, auditori, kinestetik'],
          'Tiga pilar diferensiasi adalah konten, proses, dan produk, ditambah lingkungan belajar.',
        ),
        Q(
          'Menyajikan informasi melalui peta konsep, rekaman diskusi, atau simulasi adalah penyesuaian berdasarkan ...',
          ['Profil belajar', 'Kesiapan belajar', 'Minat', 'Diferensiasi produk'],
          'Profil belajar terkait cara murid paling efektif belajar, termasuk preferensi penyajian.',
        ),
      ],
      sumber: `${SUMBER} subbab 2.2`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm3t2s3',
      alur: 'kolaborasi',
      judul: 'Diferensiasi Proses, Produk, dan Lingkungan Belajar',
      menit: 25,
      tujuan: [
        'Menjelaskan ragam strategi diferensiasi proses dan produk.',
        'Menjelaskan penyesuaian lingkungan belajar.',
        'Menganalisis kasus kelas bersama rekan guru dan mengusulkan diferensiasi yang sesuai.',
      ],
      bacaan: [
        p(
          '**Diferensiasi proses** berkaitan dengan aktivitas belajar dan cara guru membimbing murid. Guru memakai strategi yang beragam agar setiap murid dapat melakukan kegiatan yang sesuai kebutuhannya sehingga terbangun pemahaman yang mendalam. Contohnya:',
        ),
        daftar([
          '**Kelompok fleksibel**: murid dikelompokkan secara dinamis berdasarkan kesiapan, minat, atau profil belajar (tutor sebaya, kelompok diskusi, kelompok dengan bantuan guru).',
          '**Kegiatan berjenjang (tiered activities)**: beberapa kegiatan untuk tujuan yang sama, dengan kompleksitas, dukungan, atau kecepatan berbeda.',
          '**Pusat/stasiun belajar**: beberapa stasiun di kelas dengan kegiatan berbeda, dikerjakan mandiri atau berkelompok.',
          '**Pilihan aktivitas**: murid memilih cara berlatih, misalnya membuat peta pikiran, menulis jurnal refleksi, atau berdiskusi.',
          '**Jumlah dukungan**: dari bantuan personal langsung hingga sekadar pertanyaan pemandu bagi murid yang lebih mandiri.',
        ]),
        p(
          '**Diferensiasi produk** adalah variasi hasil tugas dan penilaian hasil belajar, **tetap mengacu pada tujuan pembelajaran yang sama**. Murid diberi pilihan mengekspresikan pemahamannya sesuai kekuatan dan preferensinya, misalnya pilihan format (laporan tertulis, presentasi, proyek visual), produk kreatif, atau proyek kolaboratif.',
        ),
        p(
          '**Lingkungan belajar** mencakup unsur kelas yang konkret maupun tidak berwujud. Guru dapat menyesuaikannya untuk kebutuhan afektif atau kognitif murid: ada yang lebih nyaman bekerja dengan teman, ada yang butuh bantuan mengatur diri, ada yang perlu rutinitas lebih terstruktur, ada yang berkembang dengan otonomi lebih besar, dan ada yang lebih baik di area bebas gangguan visual. Penyesuaian bisa menyangkut budaya belajar, waktu, ruang, materi, dan tata letak ruangan (Tomlinson & Imbeau, 2010).',
        ),
        kotak(
          'penting',
          'Diferensiasi tidak berarti tujuan pembelajarannya berbeda-beda. Tujuannya tetap sama; yang disesuaikan adalah jalan, dukungan, dan cara murid menunjukkan pemahaman.',
        ),
        kotak(
          'kasus',
          'Kelas XI Bisnis Digital belajar membuat konten promosi produk. Hasil asesmen awal: 8 murid sudah pernah berjualan daring, 15 murid paham konsep tetapi belum pernah praktik, 7 murid masih bingung membedakan fitur dan manfaat produk. Beberapa murid pendiam dan enggan tampil, beberapa sangat suka desain visual. Diskusikan: diferensiasi proses, produk, dan lingkungan belajar apa yang cocok?',
          'Kasus untuk dianalisis (ilustrasi konteks SMK)',
        ),
      ],
      poin: [
        'Diferensiasi proses: kelompok fleksibel, kegiatan berjenjang, stasiun belajar, pilihan aktivitas, jumlah dukungan.',
        'Diferensiasi produk: variasi cara menunjukkan pemahaman dengan tujuan yang sama.',
        'Lingkungan belajar: menyesuaikan budaya belajar, waktu, ruang, materi, dan tata letak.',
        'Tujuan pembelajaran tetap sama; yang disesuaikan adalah jalan dan dukungannya.',
      ],
      tugas: {
        petunjuk:
          'Analisis kasus kelas XI Bisnis Digital di atas, sebaiknya bersama satu atau dua rekan guru. Tuliskan usulan Anda.',
        isian: [
          'Bagaimana Anda membentuk kelompok fleksibel dan memberi dukungan berbeda untuk ketiga kelompok kesiapan tersebut?',
          'Pilihan produk apa yang bisa Anda tawarkan agar murid pendiam dan murid yang suka desain sama-sama dapat menunjukkan pemahaman?',
          'Penyesuaian lingkungan belajar apa (ruang, waktu, suasana) yang Anda usulkan?',
        ],
      },
      cek: [
        Q(
          'Guru menyiapkan tiga versi lembar kerja untuk tujuan yang sama dengan tingkat kompleksitas berbeda. Strategi ini disebut ...',
          ['Kegiatan berjenjang (tiered activities)', 'Diferensiasi produk', 'Pusat belajar', 'Asesmen sumatif'],
          'Kegiatan berjenjang menyediakan kegiatan berbeda untuk tujuan yang sama dengan kompleksitas bervariasi.',
        ),
        Q(
          'Murid boleh menunjukkan pemahamannya lewat laporan, presentasi, atau infografis. Ini contoh ...',
          ['Diferensiasi produk', 'Diferensiasi konten', 'Diferensiasi proses', 'Lingkungan belajar'],
          'Diferensiasi produk memberi pilihan format untuk menunjukkan pemahaman.',
        ),
        Q(
          'Pernyataan yang tepat tentang diferensiasi produk adalah ...',
          [
            'Tugas dan penilaian beragam, tetapi tetap mengacu pada tujuan pembelajaran yang sama',
            'Setiap murid memiliki tujuan pembelajaran yang berbeda',
            'Murid bebas tidak mengumpulkan tugas',
            'Hanya murid berprestasi yang boleh memilih produk',
          ],
          'Buku ajar menegaskan variasi produk tetap mengacu pada tujuan yang sama.',
        ),
      ],
      sumber: `${SUMBER} subbab 2.2`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm3t2s4',
      alur: 'demonstrasi',
      judul: 'Analisis Praktik Pembelajaran Terdiferensiasi',
      menit: 25,
      tujuan: [
        'Mengamati praktik pembelajaran terdiferensiasi dengan instrumen telaah.',
        'Menyusun narasi reflektif tentang kelebihan, tantangan, dan peluang perbaikan praktik yang diamati.',
      ],
      bacaan: [
        p(
          'Memahami teori saja belum cukup. Guru juga membutuhkan **inspirasi praktis** dari sesama guru yang sudah mencoba menerapkan pembelajaran terdiferensiasi. Buku ajar mengajak guru mengamati video praktik pembelajaran terdiferensiasi, yaitu guru yang menyesuaikan pembelajaran dengan karakteristik, gaya belajar, dan minat murid sehingga pengalaman belajar menjadi bermakna, reflektif, dan kontekstual (Hattie & Donoghue, 2016).',
        ),
        p(
          'Dalam aplikasi ini, Anda dapat mengamati **video praktik pembelajaran terdiferensiasi mana pun** yang Anda temukan, atau lebih baik lagi **mengamati langsung kelas rekan guru** di sekolah (dengan izin). Gunakan instrumen berikut untuk mencatat aspek diferensiasi yang teramati:',
        ),
        tabel(
          ['Aspek', 'Indikator yang diamati (Teramati / Tidak)'],
          [
            ['Konten', 'Materi berbeda sesuai tingkat kemampuan murid.'],
            ['Konten', 'Sumber belajar bervariasi.'],
            ['Konten', 'Materi disajikan dalam beragam bentuk.'],
            ['Konten', 'Ada perbedaan cara murid mengakses informasi.'],
            ['Proses', 'Murid dikelompokkan berdasarkan kesiapan, minat, atau gaya belajar.'],
            ['Proses', 'Guru memberi scaffolding sesuai kebutuhan murid.'],
            ['Produk', 'Murid diberi pilihan cara menunjukkan pemahaman.'],
            ['Produk', 'Tugas akhir bervariasi sesuai gaya belajar atau minat.'],
            ['Lingkungan', 'Suasana belajar fleksibel, aman, dan nyaman.'],
            ['Lingkungan', 'Suasana kelas mendukung kerja kelompok, mandiri, atau eksplorasi.'],
          ],
          'Instrumen telaah praktik terdiferensiasi (ringkasan Tabel 2.1)',
        ),
        p(
          'Telaah praktik nyata membantu Anda melihat cara menyesuaikan metode dengan kebutuhan murid di kelas sendiri. Hal ini selaras dengan prinsip diferensiasi yang menempatkan murid sebagai **subjek aktif** dan mendorong berpikir kritis, kolaborasi, dan kreativitas (Fullan & Langworthy, 2014; Kolb, 1984).',
        ),
        p(
          'Setelah mengamati, susun **narasi reflektif** tentang kelebihan, tantangan, dan peluang perbaikan dari setiap aspek diferensiasi yang Anda lihat. Narasi ini menjadi bagian dari pengembangan profesional berkelanjutan Anda.',
        ),
        kotak(
          'contoh',
          'Catatan observasi kelas praktik jaringan: guru membagi murid ke tiga stasiun (merakit kabel, konfigurasi IP, simulasi di aplikasi). Teramati: kelompok fleksibel dan scaffolding berupa kartu petunjuk. Belum teramati: pilihan produk, karena semua murid mengumpulkan laporan dengan format sama.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Inspirasi praktis dari praktik guru lain memperkuat pemahaman teori diferensiasi.',
        'Telaah praktik memakai indikator konten, proses, produk, dan lingkungan belajar.',
        'Mengamati kelas rekan guru adalah alternatif yang sangat kontekstual.',
        'Hasil telaah dituangkan dalam narasi reflektif: kelebihan, tantangan, peluang perbaikan.',
      ],
      tugas: {
        petunjuk:
          'Amati satu praktik pembelajaran terdiferensiasi (video atau kelas rekan guru dengan izin). Gunakan instrumen di atas, lalu tuliskan hasil telaah Anda.',
        isian: [
          'Praktik apa yang Anda amati (mata pelajaran, kelas, sumber)? Indikator mana saja yang teramati?',
          'Tuliskan kelebihan praktik tersebut pada setiap aspek diferensiasi yang tampak.',
          'Apa tantangan dan peluang perbaikannya? Apa yang bisa Anda adaptasi untuk kelas Anda sendiri?',
        ],
      },
      cek: [
        Q(
          'Guru memberikan kartu petunjuk tambahan hanya kepada murid yang masih kesulitan. Dalam instrumen telaah, ini termasuk indikator ...',
          ['Diferensiasi proses: scaffolding sesuai kebutuhan', 'Diferensiasi produk', 'Lingkungan belajar', 'Diferensiasi konten berdasarkan minat'],
          'Scaffolding sesuai kebutuhan murid termasuk indikator diferensiasi proses.',
        ),
        Q(
          'Setelah menelaah praktik pembelajaran terdiferensiasi, guru dianjurkan menyusun ...',
          [
            'Narasi reflektif tentang kelebihan, tantangan, dan peluang perbaikan',
            'Laporan nilai murid di kelas yang diamati',
            'Daftar kesalahan guru yang diamati untuk dilaporkan',
            'Ringkasan materi pelajaran yang diajarkan',
          ],
          'Buku ajar meminta narasi reflektif sebagai bagian pengembangan profesional berkelanjutan.',
        ),
      ],
      sumber: `${SUMBER} subbab 2.3`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm3t2s5',
      alur: 'elaborasi',
      judul: 'Diseminasi dan Tantangan Merancang Pembelajaran Terdiferensiasi',
      menit: 20,
      tujuan: [
        'Membagikan hasil analisis praktik terdiferensiasi kepada rekan sejawat.',
        'Mengidentifikasi pemahaman dan tantangan pribadi pada setiap aspek diferensiasi.',
      ],
      bacaan: [
        p(
          '**Berbagi hasil telaah.** Hasil analisis praktik pembelajaran terdiferensiasi sebaiknya dibagikan sebagai bagian dari refleksi dan pembelajaran berkelanjutan. Dalam pembelajaran mendalam, kolaborasi dan pertukaran ide antarpendidik menjadi fondasi praktik yang bermakna dan kontekstual. Pilihan diseminasi yang ditawarkan buku ajar:',
        ),
        daftar(
          [
            'Membagikan di media sosial dan meminta pendapat rekan sejawat.',
            'Membagikan di grup jejaring rekan sejawat dan meminta 1–2 rekan menanggapi.',
            'Menulis di blog pribadi dan membuka kolom komentar.',
            'Mempresentasikan di rapat guru dengan diskusi terbuka.',
          ],
          'Pilihan cara diseminasi',
          true,
        ),
        p(
          'Pilih satu cara yang paling relevan dengan situasi Anda. Kegiatan ini adalah bagian dari belajar mandiri untuk memperdalam pemahaman tentang pembelajaran terdiferensiasi. Umpan balik dari rekan dapat memperlihatkan hal yang terlewat saat Anda menelaah praktik sendirian.',
        ),
        p(
          '**Mengenali tantangan.** Pemahaman prinsip diferensiasi adalah landasan pengalaman belajar yang bermakna dan inklusif. Guru diajak berpikir reflektif: sejauh mana saya memahami setiap aspek diferensiasi? Refleksi ini bukan hanya untuk menilai pengetahuan, tetapi juga untuk **merencanakan tindak lanjut perbaikan yang terukur dan terarah**. Diskusi dengan rekan sejawat, kepala sekolah, atau pengawas sangat membantu karena memberi pertukaran ide dan umpan balik yang membangun.',
        ),
        tabel(
          ['Aspek diferensiasi', 'Kolom refleksi yang diisi'],
          [
            ['Konten', 'Apa yang saya ketahui / Apa yang ingin saya ketahui / Bagaimana saya dapat mengetahuinya / Apa yang telah saya pelajari'],
            ['Proses', 'Empat kolom yang sama'],
            ['Produk', 'Empat kolom yang sama'],
            ['Lingkungan belajar', 'Empat kolom yang sama'],
          ],
          'Refleksi pemahaman pembelajaran terdiferensiasi (ringkasan Tabel 2.2)',
        ),
        p(
          'Dengan mengisi refleksi ini, guru semakin sadar akan pemahaman dan penerapan diferensiasinya sendiri, sehingga mampu menciptakan lingkungan belajar yang **menantang, inklusif, dan bermakna**.',
        ),
        kotak(
          'contoh',
          'Baris "Proses": Yang saya ketahui: kelompok bisa dibentuk berdasarkan kesiapan. Yang ingin saya ketahui: cara mengelola tiga kelompok sekaligus di lab komputer tanpa kelas menjadi gaduh. Cara mengetahuinya: mengamati kelas guru produktif lain dan mencoba stasiun belajar. Yang telah saya pelajari: kartu tugas tertulis per stasiun mengurangi pertanyaan berulang.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Diseminasi hasil telaah adalah bagian refleksi dan belajar berkelanjutan.',
        'Refleksi diferensiasi memakai empat pertanyaan untuk setiap aspek: konten, proses, produk, lingkungan.',
        'Refleksi bertujuan merencanakan tindak lanjut yang terukur dan terarah.',
        'Kolaborasi dengan rekan, kepala sekolah, dan pengawas memperkaya umpan balik.',
      ],
      tugas: {
        petunjuk:
          'Isi refleksi pemahaman diferensiasi, lalu rencanakan cara membagikan hasil telaah praktik dari sesi sebelumnya. Diskusikan dengan rekan guru bila memungkinkan.',
        isian: [
          'Aspek diferensiasi mana yang paling menantang bagi Anda? Isi keempat kolom refleksi untuk aspek tersebut.',
          'Cara diseminasi apa yang Anda pilih, kepada siapa, dan kapan?',
          'Tindak lanjut terukur apa yang akan Anda lakukan untuk mengatasi tantangan tersebut?',
        ],
      },
      cek: [
        Q(
          'Tujuan refleksi pemahaman pembelajaran terdiferensiasi menurut buku ajar adalah ...',
          [
            'Menilai pengetahuan sekaligus merencanakan tindak lanjut perbaikan yang terukur dan terarah',
            'Membandingkan diri dengan guru lain',
            'Menentukan nilai akhir murid',
            'Mengganti rencana pembelajaran dengan format baru',
          ],
          'Refleksi bukan hanya menilai pengetahuan, tetapi juga merencanakan tindak lanjut.',
        ),
        Q(
          'Pihak yang disebut buku ajar dapat diajak berdiskusi dalam proses refleksi ini adalah ...',
          ['Rekan sejawat, kepala sekolah, dan pengawas', 'Hanya orang tua murid', 'Hanya murid', 'Hanya dinas pendidikan'],
          'Buku ajar menyebut rekan sejawat, kepala sekolah, maupun pengawas sekolah.',
        ),
      ],
      sumber: `${SUMBER} subbab 2.4 dan 2.5`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm3t2s6',
      alur: 'koneksi',
      judul: 'Kaitan Understanding by Design dengan Pembelajaran Terdiferensiasi',
      menit: 20,
      tujuan: [
        'Menjelaskan bagaimana UbD dan pembelajaran terdiferensiasi saling melengkapi.',
        'Menggambarkan keterkaitan keduanya dalam bentuk visual.',
      ],
      bacaan: [
        p(
          'Pada Topik 1 Anda telah mempelajari UbD; pada topik ini, pembelajaran terdiferensiasi. Bagaimana keduanya terhubung? Menganalisis hubungan ini membantu guru membangun **pemahaman relasional**, yaitu memahami beberapa konsep sebagai satu kesatuan yang saling terhubung.',
        ),
        tabel(
          ['', 'UbD', 'Pembelajaran terdiferensiasi'],
          [
            ['Pertanyaan utama', 'Ke mana tujuan belajar dan apa buktinya?', 'Bagaimana setiap murid yang berbeda dapat mencapainya?'],
            ['Peran', 'Peta jalan: target pemahaman mendalam, ide besar, cara menilai', 'Strategi praktis: menyesuaikan jalur, dukungan, dan cara menunjukkan pemahaman'],
            ['Asesmen', 'Asesmen formatif dan sumatif yang jelas', 'Hasil asesmen dipakai terus-menerus untuk menyesuaikan pengajaran'],
          ],
          'Bagaimana keduanya saling melengkapi',
        ),
        p(
          'UbD memberi guru **peta jalan yang jelas** tentang tujuan pembelajaran mendalam dan bagaimana bukti pemahaman akan terlihat. Namun, UbD tidak membahas secara eksplisit bagaimana mencapai tujuan itu **untuk setiap murid yang berbeda**. Di sinilah pembelajaran terdiferensiasi berperan, dengan strategi praktis berdasarkan kesiapan, minat, kebutuhan, dan profil belajar murid.',
        ),
        daftar(
          [
            'Guru memakai UbD untuk menentukan target pemahaman mendalam, ide-ide besar, dan cara menilainya. Ini mencegah pembelajaran dangkal (surface learning) yang hanya mengejar cakupan materi (Hermes & Rimanoczy, 2018).',
            'Guru menerapkan diferensiasi agar semua murid, apa pun perbedaannya, berkesempatan terbaik mencapai target tersebut.',
            'Hasil asesmen digunakan untuk menyesuaikan pengajaran secara langsung (real-time) demi pemahaman yang lebih dalam.',
          ],
          'Siklus perencanaan dan pelaksanaan',
          true,
        ),
        p(
          'Buku ajar mengajak guru membuat **peta konsep, poster, atau infografis** yang menunjukkan keterkaitan UbD dan diferensiasi. Ini bukan sekadar latihan kreatif, melainkan alat refleksi untuk berpikir sistematis dan menemukan area yang bisa diperkuat. Aktivitas ini juga melatih **metakognisi**, yaitu kemampuan menyadari dan mengelola proses berpikir sendiri (Flavell, 1979), sehingga guru dapat merancang pembelajaran yang mendalam, bermakna, dan menggembirakan.',
        ),
        kotak(
          'contoh',
          'Unit "Basis Data" (RPL). UbD: gagasan besar "Data yang terstruktur memudahkan pengambilan keputusan"; bukti: murid merancang basis data untuk kasus nyata. Diferensiasi: kasus dipilih sesuai minat (toko daring, perpustakaan, klub olahraga), murid yang belum siap mendapat templat tabel, murid yang mahir ditantang menambah relasi yang lebih kompleks.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'UbD menetapkan ke mana tujuan dan apa buktinya; diferensiasi memastikan setiap murid bisa sampai.',
        'UbD mencegah pembelajaran dangkal yang hanya mengejar cakupan materi.',
        'Asesmen dalam UbD dipakai diferensiasi untuk menyesuaikan pengajaran secara terus-menerus.',
        'Membuat visual keterkaitan keduanya melatih berpikir sistematis dan metakognisi guru.',
      ],
      tugas: {
        petunjuk:
          'Buat peta konsep atau infografis sederhana (boleh di kertas) yang menghubungkan UbD dan pembelajaran terdiferensiasi, lalu uraikan isinya di sini.',
        isian: [
          'Jelaskan dengan kata-kata Anda sendiri bagaimana UbD dan diferensiasi saling melengkapi dalam satu unit yang Anda ajar.',
          'Bagian mana dari perencanaan Anda selama ini yang paling perlu diperkuat agar keduanya terpadu?',
        ],
      },
      cek: [
        Q(
          'Menurut buku ajar, apa yang tidak dibahas secara eksplisit oleh UbD sehingga dilengkapi pembelajaran terdiferensiasi?',
          [
            'Cara mencapai tujuan untuk setiap murid yang berbeda',
            'Penetapan tujuan pembelajaran',
            'Penentuan bukti pemahaman',
            'Pentingnya ide besar',
          ],
          'UbD memberi peta jalan, sedangkan diferensiasi memberi strategi untuk setiap murid.',
        ),
        Q(
          'Kemampuan guru menyadari dan mengelola proses berpikirnya sendiri disebut ...',
          ['Metakognisi', 'Scaffolding', 'Diferensiasi', 'Surface learning'],
          'Metakognisi adalah kemampuan menyadari dan mengelola proses berpikir sendiri (Flavell, 1979).',
        ),
      ],
      sumber: `${SUMBER} subbab 2.6`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm3t2s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Praktik Perancangan Pembelajaran Terdiferensiasi',
      menit: 25,
      tujuan: [
        'Menyusun rencana pembelajaran satu topik yang secara eksplisit mengakomodasi keragaman murid.',
        'Merencanakan pelaksanaan, cara mengukur keberhasilan, dan refleksinya.',
      ],
      bacaan: [
        p(
          'Pembelajaran terdiferensiasi memberi kerangka yang sistematis untuk merancang pengalaman belajar menuju pemahaman mendalam. Guru tidak hanya menyusun kegiatan, tetapi juga **secara strategis menentukan cara mengakomodasi keragaman murid** melalui penyesuaian konten, proses, produk, dan lingkungan belajar, sesuai kesiapan, minat, dan kebutuhan belajar setiap murid.',
        ),
        p(
          'Sebagai tindak lanjut, guru diharapkan mengembangkan gagasan dari pemahamannya dan mengaitkannya dengan kebutuhan sekolah masing-masing. Langkah konkretnya adalah menyusun rencana pembelajaran yang **secara eksplisit** menunjukkan penyesuaian untuk keragaman murid, sehingga guru menjadi perancang pembelajaran yang reflektif dan adaptif.',
        ),
        daftar(
          [
            'Tuliskan ide atau pemahaman penting yang Anda peroleh dari topik pembelajaran terdiferensiasi.',
            'Pilih satu topik yang ingin dikembangkan dengan pendekatan terdiferensiasi.',
            'Susun rencana pembelajaran yang berorientasi pada diferensiasi.',
            'Gunakan format rencana pembelajaran yang biasa Anda pakai.',
          ],
          'Langkah aksi nyata',
          true,
        ),
        tabel(
          ['Bagian', 'Pertanyaan pemandu'],
          [
            ['Pemetaan murid', 'Apa kesiapan, minat, dan profil belajar murid untuk topik ini? Dari mana datanya?'],
            ['Konten', 'Materi/sumber apa yang disesuaikan, dan untuk kelompok mana?'],
            ['Proses', 'Strategi apa: kelompok fleksibel, kegiatan berjenjang, stasiun, pilihan aktivitas, atau dukungan bertingkat?'],
            ['Produk', 'Pilihan apa yang ditawarkan untuk menunjukkan pemahaman, dengan tujuan yang sama?'],
            ['Lingkungan', 'Penyesuaian ruang, waktu, atau suasana apa yang dibutuhkan?'],
          ],
          'Kerangka ringkas rencana terdiferensiasi',
        ),
        p(
          'Agar terpadu dengan Topik 1, tetapkan dulu tujuan dan bukti pemahaman (UbD), lalu rancang diferensiasinya. Setelah dilaksanakan, gunakan hasil belajar murid untuk menyesuaikan rencana berikutnya.',
        ),
        kotak(
          'contoh',
          'Topik "Menghitung laba rugi sederhana" (Bisnis Digital). Pemetaan dari kuis awal: tiga kelompok kesiapan. Konten: video singkat dan lembar contoh bertahap. Proses: kelompok fleksibel; kelompok yang belum siap didampingi guru, kelompok mahir mengerjakan kasus usaha nyata di sekitar sekolah. Produk: tabel laporan, infografis, atau presentasi singkat, dinilai dengan rubrik yang sama. Lingkungan: sudut tenang bagi murid yang mudah terganggu.',
          'Ilustrasi konteks SMK',
        ),
      ],
      poin: [
        'Aksi nyata = rencana pembelajaran satu topik yang eksplisit mengakomodasi keragaman murid.',
        'Rencana memuat penyesuaian konten, proses, produk, dan lingkungan belajar.',
        'Format rencana yang biasa dipakai boleh digunakan.',
        'Padukan dengan UbD: tujuan dan bukti dulu, diferensiasi kemudian.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana aksi nyata Anda. Isi setiap kotak dengan konkret agar dapat langsung dijalankan di kelas.',
        isian: [
          'Ide atau pemahaman penting apa yang Anda peroleh dari topik pembelajaran terdiferensiasi?',
          'Apa topik yang Anda pilih, kelasnya, dan kapan dilaksanakan? Bagaimana Anda memetakan kebutuhan murid?',
          'Tuliskan rancangan diferensiasi konten, proses, produk, dan lingkungan belajar, serta cara Anda mengukur keberhasilannya.',
          'Setelah dilaksanakan: bagaimana respons murid, apa yang berhasil, dan apa yang akan Anda perbaiki?',
        ],
      },
      cek: [
        Q(
          'Ciri utama rencana pembelajaran dalam aksi nyata Topik 2 adalah ...',
          [
            'Secara eksplisit menunjukkan penyesuaian untuk mengakomodasi keragaman murid',
            'Memberikan tugas yang sama persis untuk semua murid',
            'Menghapus asesmen agar murid tidak tertekan',
            'Hanya berisi daftar materi per pertemuan',
          ],
          'Rencana harus eksplisit mencerminkan penyesuaian untuk keragaman murid.',
        ),
        Q(
          'Agar rencana terdiferensiasi terpadu dengan UbD, urutan yang tepat adalah ...',
          [
            'Menetapkan tujuan dan bukti pemahaman, lalu merancang diferensiasi',
            'Merancang diferensiasi, lalu memikirkan tujuan bila sempat',
            'Membagi kelompok murid, lalu memilih buku teks',
            'Menentukan produk murid tanpa tujuan pembelajaran',
          ],
          'UbD menentukan target pemahaman; diferensiasi memastikan semua murid mencapainya.',
        ),
      ],
      sumber: `${SUMBER} subbab 2.7`,
    },
  ],

  tes: [
    Q(
      'Kerangka teoretis pembelajaran terdiferensiasi yang dirujuk buku ajar dikembangkan oleh ...',
      ['Carol Ann Tomlinson', 'Grant Wiggins', 'John Dewey', 'Lev Vygotsky'],
      'Kerangka diferensiasi konten, proses, produk, dan lingkungan berasal dari Tomlinson.',
    ),
    Q(
      'Seorang guru mengizinkan murid memilih contoh kasus yang berkaitan dengan hobi mereka saat mempelajari konsep yang sama. Ini diferensiasi ...',
      ['Konten berdasarkan minat', 'Konten berdasarkan kesiapan', 'Produk berdasarkan profil belajar', 'Lingkungan belajar'],
      'Mengaitkan materi dengan hobi murid adalah diferensiasi konten berdasarkan minat.',
    ),
    Q(
      'Murid yang sudah mandiri hanya diberi pertanyaan pemandu, sedangkan murid yang belum mandiri dibantu langsung oleh guru. Strategi ini adalah ...',
      ['Diferensiasi proses melalui jumlah dukungan', 'Diferensiasi produk', 'Diferensiasi konten berdasarkan minat', 'Penilaian sumatif'],
      'Jumlah dukungan yang berbeda termasuk diferensiasi proses.',
    ),
    Q(
      'Manakah yang BUKAN prinsip diferensiasi produk?',
      [
        'Setiap murid memiliki tujuan pembelajaran yang berbeda',
        'Murid diberi pilihan format untuk menunjukkan pemahaman',
        'Produk boleh berupa karya kreatif atau proyek kolaboratif',
        'Penilaian tetap mengacu pada tujuan pembelajaran yang sama',
      ],
      'Diferensiasi produk tetap mengacu pada tujuan yang sama.',
    ),
    Q(
      'Guru menyediakan area kelas yang minim gangguan visual bagi murid yang mudah terdistraksi. Ini penyesuaian ...',
      ['Lingkungan belajar', 'Konten', 'Produk', 'Kurikulum'],
      'Lingkungan belajar mencakup ruang, tata letak, waktu, dan suasana.',
    ),
    Q(
      'Mengapa perbedaan individu murid disebut sebagai aset?',
      [
        'Kekuatan unik murid dapat memperkaya pengalaman belajar seluruh kelas',
        'Karena murid berprestasi bisa menggantikan peran guru',
        'Karena perbedaan membuat penilaian lebih mudah',
        'Karena perbedaan murid tidak memengaruhi pembelajaran',
      ],
      'Memandang perbedaan sebagai aset membuka inovasi dan keterlibatan aktif.',
    ),
    Q(
      'Pemetaan kebutuhan murid sejalan dengan gagasan Vygotsky tentang ...',
      [
        'Zona perkembangan proksimal dan scaffolding',
        'Enam aspek pemahaman',
        'Perencanaan mundur',
        'Pembelajaran berbasis pengalaman',
      ],
      'Buku ajar mengaitkan pemetaan kebutuhan dengan zona perkembangan proksimal dan scaffolding.',
    ),
    Q(
      'Dalam perpaduan UbD dan diferensiasi, peran UbD adalah ...',
      [
        'Menetapkan target pemahaman mendalam dan bukti pemahamannya',
        'Mengelompokkan murid berdasarkan minat',
        'Menyediakan stasiun belajar di kelas',
        'Menggantikan asesmen formatif',
      ],
      'UbD menjadi peta jalan: target pemahaman, ide besar, dan cara menilai.',
    ),
    Q(
      'Bagaimana pembelajaran terdiferensiasi memanfaatkan asesmen dalam kerangka UbD?',
      [
        'Hasil asesmen dipakai terus-menerus untuk menyesuaikan pengajaran sesuai kebutuhan murid',
        'Asesmen hanya dilakukan sekali di akhir semester',
        'Asesmen diganti seluruhnya dengan observasi bebas',
        'Asesmen dipakai untuk memberi peringkat murid',
      ],
      'Diferensiasi memastikan asesmen dipakai untuk merespons kebutuhan murid secara langsung.',
    ),
    Q(
      'Guru menyediakan tiga kegiatan berbeda tingkat kesulitannya untuk mencapai satu tujuan yang sama. Apa tujuan utama strategi ini?',
      [
        'Agar setiap murid dapat mencapai tujuan yang sama sesuai kesiapannya',
        'Agar murid yang lemah mendapat tujuan yang lebih rendah',
        'Agar guru dapat mengurangi waktu mengajar',
        'Agar murid bersaing menyelesaikan kegiatan tersulit',
      ],
      'Kegiatan berjenjang mengatur kompleksitas dan dukungan, bukan menurunkan tujuan.',
    ),
  ],
};
