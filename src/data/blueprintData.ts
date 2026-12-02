import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase A (Kelas 1) Mata Pelajaran Bahasa Indonesia
 * Lingkup Materi: Bab 1 - Bunyi Apa?
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan 30 butir soal Kurikulum Merdeka Fase A (Kelas 1) - Bahasa Indonesia (Bunyi Apa?)
// Proporsi Level Kognitif: L1 = 8 soal (27%), L2 = 16 soal (53%), L3 = 6 soal (20%)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali indra pendengaran yang digunakan untuk menyimak berbagai bunyi di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan pernyataan tentang kegiatan mendengarkan bunyi sehari-hari, peserta didik dapat menentukan anggota tubuh yang berfungsi untuk mendengar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bunyi binatang yang dikenal di lingkungan sekitar melalui pengamatan gambar.',
    indikatorSoal:
      'Disajikan gambar seekor ayam jantan berkokok di pagi hari, peserta didik dapat menentukan tiruan bunyi hewan tersebut dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan bunyi keras dan bunyi pelan yang didengar dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan empat pilihan sumber bunyi, peserta didik dapat mengidentifikasi contoh bunyi pelan dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali berbagai tiruan bunyi binatang peliharaan di sekitar rumah.',
    indikatorSoal:
      'Disajikan narasi singkat tentang kucing peliharaan yang lapar, peserta didik dapat menentukan tiruan bunyi suara kucing.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengenal dan melafalkan tiruan bunyi alam di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan cerita singkat bermain di pantai, peserta didik dapat menentukan tiruan bunyi ombak laut dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengamati gambar hewan dan mengaitkannya dengan bunyi yang dihasilkan.',
    indikatorSoal:
      'Disajikan gambar tiga ekor bebek berenang di kolam, peserta didik dapat menentukan bunyi yang dikeluarkan oleh hewan pada gambar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali bunyi benda buatan yang sering dijumpai di rumah.',
    indikatorSoal:
      'Disajikan situasi seseorang mengetuk pintu kayu sebelum masuk rumah, peserta didik dapat menentukan tiruan bunyi ketukan pintu.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali bentuk huruf kapital "B" dan huruf kecil "b" pada kata sederhana.',
    indikatorSoal:
      'Disajikan kata "bunyi", peserta didik dapat mengidentifikasi pasangan huruf kapital dan huruf kecil yang tepat untuk huruf awal kata tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu membaca dan mengenali suku kata awal berawalan huruf "b" (ba-, bi-, bu-, be-, bo-).',
    indikatorSoal:
      'Disajikan kalimat sederhana tentang seragam baru dan kata "ba-ju", peserta didik dapat menentukan suku kata awal dari kata tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu melengkapi kata sederhana dengan suku kata berawalan huruf "b" sesuai konteks kalimat.',
    indikatorSoal:
      'Disajikan kalimat rumpang tentang kegiatan membaca "...-ku cerita", peserta didik dapat melengkapi kata dengan suku kata yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali suku kata awal nama benda melalui gambar yang diamati.',
    indikatorSoal:
      'Disajikan gambar sebuah bola di lapangan sekolah, peserta didik dapat menentukan suku kata awal nama benda pada gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengelompokkan kata benda atau kata sifat yang diawali suku kata "bi-".',
    indikatorSoal:
      'Disajikan empat kata berawalan huruf "b", peserta didik dapat memilih kata yang diawali oleh suku kata "bi-".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali berbagai bunyi kendaraan sebagai bagian dari bunyi buatan.',
    indikatorSoal:
      'Disajikan cerita singkat naik kereta api, peserta didik dapat menentukan tiruan bunyi peluit kereta api dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu menunjukkan sikap menyimak yang baik saat guru membacakan cerita di kelas.',
    indikatorSoal:
      'Disajikan situasi guru membacakan cerita "Duk! Duk!" di depan kelas, peserta didik dapat menentukan sikap menyimak yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi huruf vokal (a, i, u, e, o) pada kata benda sederhana.',
    indikatorSoal:
      'Disajikan kata "ba-lon", peserta didik dapat menentukan huruf vokal yang terdapat pada kata tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu memaknai informasi visual tentang bunyi tanda di lingkungan sekolah.',
    indikatorSoal:
      'Disajikan gambar guru membunyikan bel sekolah dan siswa berbaris di pagi hari, peserta didik dapat menentukan makna bunyi bel sekolah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu memenggal kata sederhana menjadi suku kata dan menghitung jumlah suku katanya.',
    indikatorSoal:
      'Disajikan kata "bu-nyi", peserta didik dapat menentukan jumlah suku kata yang menyusun kata tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Berbicara dan Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik mampu menyesuaikan volume suara (keras/pelan) sesuai tempat dan situasi.',
    indikatorSoal:
      'Disajikan situasi dua siswa berada di ruang perpustakaan sekolah, peserta didik dapat menganalisis volume suara berbicara yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengklasifikasikan beberapa contoh sumber bunyi keras di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan tiga pilihan sumber bunyi, peserta didik dapat memilih dua peristiwa atau benda yang menghasilkan bunyi keras.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi bunyi alam yang muncul pada situasi hari hujan berdasarkan gambar.',
    indikatorSoal:
      'Disajikan gambar anak berpayung di tengah hujan dan genangan air, peserta didik dapat memilih dua pernyataan bunyi alam yang sesuai gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis kesamaan huruf awal dan jumlah suku kata pada beberapa kosakata.',
    indikatorSoal:
      'Disajikan tiga kata benda, peserta didik dapat memilih dua kata yang diawali huruf "b" dan memiliki 2 suku kata.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan tiruan suara berbagai binatang di sekitar dengan tepat.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang tiruan suara hewan (kucing, kambing, burung), peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu mengelompokkan sumber bunyi menjadi bunyi alam dan bunyi buatan manusia.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai contoh bunyi alam dan bunyi buatan, peserta didik dapat menilai Benar atau Salah pada tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu membedakan kekuatan bunyi (keras dan pelan) dari berbagai benda di sekitar.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang bunyi bedug, bisikan, dan detik jam, peserta didik dapat menentukan pernyataan yang Benar dan Salah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengidentifikasi cara benda menghasilkan bunyi melalui pengamatan visual.',
    indikatorSoal:
      'Disajikan gambar tiga benda penghasil bunyi (gendang, peluit, gitar), peserta didik dapat menentukan kebenaran (Benar/Salah) tiga pernyataan terkait cara membunyikannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengenali huruf awal "b" serta suku kata awal ba-, bi-, bu-, be-, bo-.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang huruf awal dan suku kata pada kata batu, bebek, bola, dan buku, peserta didik dapat menilai Benar atau Salah setiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu memahami penggunaan tanda tanya (?) pada kalimat tanya sederhana serta etika bertanya.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai tanda baca tanya, contoh kalimat "Bunyi apa itu?", dan cara bertanya, peserta didik dapat mengevaluasi Benar atau Salah setiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Berbicara dan Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik mampu mengevaluasi sikap menyimak dan penggunaan volume suara yang sopan di sekolah.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang menyimak bacaan guru/teman dan ketenangan perpustakaan, peserta didik dapat menilai Benar atau Salah pada tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis pemenggalan dan penggabungan suku kata sederhana berawalan huruf "b".',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai jumlah dan susunan suku kata (buku, baju, bola), peserta didik dapat mengevaluasi kebenaran (Benar/Salah) setiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis manfaat bunyi tanda peringatan serta cara merawat kesehatan telinga.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang bahaya suara keras, fungsi sirene ambulans, dan ketertiban kelas, peserta didik dapat menganalisis Benar atau Salah pada tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} pada pembelajaran Bahasa Indonesia Kelas 1.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan permasalahan kontekstual tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('suku kata') || t.includes('huruf') || t.includes('vokal') || t.includes('gambar')) {
    return 'Membaca dan Memirsa';
  }
  if (t.includes('tulis') || t.includes('melengkapi') || t.includes('tanda') || t.includes('merangkai')) {
    return 'Menulis';
  }
  if (t.includes('berbicara') || t.includes('suara') || t.includes('ketenangan')) {
    return 'Berbicara dan Mempresentasikan';
  }
  return 'Menyimak';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & mengevaluasi bunyi dan bahasa',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
