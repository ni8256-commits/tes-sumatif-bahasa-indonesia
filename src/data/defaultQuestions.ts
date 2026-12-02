import { Question } from '../types';
import imgAyamJantan from '../assets/images/ayam_jantan_pagi_1796193403938.jpg';
import imgBebekKolam from '../assets/images/bebek_di_kolam_1796193404508.jpg';
import imgBolaLapangan from '../assets/images/bola_di_lapangan_1796193405612.jpg';
import imgBelSekolah from '../assets/images/bel_sekolah_pagi_1796193405690.jpg';
import imgHujanPayung from '../assets/images/hujan_payung_anak_1796193406753.jpg';
import imgBendaBunyi from '../assets/images/benda_penghasil_bunyi_1796193406252.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // ==========================================
  // PILIHAN GANDA (18 SOAL) - ID 1 s.d. 18
  // ==========================================
  {
    id: 1,
    type: 'pg',
    topic: 'Indra Pendengaran & Bunyi',
    difficulty: 'Mudah',
    text: 'Setiap hari kita mendengar berbagai macam bunyi di sekitar kita. Bagian tubuh yang kita gunakan untuk mendengar bunyi adalah...',
    options: [
      { id: 'A', text: 'Hidung' },
      { id: 'B', text: 'Telinga' },
      { id: 'C', text: 'Mata' },
      { id: 'D', text: 'Tangan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Telinga adalah indra pendengaran yang Tuhan berikan kepada kita untuk mendengarkan berbagai macam bunyi.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Mengenal Bunyi Binatang (Ayam)',
    difficulty: 'Mudah',
    imageUrl: imgAyamJantan,
    imageAlt: 'Ilustrasi ayam jantan berwarna cerah berkokok di atas pagar kayu saat matahari terbit',
    text: 'Perhatikan gambar di atas! Saat matahari terbit di pagi hari, hewan tersebut berkokok nyaring. Bunyi hewan pada gambar adalah...',
    options: [
      { id: 'A', text: 'Kukuruyuk!' },
      { id: 'B', text: 'Meong!' },
      { id: 'C', text: 'Mooo!' },
      { id: 'D', text: 'Mbek!' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada gambar tampak seekor ayam jantan yang sedang berkokok di pagi hari dengan bunyi "Kukuruyuk!".',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Membedakan Bunyi Keras dan Pelan',
    difficulty: 'Sedang',
    text: 'Ibu guru meminta siswa menyimak perbedaan bunyi keras dan bunyi pelan. Manakah di bawah ini yang termasuk contoh bunyi pelan?',
    options: [
      { id: 'A', text: 'Suara petir saat hujan deras' },
      { id: 'B', text: 'Suara bedug dipukul sekuat tenaga' },
      { id: 'C', text: 'Suara teman yang berbisik pelan' },
      { id: 'D', text: 'Suara klakson bus di jalan raya' },
    ],
    correctAnswer: 'C',
    explanation:
      'Suara berbisik terdengar lembut dan pelan, sedangkan petir, bedug dipukul keras, dan klakson bus menghasilkan bunyi keras.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Mengenal Bunyi Binatang di Sekitar',
    difficulty: 'Mudah',
    text: 'Deni memelihara seekor kucing lucu di rumah. Saat lapar, kucing milik Deni mengeluarkan bunyi...',
    options: [
      { id: 'A', text: 'Guk-guk' },
      { id: 'B', text: 'Meong-meong' },
      { id: 'C', text: 'Cit-cit-cit' },
      { id: 'D', text: 'Kwek-kwek' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bunyi suara kucing adalah "Meong-meong", sedangkan "Guk-guk" bunyi anjing, "Cit-cit-cit" bunyi burung/tikus, dan "Kwek-kwek" bunyi bebek.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Mengenal Bunyi Alam',
    difficulty: 'Sedang',
    text: 'Saat bermain di pantai bersama keluarga, Sinta mendengar bunyi ombak yang menerjang batu karang. Bunyi ombak laut terdengar seperti...',
    options: [
      { id: 'A', text: 'Kring-kring' },
      { id: 'B', text: 'Byur-byur' },
      { id: 'C', text: 'Tin-tin' },
      { id: 'D', text: 'Tok-tok' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bunyi air laut atau ombak yang memecah di pantai terdengar "Byur-byur". Ini merupakan contoh bunyi alam.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Mengenal Nama & Bunyi Hewan',
    difficulty: 'Mudah',
    imageUrl: imgBebekKolam,
    imageAlt: 'Ilustrasi tiga ekor bebek kuning berenang riang di kolam desa',
    text: 'Amati gambar di atas! Hewan-hewan lucu tersebut sedang berenang di kolam. Bunyi yang dikeluarkan oleh hewan pada gambar adalah...',
    options: [
      { id: 'A', text: 'Mooo-mooo' },
      { id: 'B', text: 'Kwek-kwek' },
      { id: 'C', text: 'Mbek-mbek' },
      { id: 'D', text: 'Guk-guk' },
    ],
    correctAnswer: 'B',
    explanation:
      'Hewan pada gambar adalah bebek. Bebek mengeluarkan suara khas "Kwek-kwek" saat berenang bersama.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Bunyi Benda di Rumah',
    difficulty: 'Sedang',
    text: 'Paman mengetuk pintu rumah sebelum masuk ke ruang tamu. Bunyi ketukan pintu kayu tersebut adalah...',
    options: [
      { id: 'A', text: 'Tok-tok-tok' },
      { id: 'B', text: 'Wus-wus-wus' },
      { id: 'C', text: 'Duk-duk-duk' },
      { id: 'D', text: 'Kring-kring' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pintu kayu yang diketuk dengan tangan menghasilkan bunyi "Tok-tok-tok".',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Mengenal Huruf Kapital dan Huruf Kecil B/b',
    difficulty: 'Mudah',
    text: 'Kata "bunyi" diawali oleh huruf "b". Pasangan huruf kapital dan huruf kecil yang benar adalah...',
    options: [
      { id: 'A', text: 'D dan d' },
      { id: 'B', text: 'B dan b' },
      { id: 'C', text: 'P dan p' },
      { id: 'D', text: 'R dan r' },
    ],
    correctAnswer: 'B',
    explanation:
      'Huruf "B" adalah huruf kapital dan "b" adalah huruf kecil. Keduanya memiliki bunyi pelafalan yang sama.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Suku Kata Awal ba-, bi-, bu-, be-, bo-',
    difficulty: 'Mudah',
    text: 'Lani memakai seragam merah putih baru ke sekolah. Suku kata awal pada kata "ba-ju" adalah...',
    options: [
      { id: 'A', text: 'ba' },
      { id: 'B', text: 'bi' },
      { id: 'C', text: 'bu' },
      { id: 'D', text: 'bo' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata "baju" tersusun dari suku kata "ba" dan "ju". Jadi, suku kata awalnya adalah "ba".',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Melengkapi Suku Kata Awal',
    difficulty: 'Sedang',
    text: 'Edo membaca ...-ku cerita di pojok baca kelas 1. Suku kata yang tepat untuk melengkapi kata tersebut agar bermakna benda untuk dibaca adalah...',
    options: [
      { id: 'A', text: 'ba' },
      { id: 'B', text: 'bi' },
      { id: 'C', text: 'bu' },
      { id: 'D', text: 'be' },
    ],
    correctAnswer: 'C',
    explanation:
      'Jika dilengkapi suku kata "bu", maka menjadi kata "buku" (bu-ku), yaitu benda yang digunakan Edo untuk membaca cerita.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Mengenal Suku Kata Benda (bo-la)',
    difficulty: 'Sedang',
    imageUrl: imgBolaLapangan,
    imageAlt: 'Ilustrasi sebuah bola sepak hitam putih di atas rumput hijau lapangan sekolah',
    text: 'Perhatikan gambar benda di lapangan sekolah tersebut! Nama benda pada gambar diawali dengan suku kata...',
    options: [
      { id: 'A', text: 'ba-' },
      { id: 'B', text: 'bi-' },
      { id: 'C', text: 'be-' },
      { id: 'D', text: 'bo-' },
    ],
    correctAnswer: 'D',
    explanation:
      'Benda pada gambar adalah "bo-la". Kata "bola" diawali oleh suku kata "bo-".',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Menentukan Kata Bersuku Kata Awal bi-',
    difficulty: 'Sedang',
    text: 'Ibu guru menulis beberapa kata di papan tulis. Manakah kata yang diawali oleh suku kata "bi-"?',
    options: [
      { id: 'A', text: 'batu' },
      { id: 'B', text: 'biru' },
      { id: 'C', text: 'boneka' },
      { id: 'D', text: 'bebek' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kata "bi-ru" diawali suku kata "bi-". Sedangkan "batu" (ba-), "boneka" (bo-), dan "bebek" (be-).',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Mengenal Bunyi Kendaraan',
    difficulty: 'Sedang',
    text: 'Ketika naik kereta api menuju kota, Rani mendengar peluit kereta berbunyi panjang. Bunyi kereta api adalah...',
    options: [
      { id: 'A', text: 'Tut-tut-tut' },
      { id: 'B', text: 'Kring-kring' },
      { id: 'C', text: 'Prit-prit' },
      { id: 'D', text: 'Tik-tok' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kereta api mengeluarkan bunyi khas "Tut-tut-tut", sedangkan "Kring-kring" bunyi bel sepeda, "Prit-prit" bunyi peluit, dan "Tik-tok" bunyi jam dinding.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Sikap Menyimak Penjelasan Guru',
    difficulty: 'Sedang',
    text: 'Saat ibu guru sedang membacakan cerita berjudul "Duk! Duk!" di depan kelas, sikap menyimak yang baik adalah...',
    options: [
      { id: 'A', text: 'Berteriak keras memanggil teman' },
      { id: 'B', text: 'Duduk tenang dan mendengarkan dengan telinga saksama' },
      { id: 'C', text: 'Berlari keliling ruang kelas' },
      { id: 'D', text: 'Menutup kedua telinga dengan bantal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menyimak cerita berarti mendengarkan dengan tenang dan penuh perhatian agar memahami isi cerita yang dibacakan guru.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Huruf Vokal pada Kata Benda Berbunyi',
    difficulty: 'Sedang',
    text: 'Perhatikan kata "ba-lon". Huruf vokal (huruf hidup) yang terdapat pada kata "balon" adalah...',
    options: [
      { id: 'A', text: 'b dan l' },
      { id: 'B', text: 'a dan o' },
      { id: 'C', text: 'l dan n' },
      { id: 'D', text: 'i dan u' },
    ],
    correctAnswer: 'B',
    explanation:
      'Huruf vokal terdiri atas a, i, u, e, o. Pada kata "balon", huruf vokalnya adalah "a" dan "o".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Memahami Bunyi Bel Sekolah',
    difficulty: 'Sedang',
    imageUrl: imgBelSekolah,
    imageAlt: 'Ilustrasi ibu guru membunyikan lonceng bel sekolah di depan pintu kelas dan siswa kelas 1 berbaris masuk dengan gembira',
    text: 'Amati gambar suasana pagi di sekolah tersebut! Ibu guru membunyikan bel sekolah dengan nyaring. Makna bunyi bel sekolah pada gambar adalah...',
    options: [
      { id: 'A', text: 'Tanda siswa harus pulang ke rumah' },
      { id: 'B', text: 'Tanda siswa segera berbaris dan masuk ke kelas' },
      { id: 'C', text: 'Tanda siswa boleh tidur di lapangan' },
      { id: 'D', text: 'Tanda adanya hujan deras di luar kelas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada gambar tampak bel sekolah dibunyikan di pagi hari dan para siswa bersiap berbaris masuk ke kelas untuk memulai pelajaran.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Menghitung Jumlah Suku Kata',
    difficulty: 'Sedang',
    text: 'Jika kita memenggal kata "bu-nyi" berdasarkan suku katanya, maka kata "bunyi" terdiri atas...',
    options: [
      { id: 'A', text: '1 suku kata' },
      { id: 'B', text: '2 suku kata' },
      { id: 'C', text: '3 suku kata' },
      { id: 'D', text: '4 suku kata' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kata "bunyi" dipenggal menjadi "bu" dan "nyi", sehingga berjumlah 2 suku kata.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Memilih Suara Sesuai Tempat (HOTS)',
    difficulty: 'Sukar',
    text: 'Made dan Ayu berada di ruang perpustakaan sekolah untuk membaca buku bersama banyak teman. Agar tidak mengganggu orang lain yang sedang membaca, mereka harus berbicara dengan...',
    options: [
      { id: 'A', text: 'Suara berteriak sekuat tenaga' },
      { id: 'B', text: 'Suara pelan dan lembut' },
      { id: 'C', text: 'Suara tertawa terbahak-bahak' },
      { id: 'D', text: 'Meniup peluit dengan keras' },
    ],
    correctAnswer: 'B',
    explanation:
      'Di ruang perpustakaan yang tenang, kita harus berbicara dengan suara pelan dan lembut agar ketenangan membaca bersama tetap terjaga.',
  },

  // ==========================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL, MASING-MASING 3 OPSI) - ID 19-21
  // ==========================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Mengidentifikasi Bunyi Keras',
    difficulty: 'Sedang',
    text: 'Pilihlah DUA contoh benda atau peristiwa yang menghasilkan bunyi keras! (Pilih lebih dari satu jawaban benar)',
    options: [
      { id: 'A', text: 'Suara petir menggelegar saat hujan badai' },
      { id: 'B', text: 'Suara klakson truk yang nyaring di jalan raya' },
      { id: 'C', text: 'Suara daun kering jatuh perlahan di rumput' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Suara petir (A) dan klakson truk (B) menghasilkan bunyi keras yang terdengar kuat. Daun jatuh di rumput (C) menghasilkan bunyi sangat pelan.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Mengamati Bunyi Alam Saat Hujan',
    difficulty: 'Sedang',
    imageUrl: imgHujanPayung,
    imageAlt: 'Ilustrasi anak memakai jas hujan kuning dan payung warna-warni di tengah rintik hujan dan genangan air',
    text: 'Amati gambar suasana hujan di atas! Pilihlah DUA pernyataan yang benar tentang bunyi yang muncul sesuai gambar tersebut!',
    options: [
      { id: 'A', text: 'Rintik air hujan yang jatuh ke payung terdengar "tik-tik-tik"' },
      { id: 'B', text: 'Suara sirene kereta api melintas di dalam ruang kelas' },
      { id: 'C', text: 'Langkah sepatu bot di genangan air berbunyi "ceplok-byur"' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Sesuai gambar hari hujan, rintik hujan berbunyi "tik-tik-tik" (A) dan kaki melangkah di genangan air berbunyi "ceplok-byur" (C). Tidak ada kereta api pada gambar (B).',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Mengelompokkan Kata Berawalan Huruf b',
    difficulty: 'Sukar',
    text: 'Ibu guru meminta siswa mencari kata yang diawali huruf "b" dan memiliki 2 suku kata. Pilihlah DUA kata yang sesuai!',
    options: [
      { id: 'A', text: 'Meja' },
      { id: 'B', text: 'Bola' },
      { id: 'C', text: 'Buku' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      '"Bo-la" (B) dan "bu-ku" (C) sama-sama diawali huruf "b" serta terdiri atas 2 suku kata. "Me-ja" (A) diawali huruf "m".',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL, MASING-MASING 3 PERNYATAAN B/S) - ID 22-30
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Mengenal Bunyi Hewan',
    difficulty: 'Mudah',
    text: 'Tentukan apakah setiap pernyataan berikut BENAR atau SALAH tentang suara binatang!',
    statements: [
      {
        id: 's1',
        text: 'Kucing mengeluarkan bunyi "meong".',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kambing mengeluarkan bunyi "kukuruyuk".',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Burung kecil berkicau dengan bunyi "cit-cit-cit".',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, kucing berbunyi meong.\n2. Salah, bunyi kambing adalah mbek, sedangkan kukuruyuk adalah bunyi ayam jantan.\n3. Benar, burung berkicau cit-cit-cit.',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Bunyi Alam dan Bunyi Buatan',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH untuk setiap pernyataan mengenai bunyi alam dan bunyi buatan berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Suara angin bertiup dan air hujan termasuk bunyi alam.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Suara peluit dan bel sepeda termasuk bunyi alam.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Suara tepuk tangan adalah bunyi yang dibuat oleh manusia.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, angin dan hujan berasal dari alam.\n2. Salah, peluit dan bel sepeda adalah benda buatan manusia.\n3. Benar, tepuk tangan merupakan bunyi buatan manusia.',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Perbedaan Bunyi Keras dan Pelan',
    difficulty: 'Sedang',
    text: 'Tentukan BENAR atau SALAH mengenai perbandingan bunyi keras dan bunyi pelan berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Bedug yang dipukul dengan kuat menghasilkan bunyi keras.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Orang yang berbisik di dekat telinga menghasilkan bunyi sangat keras.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Detik jarum jam dinding terdengar pelan saat suasana kamar sepi.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, pukulan kuat pada bedug membuat bunyi keras.\n2. Salah, berbisik menghasilkan bunyi pelan.\n3. Benar, detik jam termasuk bunyi pelan.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Cara Benda Menghasilkan Bunyi',
    difficulty: 'Sedang',
    imageUrl: imgBendaBunyi,
    imageAlt: 'Ilustrasi tiga benda penghasil bunyi di atas meja kelas: gendang kecil, peluit merah, dan gitar mainan',
    text: 'Amati gambar tiga benda penghasil bunyi di atas meja kelas tersebut! Tentukan BENAR atau SALAH setiap pernyataan berikut!',
    statements: [
      {
        id: 's1',
        text: 'Gendang di sebelah kiri dibunyikan dengan cara dipukul.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Peluit berwarna merah di tengah dibunyikan dengan cara ditiup.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Semua benda pada gambar menghasilkan bunyi dengan cara ditiup.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, gendang dipukul agar berbunyi.\n2. Benar, peluit ditiup agar berbunyi "prit!".\n3. Salah, gendang dipukul, peluit ditiup, dan gitar dipetik.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Membaca Suku Kata ba-, bi-, bu-, be-, bo-',
    difficulty: 'Mudah',
    text: 'Tentukan BENAR atau SALAH untuk pernyataan tentang huruf "b" dan suku katanya berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Kata "ba-tu" diawali dengan suku kata "ba".',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kata "be-bek" diawali dengan huruf "d".',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Kata "bo-la" dan "bu-ku" sama-sama diawali huruf "b".',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, ba-tu diawali suku kata ba.\n2. Salah, kata bebek diawali huruf b.\n3. Benar, bola dan buku diawali huruf b.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Kalimat Tanya "Bunyi Apa?"',
    difficulty: 'Sukar',
    text: 'Tentukan BENAR atau SALAH mengenai cara menulis dan mengucapkan kalimat tanya sederhana!',
    statements: [
      {
        id: 's1',
        text: 'Kalimat tanya diakhiri dengan tanda tanya (?).',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: '"Bunyi apa itu?" merupakan contoh kalimat tanya.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Saat bertanya kepada ibu guru di kelas, kita harus berteriak keras.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, kalimat tanya selalu diakhiri tanda tanya (?).\n2. Benar, kata tanya "apa" menanyakan benda atau bunyi.\n3. Salah, bertanya kepada guru harus dengan suara sopan dan jelas, bukan berteriak.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Menyimak & Menjaga Ketenangan Kelas',
    difficulty: 'Sukar',
    text: 'Tentukan BENAR atau SALAH pernyataan tentang kegiatan menyimak bunyi dan bacaan di sekolah berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Kita menggunakan telinga untuk menyimak suara guru yang membacakan cerita.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Saat teman sedang membaca nyaring di depan kelas, kita mendengarkan dengan tenang.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Berbicara pelan di perpustakaan akan mengganggu teman yang membaca.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, telinga untuk mendengar dan menyimak.\n2. Benar, menghargai teman membaca dengan menyimak tenang.\n3. Salah, berbicara pelan justru menjaga ketenangan perpustakaan.',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Merangkai dan Memenggal Suku Kata',
    difficulty: 'Sukar',
    text: 'Tentukan BENAR atau SALAH untuk pernyataan tentang pemenggalan dan penggabungan suku kata berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Kata "bu-ku" terdiri atas dua suku kata.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Kata "ba-ju" diawali oleh suku kata "bo".',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Suku kata "bo" dan "la" jika digabung menjadi kata "bola".',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Benar, bu-ku memiliki 2 suku kata.\n2. Salah, baju diawali suku kata ba.\n3. Benar, bo + la = bola.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Manfaat Bunyi & Merawat Telinga (HOTS)',
    difficulty: 'Sukar',
    text: 'Tentukan BENAR atau SALAH mengenai fungsi bunyi tanda peringatan dan cara merawat telinga berikut ini!',
    statements: [
      {
        id: 's1',
        text: 'Mendengarkan suara musik terlalu keras dapat membuat telinga sakit.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Bunyi sirene ambulans memberi tanda agar kendaraan lain memberi jalan.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Saat jam pelajaran berlangsung, kita boleh meniup peluit sekeras-kerasnya di kelas.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Benar, suara terlalu keras dapat merusak pendengaran.\n2. Benar, sirene ambulans adalah bunyi tanda darurat.\n3. Salah, meniup peluit keras di kelas mengganggu kegiatan belajar.',
  },
];
