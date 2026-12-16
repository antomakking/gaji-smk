import { Q, daftar, kotak, p, tabel, type Topik } from './types';

const SUMBER = 'Naskah Akademik Pembelajaran Mendalam (Kemendikdasmen 2025)';

export const TOPIK: Topik = {
  id: 'm2t3',
  judul: 'Strategi Implementasi Pembelajaran Mendalam',
  ringkas:
    'Memahami bagaimana PM diterapkan: keterkaitannya dengan kurikulum, proses, dan asesmen; ekosistem pendidikan; peran guru, kepala sekolah, pengawas, dan orang tua; tahapan implementasi; penerapan di SMK; serta rekomendasi kebijakan.',
  tujuan: [
    'Menjelaskan keterkaitan PM dengan kurikulum, proses pembelajaran, dan asesmen.',
    'Menguraikan peran guru dan elemen ekosistem pendidikan dalam implementasi PM.',
    'Menjelaskan fokus dan strategi implementasi PM di SMK.',
    'Menyusun rencana implementasi PM bertahap di kelas atau sekolah.',
  ],
  sesi: [
    // ───────────────────────── Sesi 1 ─────────────────────────
    {
      id: 'm2t3s1',
      alur: 'mulai',
      judul: 'Dari Konsep ke Praktik: Kendala yang Dihadapi Guru',
      menit: 15,
      tujuan: [
        'Mengenali aspek-aspek yang terdampak oleh implementasi PM.',
        'Merefleksikan kendala implementasi kurikulum yang Anda alami sendiri.',
      ],
      pemantik: ['Apa yang paling sering menghambat Anda untuk mengajar sebaik yang Anda inginkan?'],
      bacaan: [
        p(
          'Dua topik sebelumnya menjawab "mengapa" dan "apa" Pembelajaran Mendalam. Topik ini menjawab "bagaimana". Naskah menyebut bahwa implementasi PM berimplikasi pada banyak aspek: **kurikulum, proses pembelajaran, asesmen, ekosistem, peran guru, kepala sekolah dan pengawas, serta manajemen dan pengawasan**. Pada tahap awal, Kemendikdasmen menerapkan PM pada jenjang pendidikan dasar dan menengah.',
        ),
        p(
          'Mengapa strategi implementasi perlu dibahas khusus? Karena pendekatan terdahulu seperti CBSA dan PAKEM sudah baik secara gagasan, tetapi tersendat di pelaksanaan. Naskah juga jujur memetakan kendala yang dialami guru dalam implementasi kurikulum saat ini.',
        ),
        daftar(
          [
            'Kesulitan memahami **Capaian Pembelajaran (CP), Alur Tujuan Pembelajaran (ATP), dan Tujuan Pembelajaran (TP)**.',
            'Kesulitan **memilih materi esensial**.',
            '**Beban mengajar dan administrasi** yang terlalu berat.',
          ],
          'Kendala guru menurut kajian yang dikutip naskah',
        ),
        p(
          'Jawaban naskah atas kendala ini adalah tiga hal: **peningkatan kapasitas profesional guru**, **pengurangan beban kerja administratif**, dan **penataan ulang materi esensial** dalam Capaian Pembelajaran. Dengan begitu, guru memiliki waktu dan ruang untuk merancang aktivitas yang berorientasi pada profil lulusan.',
        ),
        kotak(
          'penting',
          'Naskah menempatkan **guru sebagai pelaku utama** penerapan PM di satuan pendidikan. Karena itu, banyak rekomendasi kebijakan justru diarahkan untuk mendukung guru: pengurangan beban mengajar, pelatihan dan pendampingan, guru mentor, serta komunitas belajar.',
          'Guru sebagai pelaku utama',
        ),
        p(
          'Dalam topik ini Anda akan mempelajari: keterkaitan PM dengan kurikulum; proses pembelajaran dan asesmen; penerapan PM di SMK; ekosistem pendidikan dan peran guru; peran kepala sekolah, pengawas, dan orang tua beserta regulasi; lalu tahapan implementasi dan rekomendasi sebagai dasar rencana aksi.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): seorang guru produktif RPL merasa waktunya habis untuk menyiapkan berkas administrasi, sehingga praktik di lab sering hanya mengulang tutorial dari internet. Kendala seperti ini persis yang ingin dijawab oleh strategi implementasi PM.',
        ),
      ],
      poin: [
        'Implementasi PM berdampak pada kurikulum, proses, asesmen, ekosistem, serta peran guru, kepala sekolah, dan pengawas.',
        'Kendala guru: memahami CP/ATP/TP, memilih materi esensial, beban mengajar dan administrasi.',
        'Solusi naskah: peningkatan kapasitas guru, pengurangan beban administratif, penataan ulang materi esensial.',
        'Guru adalah pelaku utama penerapan PM.',
      ],
      tugas: {
        petunjuk: 'Refleksikan kondisi Anda sendiri sebagai guru sebelum mempelajari strategi implementasi.',
        isian: [
          'Dari tiga kendala yang disebut naskah, mana yang paling Anda rasakan? Ceritakan contohnya.',
          'Berapa perkiraan waktu Anda per minggu untuk urusan administrasi dibanding merancang pembelajaran? Apa dampaknya pada kelas Anda?',
          'Dukungan apa yang paling Anda butuhkan agar dapat menerapkan PM?',
        ],
      },
      cek: [
        Q(
          'Salah satu kendala guru yang disebut naskah dalam implementasi kurikulum adalah …',
          [
            'Kesulitan memahami CP, ATP, dan TP serta memilih materi esensial',
            'Terlalu sedikit materi yang harus diajarkan',
            'Murid terlalu aktif bertanya',
            'Tidak adanya mata pelajaran produktif di SMK',
          ],
          'Kajian yang dikutip naskah menyebut kesulitan memahami CP, ATP, TP, dan memilih materi esensial.',
        ),
        Q(
          'Menurut naskah, siapa pelaku utama penerapan PM di satuan pendidikan?',
          ['Guru', 'Dinas pendidikan', 'Media massa', 'Dunia industri'],
          'Ringkasan eksekutif menyebut guru sebagai pelaku utama penerapan PM.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV (pengantar) dan bagian D.1 (Optimalisasi Peran Guru); Ringkasan Eksekutif`,
    },

    // ───────────────────────── Sesi 2 ─────────────────────────
    {
      id: 'm2t3s2',
      alur: 'konsep',
      judul: 'Keterkaitan PM dengan Kurikulum',
      menit: 20,
      tujuan: [
        'Menyebutkan penyesuaian kurikulum yang diperlukan untuk menerapkan PM.',
        'Menjelaskan enam karakteristik kurikulum dalam implementasi PM.',
      ],
      bacaan: [
        p(
          'PM bukan kurikulum, tetapi penerapannya memerlukan **penyesuaian kurikulum** yang ada. Tujuannya sederhana: agar guru punya waktu cukup untuk mengembangkan aktivitas belajar yang berorientasi pada profil lulusan.',
        ),
        daftar(
          [
            'Penajaman materi esensial mata pelajaran.',
            'Peningkatan keterlibatan belajar murid.',
            'Pengurangan beban administrasi bagi guru.',
            'Pemanfaatan teknologi, informasi, komunikasi, dan digital.',
          ],
          'Empat penyesuaian kurikulum untuk PM',
          true,
        ),
        p(
          'Penajaman materi berarti lebih berorientasi pada **kedalaman** pengetahuan dan kompetensi. Karena itu, struktur dan alokasi waktu mata pelajaran SD, SMP, SMA, SMK, dan sederajat perlu dievaluasi, termasuk kegiatan kokurikuler dan ekstrakurikuler untuk penguatan soft skills (misalnya P5 dan kepramukaan), beban administrasi guru, serta pemanfaatan teknologi yang sudah berjalan.',
        ),
        tabel(
          ['Karakteristik', 'Maknanya'],
          [
            ['1. Dinamis, fleksibel, dan responsif', 'Dapat diperbarui sesuai kebutuhan masyarakat dan kemajuan teknologi; sekolah dapat menyesuaikan dengan konteksnya'],
            ['2. Berpusat pada murid', 'Responsif terhadap minat, motivasi, renjana (passion), dan bakat; memberi ruang personalisasi dan menjadikan murid agen pembelajarannya'],
            ['3. Pembelajaran terpadu', 'Kesempatan belajar multidisiplin dan antardisiplin agar murid mampu menghubungkan pengetahuan antarbidang'],
            ['4. Relevan dan peduli dengan kehidupan masyarakat', 'Memuat isu dan tantangan kehidupan, seperti kehidupan sosial, kesehatan masyarakat, perubahan iklim, energi, dan inovasi teknologi'],
            ['5. Pengembangan keterampilan tingkat tinggi', 'Kreativitas, pemecahan masalah, kolaborasi, berpikir kritis melalui pembelajaran berbasis proyek, penyelidikan, dan pengalaman'],
            ['6. Pemanfaatan teknologi digital', 'Mengoptimalkan interaksi dan umpan balik; untuk wilayah tanpa internet dapat memakai cara semi daring, internet luring (perpustakaan digital), WAN, atau LAN'],
          ],
          'Enam karakteristik kurikulum dalam implementasi PM',
        ),
        kotak(
          'penting',
          'Poin ke-6 relevan bagi sekolah dengan koneksi terbatas: naskah menyebut teknologi tetap bisa dimanfaatkan secara **semi daring** atau melalui **perpustakaan digital luring** dan jaringan lokal (LAN/WAN).',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): jurusan RPL dan Bisnis Digital dapat menyusun satu proyek terpadu, misalnya membangun aplikasi kasir sederhana (RPL) yang dipakai dalam unit usaha sekolah (Bisnis Digital). Ini mencerminkan karakteristik pembelajaran terpadu, relevan dengan kehidupan, dan berpusat pada murid.',
          'Kurikulum terpadu di SMK',
        ),
      ],
      poin: [
        'Empat penyesuaian kurikulum: penajaman materi esensial, keterlibatan murid, pengurangan beban administrasi, pemanfaatan teknologi.',
        'Penajaman materi berorientasi pada kedalaman, bukan banyaknya materi.',
        'Enam karakteristik kurikulum PM: dinamis-fleksibel-responsif, berpusat pada murid, terpadu, relevan, keterampilan tingkat tinggi, teknologi digital.',
        'Wilayah tanpa internet tetap dapat memanfaatkan teknologi melalui cara luring atau jaringan lokal.',
      ],
      cek: [
        Q(
          'Penyesuaian kurikulum untuk PM berikut disebut dalam naskah, KECUALI …',
          [
            'Penambahan jumlah materi di setiap mata pelajaran',
            'Penajaman materi esensial mata pelajaran',
            'Pengurangan beban administrasi bagi guru',
            'Peningkatan keterlibatan belajar murid',
          ],
          'PM justru menekankan penajaman dan kedalaman, bukan penambahan materi.',
        ),
        Q(
          'Kurikulum yang responsif terhadap minat, renjana, dan bakat murid serta menjadikan murid agen pembelajarannya mencerminkan karakteristik …',
          ['Berpusat pada murid', 'Pembelajaran terpadu', 'Pemanfaatan teknologi digital', 'Dinamis dan fleksibel'],
          'Karakteristik berpusat pada murid memberi ruang personalisasi.',
        ),
        Q(
          'Menurut naskah, untuk wilayah yang belum terjangkau internet, teknologi digital dapat dimanfaatkan melalui …',
          [
            'Cara semi daring, internet luring (perpustakaan digital), WAN, atau LAN',
            'Menunda semua pembelajaran sampai ada internet',
            'Menghapus penggunaan teknologi sama sekali',
            'Mengganti teknologi dengan hafalan',
          ],
          'Naskah menyebut alternatif semi online, internet offline, WAN, dan LAN.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV bagian A (Keterkaitan PM dengan Kurikulum)`,
    },

    // ───────────────────────── Sesi 3 ─────────────────────────
    {
      id: 'm2t3s3',
      alur: 'kolaborasi',
      judul: 'PM dalam Proses Pembelajaran dan Asesmen',
      menit: 25,
      tujuan: [
        'Menjelaskan karakteristik proses pembelajaran dalam PM.',
        'Menjelaskan prinsip dan fungsi asesmen dalam PM.',
        'Menganalisis praktik asesmen di sekolah bersama rekan.',
      ],
      bacaan: [
        p(
          '**Proses pembelajaran.** PM mendorong partisipasi aktif murid. Guru berperan sebagai **aktivator dan motivator** yang membantu murid mengeksplorasi, berkreasi, dan mengaitkan antarkonsep. Karakteristik proses PM antara lain **pembelajaran aktif, kolaboratif, dan terdiferensiasi**, sehingga guru perlu memahami karakteristik murid dan menguasai beragam strategi. Paparan menambahkan bahwa langkah-langkah model pembelajaran yang sudah ada dapat **diadaptasi** ke pengalaman memahami, mengaplikasi, dan merefleksi, dan lingkungan sekitar (sekolah, alam, sosial) dapat dimanfaatkan agar pembelajaran bermakna.',
        ),
        tabel(
          ['Pengalaman belajar', 'Langkah inkuiri yang diadaptasi'],
          [
            ['Memahami', '1. Orientasi (stimulus rasa ingin tahu); 2. Merumuskan masalah dan hipotesis'],
            ['Mengaplikasi', '3. Mengumpulkan data; 4. Mengolah dan menganalisis data; 5. Menarik kesimpulan; 6. Mengomunikasikan temuan'],
            ['Merefleksi', '7. Refleksi proses belajar dengan umpan balik guru; 8. Aplikasi dan tindak lanjut pada konteks nyata'],
          ],
          'Contoh adaptasi model inkuiri (paparan)',
        ),
        p(
          '**Asesmen.** Asesmen dalam PM tidak hanya menilai **hasil**, tetapi juga **proses**, agar murid terus belajar, berkembang, dan merasakan kegembiraan belajar. Asesmen menjadi sarana refleksi bagi murid dan guru. Naskah menyebut prinsip asesmen PM antara lain **keadilan, keterbukaan, objektivitas, keberlanjutan, holistik, keanekaragaman, integritas, akuntabilitas, responsivitas, dan keterhubungan dengan tujuan pendidikan**.',
        ),
        tabel(
          ['Fungsi asesmen (paparan)', 'Tujuan', 'Contoh'],
          [
            ['Asesmen sebagai pembelajaran (assessment as learning)', 'Refleksi proses dan refleksi diri murid', 'Jurnal reflektif, penilaian diri, penilaian sejawat, daftar cek kemajuan'],
            ['Asesmen untuk pembelajaran (assessment for learning)', 'Umpan balik untuk perbaikan proses; refleksi guru mengajar', 'Peta konsep, umpan balik formatif, observasi, pertanyaan diagnostik'],
            ['Asesmen hasil pembelajaran (assessment of learning)', 'Mengukur capaian di akhir pembelajaran', 'Tes lisan, tes tertulis, laporan, penilaian proyek, portofolio'],
          ],
        ),
        p(
          'Naskah menegaskan PM membutuhkan **asesmen formatif** yang memberi umpan balik berkala. **Asesmen sumatif** di tingkat sekolah menggambarkan penguasaan murid; asesmen sumatif skala nasional berfungsi untuk sertifikasi, pemetaan mutu, dan pertimbangan seleksi ke jenjang lebih tinggi, **namun tidak menentukan kelulusan**. Murid juga didorong melakukan **asesmen diri** dan menetapkan tujuan pribadi, sehingga keterampilan metakognitifnya berkembang. Rekomendasi naskah menekankan **asesmen otentik dan holistik**.',
        ),
        kotak(
          'kasus',
          'Ilustrasi (bukan isi dokumen): di sebuah SMK, nilai praktik pemrograman hanya diambil dari satu ujian di akhir semester. Murid tidak pernah tahu letak kesalahannya sampai rapor dibagikan. Beberapa murid yang sebenarnya rajin bereksperimen mendapat nilai rendah karena gugup saat ujian.',
          'Kasus untuk dianalisis',
        ),
      ],
      poin: [
        'Proses PM: aktif, kolaboratif, terdiferensiasi; guru sebagai aktivator dan motivator.',
        'Model pembelajaran yang ada dapat diadaptasi ke memahami, mengaplikasi, merefleksi.',
        'Asesmen PM menilai proses dan hasil, serta menjadi sarana refleksi murid dan guru.',
        'Tiga fungsi asesmen: as learning, for learning, of learning; PM menekankan umpan balik dan asesmen autentik.',
        'Asesmen sumatif nasional tidak menentukan kelulusan.',
      ],
      tugas: {
        petunjuk:
          'Analisis kasus di atas bersama rekan guru serumpun (misalnya tim guru produktif), lalu tuliskan hasilnya.',
        isian: [
          'Prinsip asesmen PM mana yang belum terpenuhi dalam kasus tersebut? Jelaskan.',
          'Rancang satu asesmen sebagai pembelajaran dan satu asesmen untuk pembelajaran yang dapat ditambahkan selama semester.',
          'Bagaimana praktik asesmen di jurusan Anda saat ini? Apa satu perubahan yang disepakati bersama rekan?',
        ],
      },
      cek: [
        Q(
          'Menurut naskah, asesmen dalam PM difokuskan pada …',
          [
            'Hasil belajar dan juga proses yang mengarahkan murid terus belajar dan berkembang',
            'Hasil ujian akhir saja',
            'Kehadiran murid saja',
            'Kerapian catatan murid',
          ],
          'Asesmen PM tidak hanya asesmen hasil, tetapi juga asesmen proses.',
        ),
        Q(
          'Jurnal reflektif dan penilaian sejawat termasuk fungsi asesmen …',
          [
            'Sebagai pembelajaran (assessment as learning)',
            'Hasil pembelajaran (assessment of learning)',
            'Seleksi nasional',
            'Sertifikasi kelulusan',
          ],
          'Assessment as learning menekankan refleksi diri dan penilaian sejawat.',
        ),
        Q(
          'Fungsi asesmen sumatif skala nasional menurut naskah adalah …',
          [
            'Sertifikasi murid, pemetaan mutu, dan pertimbangan seleksi, tetapi tidak menentukan kelulusan',
            'Satu-satunya penentu kelulusan murid',
            'Menggantikan seluruh asesmen formatif di sekolah',
            'Menentukan besaran tunjangan guru',
          ],
          'Naskah menegaskan asesmen nasional tidak menentukan kelulusan dari satuan pendidikan.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV bagian A (proses pembelajaran dan asesmen) dan Bab V butir 17; Paparan Pembelajaran Mendalam (Hal. 40–45 dan 58)`,
    },

    // ───────────────────────── Sesi 4 ─────────────────────────
    {
      id: 'm2t3s4',
      alur: 'demonstrasi',
      judul: 'Implementasi PM di SMK',
      menit: 25,
      tujuan: [
        'Menjelaskan fokus implementasi PM di SMK, termasuk teaching factory.',
        'Menerapkan empat strategi penguatan kompetensi keahlian pada konteks jurusan sendiri.',
      ],
      bacaan: [
        p(
          'Naskah menguraikan fokus PM untuk setiap jenjang. Sebagai perbandingan singkat:',
        ),
        tabel(
          ['Jenjang', 'Fokus PM'],
          [
            ['PAUD/RA', 'Kemampuan fondasi; bermain sambil belajar, eksploratif, menyenangkan'],
            ['SD/MI', 'Pengetahuan, keterampilan, sikap; belajar bagaimana belajar'],
            ['SMP/MTs', 'Pemahaman konseptual, berpikir kritis, komunikasi; minat akademik dan kemandirian'],
            ['SMA/MA', 'Proyek lintas mata pelajaran dan penelitian berbasis masalah; perencanaan karier'],
            ['SMK/MAK', 'Kompetensi adaptif dan keterampilan vokasional yang terhubung langsung dengan DUDIKA'],
            ['SLB dan kesetaraan', 'Pendekatan individual dan adaptif; kecakapan hidup, wirausaha, keterampilan sosial'],
          ],
          'Fokus PM per jenjang',
        ),
        p(
          'Di **SMK/MAK**, PM diterapkan pada pengembangan **kompetensi adaptif dan keterampilan vokasional** yang berhubungan langsung dengan dunia usaha, dunia industri, dan dunia kerja (**DUDIKA**). Pembelajaran berbasis proyek yang aktual dan kontekstual, atau penugasan lapangan yang mencerminkan tantangan dunia kerja, dipakai untuk memberi pengalaman belajar nyata.',
        ),
        kotak(
          'penting',
          '**TEFA (teaching factory)** disebut naskah sebagai program pembelajaran penting yang **harus terjadi di setiap SMK**. TEFA mengintegrasikan pembelajaran teori di kelas dengan praktik langsung di lingkungan kerja yang menyerupai industri sesungguhnya, agar lulusan kompeten, siap kerja, dan terampil sesuai kebutuhan dunia kerja.',
          'Teaching factory',
        ),
        tabel(
          ['Strategi', 'Maknanya'],
          [
            ['a. Pemetaan kompetensi', 'Analisis kemampuan murid berdasarkan aspek kompetensi vokasi dan hasil kerja proyek'],
            ['b. Rekomendasi pengembangan diri', 'Saran pembelajaran sesuai minat industri'],
            ['c. Kemitraan dengan DUDIKA', 'Kerja sama melaksanakan program TEFA untuk menyiapkan murid memasuki dunia kerja'],
            ['d. Evaluasi produktivitas', 'Analisis kinerja murid dalam menghasilkan produk barang dan jasa'],
          ],
          'Empat strategi penguatan kompetensi keahlian di SMK',
        ),
        p(
          'Paparan resmi PM menambahkan bahwa PM di SMK berorientasi pada keterampilan praktis, penerapan industri, serta **kesiapan kerja atau wirausaha**, sehingga murid tidak hanya memahami teori, tetapi juga menguasai keterampilan teknis dan berpikir kritis dalam konteks dunia kerja.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen). **RPL:** kelas XI menjalankan unit TEFA layanan pembuatan situs sederhana untuk UMKM; guru memetakan kompetensi tiap murid dari hasil proyek (pemetaan kompetensi), mitra perusahaan perangkat lunak meninjau kode (kemitraan), dan tim dinilai dari jumlah dan mutu layanan yang selesai (evaluasi produktivitas). **Bisnis Digital:** murid mengelola toko daring sekolah; data penjualan dipakai untuk menilai kinerja dan memberi saran pengembangan diri sesuai minat, misalnya pemasaran konten atau analisis data.',
          'Contoh penerapan di jurusan RPL dan Bisnis Digital',
        ),
      ],
      poin: [
        'Fokus PM di SMK: kompetensi adaptif dan keterampilan vokasional yang terhubung dengan DUDIKA.',
        'Pembelajaran berbasis proyek dan penugasan lapangan memberi pengalaman nyata dunia kerja.',
        'TEFA harus terjadi di setiap SMK untuk mendekatkan pembelajaran dengan kebutuhan industri.',
        'Empat strategi: pemetaan kompetensi, rekomendasi pengembangan diri, kemitraan dengan DUDIKA, evaluasi produktivitas.',
        'PM di SMK juga menyiapkan murid untuk bekerja atau berwirausaha.',
      ],
      tugas: {
        petunjuk: 'Terapkan empat strategi SMK pada mata pelajaran atau jurusan yang Anda ampu.',
        isian: [
          'Proyek atau penugasan lapangan apa yang dapat mencerminkan tantangan dunia kerja nyata di bidang Anda?',
          'Bagaimana Anda akan memetakan kompetensi murid dari hasil proyek tersebut?',
          'Mitra DUDIKA mana yang realistis diajak bekerja sama, dan peran apa yang bisa mereka ambil (misalnya memberi umpan balik atau studi kasus)?',
        ],
      },
      cek: [
        Q(
          'Menurut naskah, fokus implementasi PM di SMK/MAK adalah …',
          [
            'Kompetensi adaptif dan keterampilan vokasional yang terhubung langsung dengan DUDIKA',
            'Persiapan ujian masuk perguruan tinggi semata',
            'Pengembangan sensoris dan motorik melalui bermain',
            'Hafalan teori tanpa praktik',
          ],
          'Naskah menyebut kompetensi adaptif dan keterampilan vokasional terkait DUDIKA.',
        ),
        Q(
          'Pernyataan yang tepat tentang TEFA menurut naskah adalah …',
          [
            'Program penting yang harus terjadi di setiap SMK, memadukan teori dengan praktik di lingkungan menyerupai industri',
            'Program pilihan yang hanya untuk SMK negeri',
            'Program pengganti seluruh pembelajaran teori',
            'Program khusus untuk murid berprestasi saja',
          ],
          'Naskah menyebut TEFA harus terjadi di setiap SMK/MAK atau yang sederajat.',
        ),
        Q(
          'Menganalisis kinerja murid dalam menghasilkan produk barang dan jasa adalah strategi …',
          ['Evaluasi produktivitas', 'Pemetaan kompetensi', 'Rekomendasi pengembangan diri', 'Kemitraan dengan DUDIKA'],
          'Evaluasi produktivitas menganalisis kinerja menghasilkan produk barang dan jasa.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV bagian F (Implementasi PM pada Jenjang Pendidikan), terutama butir 5 (SMK/MAK); Paparan Pembelajaran Mendalam (Hal. 56)`,
    },

    // ───────────────────────── Sesi 5 ─────────────────────────
    {
      id: 'm2t3s5',
      alur: 'elaborasi',
      judul: 'Ekosistem Pendidikan dan Peran Guru',
      menit: 25,
      tujuan: [
        'Menjelaskan posisi guru sebagai pusat ekosistem pendidikan.',
        'Menguraikan peran guru sebagai aktivator, pembangun budaya, dan kolaborator.',
        'Menyebutkan elemen ekosistem yang mendukung implementasi PM.',
      ],
      bacaan: [
        p(
          'Implementasi PM perlu didukung **ekosistem**, yaitu berbagai elemen yang saling berinteraksi. Di dalam ekosistem itu, **guru adalah pusatnya**. Naskah mengutip Evers dan Kneyber (2015) tentang **piramida terbalik**: selama ini kebijakan disusun dari atas dan guru hanya menerima arahan secara pasif, yang membatasi kreativitas dan inovasi. Dalam transformasi pendidikan, proses ini perlu dibalik: guru menjadi **sumber inovasi dan sumber informasi** bagi kebijakan, dengan menguatkan **kepemimpinan guru (teacher leadership)**.',
        ),
        tabel(
          ['Peran', 'Apa yang dilakukan guru'],
          [
            ['Aktivator', 'Mendorong murid mengonstruksi pengetahuan secara aktif dengan berbagai sumber belajar; menstimulasi murid mencapai tujuan dan kriteria sukses serta memberi umpan balik untuk mencapai level lebih tinggi'],
            ['Pembangun budaya (pengembang budaya belajar)', 'Menciptakan lingkungan belajar yang mendukung; memberi ruang murid menyusun strategi belajarnya sendiri; memberi kepercayaan dan peluang mengambil risiko untuk berkreasi'],
            ['Kolaborator', 'Aktif merespons proses belajar murid dengan umpan balik yang memunculkan metakognisi dan regulasi diri; bekerja sama dengan guru lain, orang tua, masyarakat, komunitas, profesi, dan DUDIKA'],
          ],
          'Tiga peran utama guru dalam PM',
        ),
        p(
          'Naskah juga menyebut guru sebagai pendidik yang membimbing pemahaman konsep secara mendalam, motivator yang menginspirasi, dan penggerak praktik pedagogis inovatif. Semua peran ini membutuhkan dukungan seluruh elemen ekosistem.',
        ),
        daftar(
          [
            '**Satuan pendidikan**, dipimpin kepala sekolah: menerapkan PM sesuai kurikulum, membangun lingkungan kontekstual, memanfaatkan media digital, dan bermitra dengan keluarga, komunitas, mitra profesional, serta dunia usaha dan industri.',
            '**Masyarakat**: mitra yang menghadirkan konteks nyata, misalnya kerja sukarela, pelestarian lingkungan, dan proyek sosial.',
            '**DUDIKA dan mitra profesi** (MGMP, KKG, MKKS, asosiasi guru, perguruan tinggi): memberi pengalaman nyata, umpan balik praktis, magang, studi kasus industri, dan membantu kurikulum lebih relevan.',
            '**Keluarga**: pendampingan belajar di rumah dan penguatan keterampilan sosial-emosional seperti ketekunan dan pengelolaan stres.',
            '**Media**: sarana informasi dan literasi; media sosial bermanfaat tetapi juga membawa tantangan seperti distraksi, informasi tidak valid, perundungan siber, serta privasi dan keamanan.',
            '**Dinas pendidikan** (termasuk pengawas): dukungan teknis, pembinaan, pemantauan, dan menjembatani pusat-daerah-sekolah.',
            '**Kemendikdasmen**: regulator yang menetapkan standar nasional, mengembangkan kurikulum, dan menyusun buku teks.',
          ],
          'Elemen ekosistem pendidikan',
        ),
        p(
          '**Teknologi digital** juga menjadi bagian ekosistem. Naskah mencatat penerimaan teknologi oleh guru dipengaruhi kenyamanan, kebermanfaatan, kemudahan akses, dan kesadaran akan pentingnya teknologi. Penggunaannya yang efektif bukan hanya urusan individu guru: wawasan teknologi tumbuh melalui **komunitas belajar**, dan pendampingan kepala sekolah serta dinas pendidikan sangat menentukan.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): guru RPL yang mahir menggunakan repositori kode berbagi praktik baiknya kepada guru mata pelajaran lain dalam forum komunitas belajar sekolah. Inilah wujud kepemimpinan guru sekaligus penguatan ekosistem teknologi di sekolah.',
        ),
      ],
      poin: [
        'Guru adalah pusat ekosistem; sistem perlu membalik piramida agar guru menjadi sumber inovasi.',
        'Tiga peran guru: aktivator, pembangun budaya, dan kolaborator.',
        'Umpan balik guru mendorong metakognisi dan regulasi diri murid.',
        'Elemen ekosistem: satuan pendidikan, masyarakat, DUDIKA dan mitra profesi, keluarga, media, dinas pendidikan, kementerian.',
        'Penggunaan teknologi efektif tumbuh lewat komunitas belajar dan pendampingan.',
      ],
      tugas: {
        petunjuk: 'Perdalam pemahaman Anda tentang peran guru dan ekosistem di sekolah Anda.',
        isian: [
          'Dari tiga peran (aktivator, pembangun budaya, kolaborator), mana yang sudah kuat dalam diri Anda dan mana yang perlu dikembangkan? Beri contoh.',
          'Elemen ekosistem mana yang paling belum dimanfaatkan sekolah Anda untuk mendukung pembelajaran? Bagaimana memulainya?',
          'Apa satu praktik baik Anda yang layak dibagikan dalam komunitas belajar sekolah atau MGMP?',
        ],
      },
      cek: [
        Q(
          'Gagasan "piramida terbalik" dalam naskah bermakna …',
          [
            'Guru ditempatkan sebagai sumber inovasi dan informasi bagi kebijakan, bukan sekadar penerima arahan',
            'Murid menjadi pembuat seluruh kebijakan sekolah',
            'Kepala sekolah tidak lagi berperan',
            'Kebijakan pusat dihapuskan sama sekali',
          ],
          'Transformasi membalik sistem top-down agar guru menjadi sumber inovasi melalui kepemimpinan guru.',
        ),
        Q(
          'Guru memberi umpan balik yang membantu murid menganalisis, mengevaluasi, dan memperbaiki cara belajarnya. Ini terutama peran guru sebagai …',
          ['Kolaborator', 'Regulator', 'Administrator', 'Penguji'],
          'Naskah menyebut peran kolaborator mencakup umpan balik yang memunculkan metakognisi dan regulasi diri.',
        ),
        Q(
          'Menurut naskah, peran DUDIKA dalam ekosistem PM antara lain …',
          [
            'Memberi pengalaman nyata, umpan balik praktis, dan peluang belajar berbasis praktik seperti magang',
            'Menetapkan Standar Nasional Pendidikan',
            'Menentukan kelulusan murid',
            'Menyusun buku teks pelajaran nasional',
          ],
          'Menetapkan standar dan menyusun buku teks adalah peran kementerian.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV bagian B (Ekosistem Pendidikan); Paparan Pembelajaran Mendalam (Hal. 32–34)`,
    },

    // ───────────────────────── Sesi 6 ─────────────────────────
    {
      id: 'm2t3s6',
      alur: 'koneksi',
      judul: 'Peran Kepala Sekolah, Pengawas, Orang Tua, dan Regulasi',
      menit: 20,
      tujuan: [
        'Menjelaskan persoalan dan arah penguatan peran kepala sekolah, pengawas, dan orang tua.',
        'Mengaitkan pola pelatihan guru dengan pengalaman belajar PM.',
        'Menjelaskan implikasi PM terhadap regulasi.',
      ],
      bacaan: [
        tabel(
          ['Pihak', 'Persoalan (naskah)', 'Arah penguatan (naskah)'],
          [
            ['Kepala sekolah', 'Rendahnya pemahaman kurikulum, kesulitan membina atau menggerakkan guru, belum punya visi yang mendukung pembelajaran', 'Peningkatan kapasitas kepemimpinan untuk membangun budaya belajar dan budaya mutu agar guru mudah menerapkan PM secara kreatif'],
            ['Pengawas', 'Jumlah dan kualitas kurang, rentang kendali terlalu luas, pemahaman pendampingan pembelajaran terbatas', 'Revitalisasi: rasio pengawas, seleksi, deskripsi tugas jelas, mutu pendampingan, dukungan teknologi dan transportasi'],
            ['Orang tua dan masyarakat', 'Kepedulian rendah, kemitraan sekolah-guru-orang tua lemah, peran komite kurang optimal', 'Penguatan kemitraan sekolah, orang tua, masyarakat, pemerintah daerah, dan pusat'],
          ],
          'Optimalisasi peran pemangku kepentingan',
        ),
        p(
          '**Pengembangan guru.** Kapasitas guru dalam jabatan ditingkatkan melalui **PPG Dalam Jabatan** dan pelatihan keprofesian berkelanjutan yang memakai pendekatan PM; guru prajabatan melalui **PPG Prajabatan**. Kurikulum PPG perlu diperkuat dengan bimbingan konseling, pendidikan nilai, dan pola pikir bertumbuh. Program **guru mentor** dikembangkan dengan kriteria pola pikir bertumbuh, komitmen berbagi, kemampuan kolaborasi dan komunikasi, serta tanggung jawab profesional.',
        ),
        kotak(
          'penting',
          'Ada koneksi menarik: naskah menyatakan pelatihan guru dilakukan dengan menerapkan tiga proses pengalaman belajar PM. Guru **memperoleh pelatihan**, lalu **menerapkannya** di kelasnya, kemudian **merefleksi** untuk memperbaiki praktik. Dengan begitu, guru mengalami hal yang sama seperti yang nanti dialami muridnya. Alur belajar di aplikasi ini (eksplorasi konsep, demonstrasi, aksi nyata, refleksi) dirancang dengan semangat yang sama.',
          'Guru belajar seperti murid belajar',
        ),
        p(
          'Untuk menjangkau banyak daerah dengan sumber daya terbatas, naskah menyarankan pelatihan inovatif: **daring terstruktur, webinar, platform interaktif, blended learning**, dilengkapi pendampingan, pelatihan berbasis komunitas, dan berbasis pengalaman.',
        ),
        p(
          '**Implikasi terhadap regulasi.** Karena PM adalah pendekatan, penyesuaian regulasi cukup pada tingkat **Peraturan Menteri, paling tinggi Peraturan Pemerintah**. Dua contoh: (1) **PP Nomor 74 Tahun 2008 tentang Guru** mewajibkan minimal 24 jam pelajaran per minggu; diperlukan peraturan atau panduan agar guru punya keleluasaan menerapkan PM, dan rekomendasi naskah menyebut kewajiban 24 jam tidak hanya tatap muka di kelas, tetapi juga kegiatan lain di luar kelas yang mendukung PM. (2) **Permendikbudristek Nomor 12 Tahun 2024** tentang kurikulum perlu dilengkapi pedoman yang lebih operasional.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): kepala SMK membentuk komunitas belajar guru setiap dua minggu, mengundang orang tua dalam pameran produk TEFA, dan meminta pengawas mendampingi observasi kelas. Tiga peran pemangku kepentingan bertemu dalam satu budaya mutu sekolah.',
        ),
      ],
      poin: [
        'Kepala sekolah perlu kapasitas kepemimpinan untuk membangun budaya belajar dan budaya mutu.',
        'Pengawas perlu direvitalisasi agar pendampingan guru efektif.',
        'Kemitraan sekolah, orang tua, dan masyarakat perlu diperkuat.',
        'Pelatihan guru memakai pola PM: memperoleh pengetahuan, menerapkan di kelas, merefleksi.',
        'Penyesuaian regulasi cukup pada Peraturan Menteri, paling tinggi Peraturan Pemerintah; contoh PP 74/2008 dan Permendikbudristek 12/2024.',
      ],
      tugas: {
        petunjuk: 'Hubungkan materi ini dengan pengalaman Anda dan materi modul lain.',
        isian: [
          'Bagaimana pola "menerima pelatihan → menerapkan di kelas → merefleksi" dapat Anda lakukan setelah menyelesaikan modul ini?',
          'Dukungan apa dari kepala sekolah, pengawas, atau orang tua yang paling Anda butuhkan untuk menerapkan PM?',
        ],
      },
      cek: [
        Q(
          'Menurut naskah, pelatihan guru dalam PM dilakukan dengan pola …',
          [
            'Memperoleh pelatihan, menerapkan di kelas sendiri, lalu merefleksi untuk perbaikan',
            'Mendengarkan seminar tanpa praktik',
            'Membaca modul lalu langsung ujian sertifikasi',
            'Mengamati guru lain tanpa mencoba sendiri',
          ],
          'Naskah menyebut guru mengalami tiga proses pengalaman belajar seperti muridnya.',
        ),
        Q(
          'Menurut naskah, penyesuaian regulasi untuk PM direkomendasikan pada tingkat …',
          [
            'Peraturan Menteri, dan paling tinggi Peraturan Pemerintah',
            'Amandemen Undang-Undang Dasar',
            'Penggantian Undang-Undang Sisdiknas',
            'Peraturan desa',
          ],
          'Karena PM pendekatan, bukan kurikulum, penyesuaian dilakukan pada Permen atau paling tinggi PP.',
        ),
        Q(
          'Salah satu persoalan kepala sekolah dalam implementasi kurikulum yang disebut naskah adalah …',
          [
            'Kesulitan membina atau menggerakkan guru',
            'Terlalu banyak pengawas di setiap sekolah',
            'Terlalu tingginya kepedulian orang tua',
            'Berlebihnya waktu luang guru',
          ],
          'Naskah menyebut rendahnya pemahaman kurikulum, kesulitan menggerakkan guru, dan belum punya visi pembelajaran.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV bagian C (Implikasi terhadap Regulasi) dan bagian D (Optimalisasi Peran Guru, Kepala Sekolah, Pengawas, dan Orang Tua); Bab V butir 5, 10, 13, 14`,
    },

    // ───────────────────────── Sesi 7 ─────────────────────────
    {
      id: 'm2t3s7',
      alur: 'aksi',
      judul: 'Aksi Nyata: Tahapan Implementasi dan Rekomendasi',
      menit: 25,
      tujuan: [
        'Menjelaskan enam tahapan implementasi PM.',
        'Mengenali rekomendasi kebijakan yang relevan bagi guru dan sekolah.',
        'Menyusun rencana implementasi PM bertahap di kelas atau jurusan.',
      ],
      bacaan: [
        p(
          'Naskah menggambarkan implementasi PM sebagai siklus: **persiapan → pelaksanaan/uji coba → evaluasi**. Jika hasil evaluasi **belum sesuai**, kembali ke uji coba dengan perbaikan; jika **sesuai**, lanjut ke **penggunaan PM** secara luas, lalu **refleksi**. Langkahnya terstruktur, berbasis evaluasi, dan berorientasi pada perbaikan berkelanjutan.',
        ),
        tabel(
          ['Tahap', 'Kegiatan', 'Luaran'],
          [
            ['1', 'Sosialisasi PM kepada semua pemangku kepentingan', '–'],
            ['2', 'Identifikasi kebutuhan sumber daya dan kesiapan setiap pelaku', 'Dataset awal dan pelatihan rancangan dasar PM'],
            ['3', 'Uji coba di lingkungan belajar nyata dalam jumlah terbatas', 'Rekomendasi awal'],
            ['4', 'Evaluasi hasil dan perbaikan sistem', 'Rancangan implementasi yang lebih akurat dan adaptif'],
            ['5', 'Penerapan PM secara luas', 'Bukti tingkat keberhasilan di sekolah'],
            ['6', 'Refleksi dan tindak lanjut', 'Perbaikan selanjutnya'],
          ],
          'Tahapan implementasi PM',
        ),
        daftar(
          [
            'PM ditetapkan sebagai fondasi utama peningkatan proses dan mutu pembelajaran.',
            'Pengurangan beban mengajar dan alokasi waktu untuk materi interdisipliner; penataan ulang materi esensial.',
            'Peningkatan kompetensi guru melalui pelatihan terintegrasi, pendampingan, atau pembimbingan.',
            'Program guru mentor dan pemberdayaan **komunitas belajar** intrasekolah, antarsekolah, MGMP, dan KKG, secara daring maupun luring.',
            'Penguatan ekosistem dan kemitraan dengan orang tua serta masyarakat agar nilai di sekolah selaras dengan keluarga.',
            'Pemanfaatan teknologi digital untuk perencanaan, sumber belajar, asesmen, umpan balik, dan kolaborasi.',
            'Asesmen formatif dan sumatif dengan penekanan pada **asesmen otentik dan holistik**.',
            'Pedoman implementasi PM secara bertahap, serta pemerintah pusat dan daerah memastikan programnya tidak mengganggu pelaksanaan PM di sekolah.',
          ],
          'Rekomendasi naskah yang paling dekat dengan guru dan sekolah (ringkasan Bab V)',
        ),
        p(
          'Tahapan nasional ini dapat Anda terapkan dalam skala kecil. Mulailah dengan **uji coba terbatas** di satu kelas, evaluasi bersama rekan, perbaiki, lalu perluas. Komunitas belajar di sekolah atau MGMP adalah tempat yang tepat untuk berbagi hasil dan saling memberi umpan balik.',
        ),
        kotak(
          'contoh',
          'Ilustrasi (bukan isi dokumen): Tim guru produktif Bisnis Digital sepakat mencoba PM pada satu elemen, misalnya pemasaran digital, di satu kelas XI selama empat minggu (uji coba terbatas). Mereka menyiapkan rancangan dan instrumen observasi (persiapan), saling mengamati kelas (pelaksanaan), membandingkan portofolio murid dan catatan observasi (evaluasi), memperbaiki rancangan, lalu memperluasnya ke kelas lain pada semester berikutnya (penggunaan), dan berbagi hasil di forum MGMP (refleksi).',
          'Siklus implementasi skala kelas',
        ),
      ],
      poin: [
        'Siklus implementasi: persiapan, uji coba, evaluasi (kembali bila belum sesuai), penggunaan PM, refleksi.',
        'Enam tahap: sosialisasi, identifikasi kebutuhan, uji coba terbatas, evaluasi dan perbaikan, penerapan luas, refleksi dan tindak lanjut.',
        'Rekomendasi bagi guru: pengurangan beban, pelatihan dan pendampingan, guru mentor, komunitas belajar.',
        'Asesmen ditekankan pada asesmen otentik dan holistik.',
        'Implementasi di kelas sebaiknya dimulai dari uji coba terbatas lalu diperluas.',
      ],
      tugas: {
        petunjuk:
          'Susun rencana implementasi PM bertahap di kelas atau jurusan Anda dengan mengikuti siklus naskah. Bila memungkinkan, susun bersama rekan serumpun.',
        isian: [
          'Apa: materi atau elemen apa yang akan diuji coba dengan PM, dan siapa rekan yang terlibat?',
          'Kapan dan di mana: tuliskan jadwal persiapan, uji coba terbatas (kelas dan durasi), evaluasi, serta rencana perluasan.',
          'Bagaimana mengukur keberhasilan: bukti apa yang akan dikumpulkan (misalnya portofolio, observasi, refleksi murid) dan kriteria "sesuai" atau "belum sesuai"?',
          'Refleksi (isi setelah uji coba): apa yang berhasil, apa yang diperbaiki, dan apa yang akan Anda bagikan di komunitas belajar?',
        ],
      },
      cek: [
        Q(
          'Dalam diagram tahapan implementasi PM, apa yang dilakukan bila hasil evaluasi belum sesuai?',
          [
            'Kembali ke pelaksanaan atau uji coba dengan perbaikan',
            'Langsung menerapkan PM secara luas',
            'Menghentikan PM selamanya',
            'Melewati tahap refleksi',
          ],
          'Diagram menunjukkan alur kembali ke uji coba bila belum sesuai.',
        ),
        Q(
          'Luaran tahap uji coba pada lingkungan belajar nyata dengan jumlah terbatas adalah …',
          ['Rekomendasi awal', 'Bukti tingkat keberhasilan di sekolah', 'Dataset awal', 'Sertifikat guru'],
          'Naskah menyebut luaran uji coba terbatas adalah rekomendasi awal.',
        ),
        Q(
          'Rekomendasi naskah tentang komunitas belajar guru adalah …',
          [
            'Mengembangkan dan memberdayakan komunitas belajar intrasekolah, antarsekolah, MGMP, dan KKG secara daring maupun luring',
            'Membubarkan MGMP dan menggantinya dengan pelatihan pusat',
            'Membatasi diskusi guru hanya pada rapat resmi tahunan',
            'Menjadikan komunitas belajar wajib hanya bagi guru baru',
          ],
          'Bab V butir 11 merekomendasikan pengembangan komunitas belajar dalam berbagai bentuk.',
        ),
      ],
      sumber: `${SUMBER}, Bab IV bagian E (Tahapan Implementasi, Gambar 4.2) dan Bab V (Rekomendasi)`,
    },
  ],

  // ───────────────────────── Tes akhir topik ─────────────────────────
  tes: [
    Q(
      'Tujuan utama penyesuaian kurikulum untuk PM menurut naskah adalah …',
      [
        'Agar guru memiliki waktu cukup mengembangkan aktivitas belajar yang berorientasi pada profil lulusan',
        'Agar jumlah mata pelajaran bertambah',
        'Agar ujian nasional kembali menentukan kelulusan',
        'Agar guru lebih banyak mengerjakan administrasi',
      ],
      'Naskah menyebut penyesuaian dilakukan agar guru punya waktu mengembangkan aktivitas berorientasi profil lulusan.',
    ),
    Q(
      'Sebuah SMK menggabungkan proyek mata pelajaran RPL dan Bisnis Digital dalam satu produk nyata. Karakteristik kurikulum PM yang paling tampak adalah …',
      ['Pembelajaran terpadu', 'Pengurangan interaksi', 'Penilaian tunggal di akhir', 'Penambahan hafalan'],
      'Pembelajaran terpadu memberi kesempatan belajar multidisiplin dan antardisiplin.',
    ),
    Q(
      'Seorang guru memberi umpan balik rutin selama proyek agar murid tahu kemajuan dan bagian yang perlu diperbaiki. Hal ini sesuai dengan penekanan PM pada …',
      ['Asesmen formatif', 'Asesmen sumatif nasional', 'Seleksi masuk perguruan tinggi', 'Penilaian kehadiran'],
      'PM membutuhkan asesmen formatif dengan umpan balik berkala.',
    ),
    Q(
      'Pernyataan yang tepat tentang TEFA dalam naskah adalah …',
      [
        'TEFA harus terjadi di setiap SMK dan memadukan teori dengan praktik di lingkungan menyerupai industri',
        'TEFA hanya untuk jurusan teknik mesin',
        'TEFA menggantikan peran guru dengan instruktur industri',
        'TEFA hanya dilaksanakan setelah murid lulus',
      ],
      'Naskah menyebut TEFA program penting yang harus terjadi di setiap SMK/MAK.',
    ),
    Q(
      'Guru menganalisis kemampuan tiap murid berdasarkan aspek kompetensi vokasi dan hasil proyek. Strategi SMK yang diterapkan adalah …',
      ['Pemetaan kompetensi', 'Evaluasi produktivitas', 'Kemitraan dengan DUDIKA', 'Rekomendasi pengembangan diri'],
      'Pemetaan kompetensi adalah analisis kemampuan berdasarkan kompetensi vokasi dan hasil kerja proyek.',
    ),
    Q(
      'Guru memberi murid kepercayaan dan ruang untuk mencoba strategi belajarnya sendiri, termasuk berani mengambil risiko saat berkreasi. Guru sedang menjalankan peran …',
      ['Pembangun budaya belajar', 'Regulator', 'Penguji tunggal', 'Administrator'],
      'Pembangun budaya menciptakan lingkungan yang memberi ruang strategi belajar mandiri dan pengambilan risiko.',
    ),
    Q(
      'Menurut naskah, penggunaan teknologi yang efektif di sekolah …',
      [
        'Dipengaruhi aktor dan praktik baik dalam ekosistem, seperti komunitas belajar serta pendampingan kepala sekolah dan dinas',
        'Sepenuhnya tanggung jawab individu guru',
        'Hanya ditentukan oleh harga perangkat',
        'Tidak berkaitan dengan kebijakan pendidikan digital',
      ],
      'Naskah menyebut penggunaan teknologi efektif bukan hanya urusan individu guru.',
    ),
    Q(
      'Media sosial dalam ekosistem pendidikan menurut naskah …',
      [
        'Bermanfaat untuk konten edukatif dan kolaborasi, tetapi membawa tantangan seperti distraksi dan informasi tidak valid',
        'Sepenuhnya harus dilarang di sekolah',
        'Tidak memiliki peran apa pun',
        'Selalu menjamin informasi yang valid',
      ],
      'Naskah menyebut manfaat sekaligus tantangan media sosial.',
    ),
    Q(
      'Rekomendasi naskah tentang kewajiban mengajar 24 jam adalah …',
      [
        'Tidak hanya mencakup tatap muka di kelas, tetapi juga kegiatan lain di luar kelas yang mendukung PM',
        'Dinaikkan menjadi 40 jam tatap muka',
        'Hanya dihitung dari jam di laboratorium',
        'Dihapus tanpa pengganti',
      ],
      'Bab V butir 5 menyebut kewajiban 24 jam mencakup kegiatan di luar kelas yang mendukung PM.',
    ),
    Q(
      'Urutan siklus tahapan implementasi PM yang paling tepat adalah …',
      [
        'Persiapan, uji coba, evaluasi, penggunaan PM, refleksi',
        'Penggunaan PM, persiapan, refleksi, evaluasi',
        'Evaluasi, sosialisasi, penghentian, refleksi',
        'Uji coba nasional langsung tanpa persiapan',
      ],
      'Diagram 4.2 menggambarkan persiapan → uji coba → evaluasi → penggunaan → refleksi.',
    ),
  ],
};
