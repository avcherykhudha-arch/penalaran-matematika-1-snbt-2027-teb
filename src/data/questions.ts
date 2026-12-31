import { Question, StimulusGroup } from '../types/quiz';

/**
 * Metadata resmi dari naskah PDF:
 * PROSUS INTEN — PENGENALAN SOAL UTBK — Penalaran Matematika
 * Jumlah soal: 20 | Waktu resmi PDF: 42,5 menit (2.550 detik)
 */
export const EXAM_META = {
  appName: 'Penalaran Matematika Gacor Mister Jonas 1',
  subtitle: 'Latihan & Try Out SNBT 2027',
  sourceLabel: 'Naskah asli PDF (Penalaran Matematika)',
  totalQuestions: 20,
  totalGroups: 5,
  pdfDurationMinutes: 42.5,
  pdfDurationSeconds: 42.5 * 60, // 2550 detik = 42 menit 30 detik
  pdfHeaderNote: '20 soal · 5 kelompok teks · 42,5 menit (acuan PDF)',
  pdfUrl: '/assets/aistudio/PENALARAN_MATEMATIKA_2__0df2aa0b.pdf',
} as const;

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    label: 'TEKS 1',
    title: 'Pemilihan Pengurus OSIS & Perwakilan Siswa',
    subtitle: 'Soal 1 – 4 · Kaidah Pencacahan & Peluang',
    questionIds: [1, 2, 3, 4],
    waveVariant: 'azure',
    pdfPages: 'Halaman 1',
    paragraphs: [
      'Pertemuan siswa di salah satu sekolah PROSUS INTEN dihadiri oleh 15 laki laki dan 10 perempuan. Pada pertemuan ini setiap kelas diwakili satu orang. Salah satu agenda pertemuan tersebut adalah memilih pengurus OSIS baru yang terdiri dari ketua, bendahara, dan sekretaris. Para calon dipilih diantara yang hadir. Pemilihan dilakukan secara acak.',
    ],
    speechText:
      'Teks satu. Pertemuan siswa di salah satu sekolah Prosus Inten dihadiri oleh 15 laki-laki dan 10 perempuan. Pada pertemuan ini setiap kelas diwakili satu orang. Salah satu agenda pertemuan tersebut adalah memilih pengurus OSIS baru yang terdiri dari ketua, bendahara, dan sekretaris. Para calon dipilih di antara yang hadir. Pemilihan dilakukan secara acak.',
  },
  {
    id: 'teks-2',
    label: 'TEKS 2',
    title: 'Pola Bilangan pada Kertas Berpetak 8 × 8',
    subtitle: 'Soal 5 – 8 · Eksponen & Barisan Geometri',
    questionIds: [5, 6, 7, 8],
    waveVariant: 'teal',
    pdfPages: 'Halaman 1 – 2',
    paragraphs: [
      'Kertas berpetak memiliki ukuran $8 \\times 8$ petak. Pada baris pertama, petak pertama, yaitu paling kiri ditulis dengan 1, petak kedua bilangan 2, petak ketiga bilangan 4, petak keempat bilangan 8, demikian seterusnya sampai petak kedelapan ditulis bilangan 128. Pola baris kedua mengikuti pola baris pertama yang dimulai dengan bilangan 256 dan seterusnya sampai baris ke-8.',
    ],
    speechText:
      'Teks dua. Kertas berpetak memiliki ukuran 8 kali 8 petak. Pada baris pertama, petak pertama, yaitu paling kiri ditulis dengan 1, petak kedua bilangan 2, petak ketiga bilangan 4, petak keempat bilangan 8, demikian seterusnya sampai petak kedelapan ditulis bilangan 128. Pola baris kedua mengikuti pola baris pertama yang dimulai dengan bilangan 256 dan seterusnya sampai baris kedelapan.',
  },
  {
    id: 'teks-3',
    label: 'TEKS 3',
    title: 'Proyeksi Bayangan Lampu & Kesebangunan',
    subtitle: 'Soal 9 – 12 · Geometri Bangun Datar & Skala',
    questionIds: [9, 10, 11, 12],
    waveVariant: 'violet',
    pdfPages: 'Halaman 2 – 3',
    paragraphs: [
      'Pada dinding suatu ruangan dipasang lampu dengan ketinggian $4\\text{ m}$ dari lantai ruangan. Sebuah meja berbentuk segitiga $ABC$ ditempatkan di bawah lampu dengan titik $A$ dan $B$ menempel pada dinding. Panjang sisi $AB$ adalah $1\\text{ m}$ dan bayangannya di lantai adalah $A\'B\'$ dengan Panjang $\\frac{5}{3}\\text{ m}$',
    ],
    visual: {
      src: '/images/teks3-diagram.png',
      alt: 'Diagram asli PDF: lampu pada dinding setinggi 4 m, lukisan, meja segitiga ABC dengan titik A dan B menempel di dinding, bayangan A’B’C’ di lantai, serta alas patung di lantai.',
      caption: 'Ilustrasi asli dari PDF (Halaman 2): posisi lampu, lukisan, meja segitiga ABC, bayangan A’B’C’, dan alas patung.',
      speechDescription:
        'Pada gambar tampak dinding tegak dan lantai mendatar. Di bagian atas dinding terdapat titik lampu yang memancarkan sinar putus-putus melewati lukisan dan sisi segitiga A B C berwarna jingga. Titik A dan B menempel di dinding, sedangkan titik C menjorok ke depan. Bayangan meja di lantai berupa segitiga abu-abu A aksen B aksen C aksen. Di sebelah kanan pada lantai terdapat sebuah tabung kecil berlabel alas patung.',
      aspectClass: 'aspect-[1560/830]',
    },
    speechText:
      'Teks tiga. Pada dinding suatu ruangan dipasang lampu dengan ketinggian 4 meter dari lantai ruangan. Sebuah meja berbentuk segitiga A B C ditempatkan di bawah lampu dengan titik A dan B menempel pada dinding. Panjang sisi A B adalah 1 meter dan bayangannya di lantai adalah A aksen B aksen dengan panjang 5 per 3 meter. Pada gambar tampak dinding tegak dan lantai mendatar. Di bagian atas dinding terdapat titik lampu yang memancarkan sinar putus-putus melewati lukisan dan meja segitiga A B C berwarna jingga. Titik A dan B menempel di dinding, membentuk bayangan segitiga A aksen B aksen C aksen di lantai. Di sebelah kanan pada lantai terdapat tabung kecil berlabel alas patung.',
  },
  {
    id: 'teks-4',
    label: 'TEKS 4',
    title: 'Pasokan & Penjualan Gula Pasir Mingguan',
    subtitle: 'Soal 13 – 16 · Interpretasi Grafik & Statistika',
    questionIds: [13, 14, 15, 16],
    waveVariant: 'azure',
    pdfPages: 'Halaman 3 – 4',
    paragraphs: [
      'Di suatu grosir kelontong, dijual sembilan bahan pokok makanan. Salah satu barang yang dijual oleh pedagang grosir itu adalah gula pasir (dalam satuan kuintal). Data pasokan dan yang terjual tiap hari dalam satu minggu disajikan dalam diagram berikut',
    ],
    visual: {
      src: '/images/teks4-chart.png',
      alt: 'Grafik garis asli PDF data Pasokan (biru, belah ketupat) dan Terjual (merah, persegi) gula pasir dalam kuintal dari Senin sampai Minggu.',
      caption: 'Grafik asli dari PDF (Halaman 3): data pasokan dan gula pasir terjual (kuintal) selama satu minggu.',
      speechDescription:
        'Grafik garis memiliki sumbu tegak berskala 0 sampai 16 kuintal dengan kelipatan 2, dan sumbu mendatar bertuliskan hari Senin sampai Minggu. Garis biru bertanda belah ketupat menunjukkan Pasokan: Senin 8, Selasa 14, Rabu 9, Kamis 10, Jumat 8, Sabtu 10, Minggu 11. Garis merah bertanda persegi menunjukkan Terjual: Senin 4, Selasa 12, Rabu 8, Kamis 12, Jumat 8, Sabtu 14, Minggu 12.',
      aspectClass: 'aspect-[2740/1170]',
    },
    speechText:
      'Teks empat. Di suatu grosir kelontong, dijual sembilan bahan pokok makanan. Salah satu barang yang dijual oleh pedagang grosir itu adalah gula pasir dalam satuan kuintal. Data pasokan dan yang terjual tiap hari dalam satu minggu disajikan dalam diagram berikut. Grafik garis memiliki sumbu tegak 0 sampai 16 kuintal dan sumbu mendatar Senin sampai Minggu. Garis biru Pasokan: Senin 8, Selasa 14, Rabu 9, Kamis 10, Jumat 8, Sabtu 10, Minggu 11. Garis merah Terjual: Senin 4, Selasa 12, Rabu 8, Kamis 12, Jumat 8, Sabtu 14, Minggu 12.',
  },
  {
    id: 'teks-5',
    label: 'TEKS 5',
    title: 'Pengukuran Petak Sawah & Parit Irigasi',
    subtitle: 'Soal 17 – 20 · Aritmetika Sosial & Geometri Terapan',
    questionIds: [17, 18, 19, 20],
    waveVariant: 'teal',
    pdfPages: 'Halaman 4',
    paragraphs: [
      'Sepetak sawah terdiri atas $x$ petak petak kecil lahan untuk ditanami tanaman pertanian dengan masing masing petak berukuran $6 \\times 6\\text{ m}^2$.',
    ],
    speechText:
      'Teks lima. Sepetak sawah terdiri atas x petak-petak kecil lahan untuk ditanami tanaman pertanian dengan masing-masing petak berukuran 6 kali 6 meter persegi.',
  },
];

export const QUESTIONS: Question[] = [
  // ===================== TEKS 1 (Soal 1 - 4) =====================
  {
    id: 1,
    groupId: 'teks-1',
    topic: 'Permutasi & Aturan Perkalian',
    prompt: 'Banyak cara terpilihnya pengurus dengan sekretaris perempuan adalah .....',
    speechText:
      'Soal nomor 1. Banyak cara terpilihnya pengurus dengan sekretaris perempuan adalah. Pilihan A: 5.400. Pilihan B: 5.520. Pilihan C: 5.750. Pilihan D: 5.760. Pilihan E: 6.000.',
    options: [
      { key: 'A', text: '5.400', speechText: '5.400' },
      { key: 'B', text: '5.520', speechText: '5.520' },
      { key: 'C', text: '5.750', speechText: '5.750' },
      { key: 'D', text: '5.760', speechText: '5.760' },
      { key: 'E', text: '6.000', speechText: '6.000' },
    ],
    correctAnswer: 'B',
    irt: { a: 0.95, b: -0.9, level: 'Mudah' },
    solution: {
      answerKey: 'B',
      mainConcept: 'Aturan perkalian (filling slots) pada pemilihan jabatan berbeda (urutan diperhatikan).',
      stimulusInfo: [
        'Jumlah peserta laki-laki = $15$ orang, perempuan = $10$ orang.',
        'Total calon pengurus = $15 + 10 = 25$ siswa.',
        'Jabatan yang dipilih ada $3$ posisi berbeda: ketua, bendahara, dan sekretaris.',
        'Syarat khusus: sekretaris harus perempuan.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Isi posisi yang bersyarat terlebih dahulu',
          detail: 'Posisi sekretaris wajib perempuan. Karena ada $10$ siswa perempuan, terdapat $10$ cara untuk memilih sekretaris.',
        },
        {
          title: 'Langkah 2 — Hitung sisa calon untuk posisi ketua',
          detail: 'Setelah $1$ perempuan terpilih sebagai sekretaris, sisa calon adalah $25 - 1 = 24$ siswa (tidak ada syarat jenis kelamin). Jadi, ada $24$ cara memilih ketua.',
        },
        {
          title: 'Langkah 3 — Hitung sisa calon untuk posisi bendahara',
          detail: 'Setelah sekretaris dan ketua terpilih, sisa calon adalah $24 - 1 = 23$ siswa. Jadi, ada $23$ cara memilih bendahara.',
        },
        {
          title: 'Langkah 4 — Kalikan seluruh banyak pilihan',
          detail: '$$\\text{Banyak cara} = 10 \\times 24 \\times 23 = 10 \\times 552 = 5.520$$',
        },
      ],
      fastTrick: 'Langsung kunci posisi bersyarat dulu: $10 \\times 24 \\times 23$. Cek angka ratusan-puluhannya: $24 \\times 23 = 552$, lalu tempelkan nol $\\to 5.520$.',
      wrongOptionsNote: 'Opsi D ($5.760$) muncul jika siswa lupa mengurangi $1$ pada pilihan bendahara ($10 \\times 24 \\times 24$). Opsi E ($6.000$) muncul jika mengabaikan pengurangan calon ($10 \\times 24 \\times 25$).',
      commonMistakes: 'Menggunakan kombinasi $C$ alih-alih aturan perkalian/permutasi. Karena ketua, bendahara, dan sekretaris adalah jabatan berbeda, urutan pemilihan sangat menentukan.',
      speechText:
        'Kunci jawaban B, 5.520. Konsep utamanya adalah aturan perkalian untuk jabatan berbeda. Langkah pertama, pilih sekretaris perempuan terlebih dahulu, ada 10 cara. Setelah satu orang terpilih, tersisa 24 siswa untuk posisi ketua, dan tersisa 23 siswa untuk posisi bendahara. Kalikan 10 kali 24 kali 23, hasilnya 10 kali 552 sama dengan 5.520. Cara cepatnya, kalikan 24 kali 23 yaitu 552 lalu tambahkan satu nol menjadi 5.520.',
    },
  },
  {
    id: 2,
    groupId: 'teks-1',
    topic: 'Peluang & Kombinasi',
    prompt: 'Untuk memeriahkan suasana pertemuan, dipilih empat orang untuk menyanyi. Peluang yang terpilih keempatnya perempuan adalah ....',
    speechText:
      'Soal nomor 2. Untuk memeriahkan suasana pertemuan, dipilih empat orang untuk menyanyi. Peluang yang terpilih keempatnya perempuan adalah. Pilihan A: 16 per 1265. Pilihan B: 4 per 25. Pilihan C: 21 per 1265. Pilihan D: 4 per 15. Pilihan E: 10 per 25.',
    options: [
      { key: 'A', text: '$\\dfrac{16}{1.265}$', speechText: '16 per 1.265' },
      { key: 'B', text: '$\\dfrac{4}{25}$', speechText: '4 per 25' },
      { key: 'C', text: '$\\dfrac{21}{1.265}$', speechText: '21 per 1.265' },
      { key: 'D', text: '$\\dfrac{4}{15}$', speechText: '4 per 15' },
      { key: 'E', text: '$\\dfrac{10}{25}$', speechText: '10 per 25' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.05, b: -0.45, level: 'Mudah' },
    solution: {
      answerKey: 'C',
      mainConcept: 'Peluang klasik dengan kombinasi (pengambilan tanpa pengembalian, urutan tidak diperhatikan).',
      stimulusInfo: [
        'Total siswa = $25$ orang ($15$ laki-laki dan $10$ perempuan).',
        'Dipilih $4$ orang untuk menyanyi (tidak ada jabatan berbeda).',
        'Kejadian yang diharapkan: keempatnya perempuan.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung banyak ruang sampel $n(S)$',
          detail: '$$n(S) = C(25, 4) = \\frac{25 \\times 24 \\times 23 \\times 22}{4 \\times 3 \\times 2 \\times 1} = 25 \\times 23 \\times 22 = 12.650$$',
        },
        {
          title: 'Langkah 2 — Hitung banyak kejadian keempatnya perempuan $n(A)$',
          detail: '$$n(A) = C(10, 4) = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = 10 \\times 3 \\times 7 = 210$$',
        },
        {
          title: 'Langkah 3 — Hitung peluang dan sederhanakan',
          detail: '$$P(A) = \\frac{n(A)}{n(S)} = \\frac{210}{12.650} = \\frac{21}{1.265}$$',
        },
      ],
      fastTrick: 'Gunakan perkalian peluang berurutan agar tidak menghitung bilangan besar: $$P = \\frac{10}{25} \\times \\frac{9}{24} \\times \\frac{8}{23} \\times \\frac{7}{22}$$ Coret $9 \\times 8 = 72$ dengan $24$ sisa $3$, coret $10$ dan $22$ dibagi $2$ sisa $5$ dan $11$, lalu $5/25 = 1/5$. Hasilnya $\\frac{3 \\times 7}{5 \\times 23 \\times 11} = \\frac{21}{1.265}$.',
      wrongOptionsNote: 'Opsi A ($16/1.265$) biasanya akibat salah mencoret faktor pada pembilang. Opsi B ($4/25$) dan E ($10/25$) mengira kejadian bersifat tunggal atau dengan pengembalian.',
      commonMistakes: 'Lupa mengurangi jumlah siswa pada pengambilan berikutnya (menganggap peluang konstan $\\left(\\frac{10}{25}\\right)^4$).',
      speechText:
        'Kunci jawaban C, 21 per 1.265. Gunakan kombinasi karena urutan bernyanyi tidak memengaruhi pemilihan. Ruang sampel C 25 diambil 4 sama dengan 12.650. Kejadian keempatnya perempuan adalah C 10 diambil 4 sama dengan 210. Jadi peluangnya 210 per 12.650 disederhanakan menjadi 21 per 1.265. Cara cepat, kalikan peluang berurutan 10 per 25 kali 9 per 24 kali 8 per 23 kali 7 per 22, lalu sederhanakan.',
    },
  },
  {
    id: 3,
    groupId: 'teks-1',
    topic: 'Peluang Kejadian Komplemen',
    prompt: 'Pada pertemuan tersebut juga dipilih tiga orang untuk mewakili sekolah dalam suatu kegiatan. Peluang terpilihnya satu laki laki dua perempuan atau dua laki laki satu perempuan adalah ...',
    speechText:
      'Soal nomor 3. Pada pertemuan tersebut juga dipilih tiga orang untuk mewakili sekolah dalam suatu kegiatan. Peluang terpilihnya satu laki-laki dua perempuan atau dua laki-laki satu perempuan adalah. Pilihan A: 3 per 4. Pilihan B: 2 per 3. Pilihan C: 21 per 46. Pilihan D: 27 per 92. Pilihan E: 52 per 92.',
    options: [
      { key: 'A', text: '$\\dfrac{3}{4}$', speechText: '3 per 4' },
      { key: 'B', text: '$\\dfrac{2}{3}$', speechText: '2 per 3' },
      { key: 'C', text: '$\\dfrac{21}{46}$', speechText: '21 per 46' },
      { key: 'D', text: '$\\dfrac{27}{92}$', speechText: '27 per 92' },
      { key: 'E', text: '$\\dfrac{52}{92}$', speechText: '52 per 92' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.2, b: 0.1, level: 'Sedang' },
    solution: {
      answerKey: 'A',
      mainConcept: 'Peluang gabungan dua kejadian saling lepas dan kombinatorika.',
      stimulusInfo: [
        'Terdapat $15$ laki-laki dan $10$ perempuan (total $25$ siswa).',
        'Dipilih $3$ orang perwakilan.',
        'Kejadian yang diminta: $(1\\text{ L dan }2\\text{ P})$ atau $(2\\text{ L dan }1\\text{ P})$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung ruang sampel $n(S)$',
          detail: '$$n(S) = C(25, 3) = \\frac{25 \\times 24 \\times 23}{6} = 25 \\times 4 \\times 23 = 2.300$$',
        },
        {
          title: 'Langkah 2 — Hitung kasus 1 laki-laki dan 2 perempuan',
          detail: '$$C(15, 1) \\times C(10, 2) = 15 \\times \\frac{10 \\times 9}{2} = 15 \\times 45 = 675$$',
        },
        {
          title: 'Langkah 3 — Hitung kasus 2 laki-laki dan 1 perempuan',
          detail: '$$C(15, 2) \\times C(10, 1) = \\frac{15 \\times 14}{2} \\times 10 = 105 \\times 10 = 1.050$$',
        },
        {
          title: 'Langkah 4 — Jumlahkan dan bagi dengan ruang sampel',
          detail: '$$P = \\frac{675 + 1.050}{2.300} = \\frac{1.725}{2.300} = \\frac{3}{4}$$',
        },
      ],
      fastTrick: 'Pakai komplemen! Satu-satunya kemungkinan lain adalah **ketiganya laki-laki** atau **ketiganya perempuan**: $$P = 1 - \\frac{C(15,3) + C(10,3)}{C(25,3)} = 1 - \\frac{455 + 120}{2.300} = 1 - \\frac{575}{2.300} = 1 - \\frac{1}{4} = \\frac{3}{4}$$',
      wrongOptionsNote: 'Opsi D ($27/92$) adalah peluang $1\\text{ L}$ dan $2\\text{ P}$ saja ($675/2.300 = 27/92$), belum ditambah kasus $2\\text{ L}$ dan $1\\text{ P}$ ($1.050/2.300 = 21/46$, opsi C)!',
      commonMistakes: 'Berhenti setelah menghitung salah satu kasus saja (hanya 1L 2P atau hanya 2L 1P) dan lupa menjumlahkan keduanya.',
      speechText:
        'Kunci jawaban A, 3 per 4. Ruang sampel memilih 3 dari 25 siswa adalah 2.300. Kasus satu laki-laki dua perempuan berjumlah 15 kali 45 yaitu 675. Kasus dua laki-laki satu perempuan berjumlah 105 kali 10 yaitu 1.050. Jumlahnya 1.725 dibagi 2.300 sama dengan 3 per 4. Cara cepatnya pakai komplemen: kurangi 1 dengan peluang ketiganya sama jenis kelamin, yaitu 1 dikurangi 575 per 2.300 sama dengan 1 dikurangi seperempat, hasilnya tiga per empat.',
    },
  },
  {
    id: 4,
    groupId: 'teks-1',
    topic: 'Peluang Bersyarat & Permutasi',
    prompt: 'Peluang terpilihnya sekretaris perempuan dengan ketua dan bendahara berjenis kelamin berbeda adalah ...',
    speechText:
      'Soal nomor 4. Peluang terpilihnya sekretaris perempuan dengan ketua dan bendahara berjenis kelamin berbeda adalah. Pilihan A: 2 per 75. Pilihan B: 2 per 25. Pilihan C: 9 per 42. Pilihan D: 4 per 25. Pilihan E: 9 per 46.',
    options: [
      { key: 'A', text: '$\\dfrac{2}{75}$', speechText: '2 per 75' },
      { key: 'B', text: '$\\dfrac{2}{25}$', speechText: '2 per 25' },
      { key: 'C', text: '$\\dfrac{9}{42}$', speechText: '9 per 42' },
      { key: 'D', text: '$\\dfrac{4}{25}$', speechText: '4 per 25' },
      { key: 'E', text: '$\\dfrac{9}{46}$', speechText: '9 per 46' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.35, b: 0.45, level: 'Sedang' },
    solution: {
      answerKey: 'E',
      mainConcept: 'Peluang pada pemilihan berurutan (jabatan berbeda) dengan dua kasus saling lepas.',
      stimulusInfo: [
        'Total siswa = $25$ ($15$ L dan $10$ P).',
        'Dipilih $3$ jabatan berbeda: ketua, bendahara, sekretaris.',
        'Sekretaris wajib perempuan, dan ketua serta bendahara wajib berbeda jenis kelamin (L–P atau P–L).',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung ruang sampel $n(S)$',
          detail: '$$n(S) = 25 \\times 24 \\times 23 = 13.800$$',
        },
        {
          title: 'Langkah 2 — Tentukan sekretaris perempuan',
          detail: 'Ada $10$ cara memilih sekretaris perempuan. Tersisa $15$ laki-laki dan $9$ perempuan.',
        },
        {
          title: 'Langkah 3 — Hitung ketua & bendahara berbeda jenis kelamin',
          detail: 'Karena posisi ketua dan bendahara berbeda, ada $2$ susunan: (L, P) atau (P, L).\n- Ketua L, Bendahara P: $15 \\times 9 = 135$ cara.\n- Ketua P, Bendahara L: $9 \\times 15 = 135$ cara.\nTotal untuk ketua & bendahara = $2 \\times 135 = 270$ cara.',
        },
        {
          title: 'Langkah 4 — Hitung peluang',
          detail: '$$P = \\frac{10 \\times 270}{25 \\times 24 \\times 23} = \\frac{2.700}{13.800} = \\frac{27}{138} = \\frac{9}{46}$$',
        },
      ],
      fastTrick: 'Langsung sederhanakan sebelum dikalikan: $$P = \\frac{10}{25} \\times \\frac{2 \\times 15 \\times 9}{24 \\times 23} = \\frac{2}{5} \\times \\frac{270}{24 \\times 23} = \\frac{2 \\times 54}{24 \\times 23} = \\frac{9}{46}$$',
      wrongOptionsNote: 'Opsi C ($9/42$) mirip nilainya tetapi penyebutnya salah (faktor prima $23$ tidak mungkin hilang karena tidak ada faktor $23$ di pembilang).',
      commonMistakes: 'Lupa mengalikan $2$ untuk pertukaran posisi ketua dan bendahara (hanya menghitung L–P saja tanpa P–L).',
      speechText:
        'Kunci jawaban E, 9 per 46. Ruang sampel memilih ketua, bendahara, dan sekretaris adalah 25 kali 24 kali 23 sama dengan 13.800. Pilih sekretaris perempuan ada 10 cara, sehingga tersisa 15 laki-laki dan 9 perempuan. Untuk ketua dan bendahara berbeda jenis kelamin, susunannya bisa laki-laki perempuan atau perempuan laki-laki, totalnya 2 kali 15 kali 9 yaitu 270 cara. Peluangnya adalah 10 kali 270 dibagi 13.800, disederhanakan menjadi 9 per 46.',
    },
  },

  // ===================== TEKS 2 (Soal 5 - 8) =====================
  {
    id: 5,
    groupId: 'teks-2',
    topic: 'Pola Barisan Eksponen',
    prompt: 'Jika $K_n$ menyatakan bilangan pada petak pertama baris ke-$n$, $K_n = \\dots$',
    speechText:
      'Soal nomor 5. Jika K n menyatakan bilangan pada petak pertama baris ke n, maka K n sama dengan. Pilihan A: 2 pangkat n kurang 1. Pilihan B: 2 pangkat 8n kurang 1. Pilihan C: 2n kurang 1. Pilihan D: 2 pangkat 8n kurang 8. Pilihan E: 2n kuadrat kurang 3n tambah 2. Semua untuk n sama dengan 1, 2 sampai 8.',
    options: [
      { key: 'A', text: '$2^{n-1},\\; n = 1, 2, \\dots, 8$', speechText: '2 pangkat n kurang 1, untuk n sama dengan 1, 2 sampai 8' },
      { key: 'B', text: '$2^{8n-1},\\; n = 1, 2, \\dots, 8$', speechText: '2 pangkat 8n kurang 1, untuk n sama dengan 1, 2 sampai 8' },
      { key: 'C', text: '$2n - 1,\\; n = 1, 2, \\dots, 8$', speechText: '2n kurang 1, untuk n sama dengan 1, 2 sampai 8' },
      { key: 'D', text: '$2^{8n-8},\\; n = 1, 2, \\dots, 8$', speechText: '2 pangkat 8n kurang 8, untuk n sama dengan 1, 2 sampai 8' },
      { key: 'E', text: '$2n^2 - 3n + 2,\\; n = 1, 2, \\dots, 8$', speechText: '2n kuadrat kurang 3n tambah 2, untuk n sama dengan 1, 2 sampai 8' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.0, b: -0.6, level: 'Mudah' },
    solution: {
      answerKey: 'D',
      mainConcept: 'Rumus suku ke-$n$ barisan geometri dengan rasio loncatan $1$ baris penuh ($8$ petak).',
      stimulusInfo: [
        'Ukuran kertas: $8 \\times 8$ petak ($8$ kolom per baris).',
        'Baris ke-1 petak ke-1: $K_1 = 1 = 2^0$.',
        'Baris ke-1 petak ke-8: $128 = 2^7$.',
        'Baris ke-2 petak ke-1: $K_2 = 256 = 2^8$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Amati pangkat dari bilangan petak pertama tiap baris',
          detail: 'Baris ke-1 dimulai dari $2^0$, baris ke-2 dari $2^8$, baris ke-3 dari $2^{16}$, dan seterusnya.',
        },
        {
          title: 'Langkah 2 — Rumuskan pola eksponen',
          detail: 'Eksponen membentuk barisan aritmetika $0, 8, 16, \\dots$ dengan suku pertama $a = 0$ dan beda $b = 8$:\n$$e_n = 0 + (n - 1) \\cdot 8 = 8n - 8$$',
        },
        {
          title: 'Langkah 3 — Tulis rumus $K_n$',
          detail: '$$K_n = 2^{8n-8},\\quad n = 1, 2, \\dots, 8$$',
        },
      ],
      fastTrick: 'Uji substitusi cepat $n = 1$ (harus $1$) dan $n = 2$ (harus $256$). Hanya opsi D yang memberi $K_1 = 2^0 = 1$ dan $K_2 = 2^8 = 256$ sekaligus!',
      wrongOptionsNote: 'Opsi A hanya menghasilkan $1, 2, 4, \\dots$ (pola antarpetak, bukan antarbaris). Opsi B memberi $K_1 = 2^7 = 128$ (bukan $1$).',
      commonMistakes: 'Menguji hanya $n = 1$ saja, sehingga terkecoh dengan opsi A ($2^0 = 1$), C ($2(1)-1=1$), dan E ($2-3+2=1$). Selalu uji minimal $n = 2$!',
      speechText:
        'Kunci jawaban D, 2 pangkat 8n kurang 8. Pada baris pertama petak pertama adalah 1 yaitu 2 pangkat 0. Baris kedua petak pertama adalah 256 yaitu 2 pangkat 8. Eksponennya naik 8 setiap berpindah baris, sehingga rumusnya 8 kali n kurang 1 sama dengan 8n kurang 8. Jadi K n sama dengan 2 pangkat 8n kurang 8. Cara cepatnya uji n sama dengan 1 harus 1, dan n sama dengan 2 harus 256.',
    },
  },
  {
    id: 6,
    groupId: 'teks-2',
    topic: 'Evaluasi Pernyataan Eksponen & Deret',
    prompt: 'Pilihlah jawaban pada kolom di sebelah kanan pernyataan yang sesuai dengan jawaban.',
    speechText:
      'Soal nomor 6. Pilihlah jawaban Ya atau Tidak untuk setiap pernyataan berikut. Pernyataan 1: Bilangan pada petak ke-3 baris ke-2 adalah 512. Pernyataan 2: Jumlah bilangan pada petak pertama sampai ke-5 baris pertama adalah 31. Pernyataan 3: Bilangan pada baris ke-8 petak ke-8 adalah 2 pangkat 64. Pilihan A: Ya, Ya, Tidak. Pilihan B: Ya, Tidak, Ya. Pilihan C: Ya, Tidak, Tidak. Pilihan D: Tidak, Ya, Tidak. Pilihan E: Tidak, Tidak, Ya.',
    statementTable: [
      { statement: 'Bilangan pada petak ke-3 baris ke-2 adalah 512.', expected: 'Tidak' },
      { statement: 'Jumlah bilangan pada petak pertama sampai ke-5 baris pertama adalah 31.', expected: 'Ya' },
      { statement: 'Bilangan pada baris ke-8 petak ke-8 adalah $2^{64}$.', expected: 'Tidak' },
    ],
    options: [
      { key: 'A', text: 'Ya – Ya – Tidak', speechText: 'Ya, Ya, Tidak' },
      { key: 'B', text: 'Ya – Tidak – Ya', speechText: 'Ya, Tidak, Ya' },
      { key: 'C', text: 'Ya – Tidak – Tidak', speechText: 'Ya, Tidak, Tidak' },
      { key: 'D', text: 'Tidak – Ya – Tidak', speechText: 'Tidak, Ya, Tidak' },
      { key: 'E', text: 'Tidak – Tidak – Ya', speechText: 'Tidak, Tidak, Ya' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.15, b: -0.1, level: 'Sedang' },
    solution: {
      answerKey: 'D',
      mainConcept: 'Pola bilangan perpangkatan basis 2 dan jumlah deret geometri.',
      stimulusInfo: [
        'Rumus umum petak ke-$k$ pada baris ke-$n$: $2^{8(n-1)+(k-1)}$.',
        'Baris ke-1: $1, 2, 4, 8, 16, 32, 64, 128$.',
        'Baris ke-2 dimulai dari $256 = 2^8$.',
      ],
      formalSteps: [
        {
          title: 'Pernyataan 1 — Petak ke-3 baris ke-2',
          detail: 'Baris ke-2: petak ke-1 = $256$, petak ke-2 = $512$, petak ke-3 = $1.024 = 2^{10}$. Jadi pernyataan bahwa nilainya $512$ adalah **Tidak** (salah).',
        },
        {
          title: 'Pernyataan 2 — Jumlah petak ke-1 sampai ke-5 baris pertama',
          detail: '$$1 + 2 + 4 + 8 + 16 = 31$$ (atau rumus deret: $2^5 - 1 = 32 - 1 = 31$). Jadi pernyataan ini adalah **Ya** (benar).',
        },
        {
          title: 'Pernyataan 3 — Baris ke-8 petak ke-8',
          detail: 'Total ada $8 \\times 8 = 64$ petak. Karena petak ke-1 dimulai dari $2^0$, maka petak ke-64 bernilai $2^{64-1} = 2^{63}$, bukan $2^{64}$. Jadi pernyataan ini adalah **Tidak** (salah).',
        },
      ],
      fastTrick: 'Perhatikan sifat $2^m$: jumlah $1 + 2 + 4 + \\dots + 2^{m-1} = 2^m - 1$. Dan karena pangkat mulai dari $0$, petak terakhir dari $64$ kotak selalu $2^{63}$, bukan $2^{64}$!',
      wrongOptionsNote: 'Opsi A salah karena menganggap $512$ berada di petak ke-3 (padahal petak ke-2). Opsi E salah karena mengira petak ke-64 bernilai $2^{64}$.',
      commonMistakes: 'Lupa bahwa indeks pangkat dimulai dari $0$ (petak pertama = $2^0 = 1$), bukan dari $1$.',
      speechText:
        'Kunci jawaban D, Tidak, Ya, Tidak. Pernyataan pertama salah karena pada baris kedua, petak pertama 256, petak kedua 512, dan petak ketiga 1.024. Pernyataan kedua benar karena jumlah 1 tambah 2 tambah 4 tambah 8 tambah 16 sama dengan 31. Pernyataan ketiga salah karena dari 64 petak yang dimulai dari 2 pangkat 0, petak terakhir adalah 2 pangkat 63, bukan 2 pangkat 64.',
    },
  },
  {
    id: 7,
    groupId: 'teks-2',
    topic: 'Operasi Pembagian Eksponen',
    prompt: 'Hasil bagi bilangan pada petak pertama baris ketiga dengan bilangan pada petak kelima baris kedua adalah.....',
    speechText:
      'Soal nomor 7. Hasil bagi bilangan pada petak pertama baris ketiga dengan bilangan pada petak kelima baris kedua adalah. Pilihan A: 4. Pilihan B: 8. Pilihan C: 16. Pilihan D: 32. Pilihan E: 64.',
    options: [
      { key: 'A', text: '4', speechText: '4' },
      { key: 'B', text: '8', speechText: '8' },
      { key: 'C', text: '16', speechText: '16' },
      { key: 'D', text: '32', speechText: '32' },
      { key: 'E', text: '64', speechText: '64' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.0, b: -0.35, level: 'Mudah' },
    solution: {
      answerKey: 'C',
      mainConcept: 'Sifat pembagian bilangan berpangkat berbasis sama: $\\dfrac{a^p}{a^q} = a^{p-q}$.',
      stimulusInfo: [
        'Setiap baris terdiri atas $8$ petak.',
        'Setiap berpindah $1$ petak ke kanan (atau ke petak awal baris berikutnya), bilangan dikali $2$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Tentukan nilai pada petak pertama baris ke-3',
          detail: 'Dengan $n = 3, k = 1$: $$2^{8(3-1) + (1-1)} = 2^{16}$$',
        },
        {
          title: 'Langkah 2 — Tentukan nilai pada petak kelima baris ke-2',
          detail: 'Dengan $n = 2, k = 5$: $$2^{8(2-1) + (5-1)} = 2^{8+4} = 2^{12}$$',
        },
        {
          title: 'Langkah 3 — Bagi kedua bilangan',
          detail: '$$\\frac{2^{16}}{2^{12}} = 2^{16-12} = 2^4 = 16$$',
        },
      ],
      fastTrick: 'Hitung **jarak langkah** antarpetak saja! Dari petak ke-5 baris 2 menuju petak ke-1 baris 3 butuh $4$ langkah ($5 \\to 6 \\to 7 \\to 8 \\to$ baris baru). Maka rasionya langsung $2^4 = 16$.',
      wrongOptionsNote: 'Opsi B ($8 = 2^3$) muncul jika menghitung jarak sebagai $8 - 5 = 3$ langkah (lupa $1$ langkah pindah baris ke baris ketiga).',
      commonMistakes: 'Menghitung nilai asli $2^{16} = 65.536$ dan $2^{12} = 4.096$ secara manual — buang waktu di SNBT! Selalu kerjakan dalam bentuk pangkat.',
      speechText:
        'Kunci jawaban C, 16. Petak pertama baris ketiga bernilai 2 pangkat 16. Petak kelima baris kedua bernilai 2 pangkat 12. Hasil baginya adalah 2 pangkat 16 dikurangi 12 sama dengan 2 pangkat 4 yaitu 16. Cara cepatnya hitung selisih langkah dari petak 5 baris 2 ke petak 1 baris 3 yaitu 4 langkah, langsung 2 pangkat 4 sama dengan 16.',
    },
  },
  {
    id: 8,
    groupId: 'teks-2',
    topic: 'Deret Geometri Pecahan',
    prompt: 'Jika bilangan pada petak ke-$n$ baris pertama dibagi dengan $2^{2n-2},\\; n = 1, 2, 3, \\dots, 8$, jumlah bilangan pada baris pertama adalah ...',
    speechText:
      'Soal nomor 8. Jika bilangan pada petak ke n baris pertama dibagi dengan 2 pangkat 2n kurang 2, untuk n sama dengan 1, 2, 3 sampai 8, jumlah bilangan pada baris pertama adalah. Pilihan A: 255 per 256. Pilihan B: 255 per 128. Pilihan C: 127 per 256. Pilihan D: 127 per 128. Pilihan E: 127 per 64.',
    options: [
      { key: 'A', text: '$\\dfrac{255}{256}$', speechText: '255 per 256' },
      { key: 'B', text: '$\\dfrac{255}{128}$', speechText: '255 per 128' },
      { key: 'C', text: '$\\dfrac{127}{256}$', speechText: '127 per 256' },
      { key: 'D', text: '$\\dfrac{127}{128}$', speechText: '127 per 128' },
      { key: 'E', text: '$\\dfrac{127}{64}$', speechText: '127 per 64' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.45, b: 0.75, level: 'Sulit' },
    solution: {
      answerKey: 'B',
      mainConcept: 'Penyederhanaan eksponen dan jumlah $n$ suku pertama deret geometri.',
      stimulusInfo: [
        'Bilangan pada petak ke-$n$ baris pertama adalah $U_n = 2^{n-1}$.',
        'Setiap bilangan dibagi dengan $2^{2n-2}$ untuk $n = 1, 2, \\dots, 8$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Sederhanakan suku baru setelah pembagian',
          detail: '$$V_n = \\frac{2^{n-1}}{2^{2n-2}} = 2^{(n-1) - (2n-2)} = 2^{1-n} = \\left(\\frac{1}{2}\\right)^{n-1}$$',
        },
        {
          title: 'Langkah 2 — Identifikasi suku pertama dan rasio',
          detail: 'Deret untuk $n = 1, \\dots, 8$: $$1 + \\frac{1}{2} + \\frac{1}{4} + \\dots + \\frac{1}{128}$$ dengan $a = 1$, $r = \\frac{1}{2}$, dan banyak suku $8$.',
        },
        {
          title: 'Langkah 3 — Hitung jumlah deret geometri $S_8$',
          detail: '$$S_8 = \\frac{a(1 - r^8)}{1 - r} = \\frac{1\\left(1 - \\frac{1}{256}\\right)}{1 - \\frac{1}{2}} = \\frac{\\frac{255}{256}}{\\frac{1}{2}} = \\frac{255}{128}$$',
        },
      ],
      fastTrick: 'Samakan penyebut dengan suku terkecil $\\left(\\frac{1}{128}\\right)$! Pembilangnya adalah $128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 256 - 1 = 255$. Langsung $\\frac{255}{128}$!',
      wrongOptionsNote: 'Opsi A ($255/256$) terjadi jika lupa membagi dengan penyebut $1 - r = \\frac{1}{2}$. Opsi D ($127/128$) dan E ($127/64$) hanya menjumlahkan $7$ suku.',
      commonMistakes: 'Lupa bahwa suku pertama $n = 1$ bernilai $1$ (bukan $\\frac{1}{2}$), sehingga deret tak hingga menuju $2$ (bukan $1$).',
      speechText:
        'Kunci jawaban B, 255 per 128. Suku ke n baris pertama adalah 2 pangkat n kurang 1. Dibagi 2 pangkat 2n kurang 2 menghasilkan 2 pangkat 1 kurang n, yaitu setengah pangkat n kurang 1. Deret 8 sukunya adalah 1 tambah setengah tambah seperempat sampai 1 per 128. Samakan penyebut menjadi 128, jumlah pembilangnya 128 tambah 64 tambah sampai 1 sama dengan 255. Hasilnya 255 per 128.',
    },
  },

  // ===================== TEKS 3 (Soal 9 - 12) =====================
  {
    id: 9,
    groupId: 'teks-3',
    topic: 'Kesebangunan Proyeksi Cahaya',
    prompt: 'Tinggi meja adalah..... m.',
    speechText:
      'Soal nomor 9. Tinggi meja adalah berapa meter. Pilihan A: 1. Pilihan B: 1,4. Pilihan C: 1,5. Pilihan D: 1,6. Pilihan E: 2.',
    options: [
      { key: 'A', text: '1', speechText: '1' },
      { key: 'B', text: '1,4', speechText: '1,4' },
      { key: 'C', text: '1,5', speechText: '1,5' },
      { key: 'D', text: '1,6', speechText: '1,6' },
      { key: 'E', text: '2', speechText: '2' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.25, b: 0.2, level: 'Sedang' },
    solution: {
      answerKey: 'D',
      mainConcept: 'Kesebangunan segitiga pada proyeksi pusat cahaya (titik lampu).',
      stimulusInfo: [
        'Tinggi lampu dari lantai: $H = 4\\text{ m}$.',
        'Panjang sisi meja yang menempel di dinding: $AB = 1\\text{ m}$.',
        'Panjang bayangan di lantai: $A\'B\' = \\frac{5}{3}\\text{ m}$.',
        'Meja sejajar dengan lantai sehingga $\\triangle LAB \\sim \\triangle LA\'B\'$ (dengan $L$ adalah titik lampu).',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Susun perbandingan kesebangunan',
          detail: 'Misalkan tinggi meja dari lantai adalah $h$. Jarak vertikal dari lampu ke meja adalah $(4 - h)$.\n$$\\frac{AB}{A\'B\'} = \\frac{4 - h}{4}$$',
        },
        {
          title: 'Langkah 2 — Substitusi nilai yang diketahui',
          detail: '$$\\frac{1}{\\frac{5}{3}} = \\frac{4 - h}{4} \\implies \\frac{3}{5} = \\frac{4 - h}{4}$$',
        },
        {
          title: 'Langkah 3 — Selesaikan persamaan untuk $h$',
          detail: '$$4 - h = \\frac{12}{5} = 2{,}4 \\implies h = 4 - 2{,}4 = 1{,}6\\text{ m}$$',
        },
      ],
      fastTrick: 'Perbandingan jarak lampu-meja ke lampu-lantai $= 1 : \\frac{5}{3} = 3 : 5$. Artinya jarak meja ke lantai (tinggi meja) adalah sisa rasionya: $\\frac{5 - 3}{5} \\times 4\\text{ m} = \\frac{2}{5} \\times 4 = 1{,}6\\text{ m}$.',
      wrongOptionsNote: 'Opsi E ($2\\text{ m}$) terjadi jika menganggap bayangan $2$ kali lipat. Opsi B ($1{,}4\\text{ m}$) dan C ($1{,}5\\text{ m}$) muncul dari salah hitung desimal $\\frac{12}{5}$.',
      commonMistakes: 'Menulis $\\frac{h}{4} = \\frac{3}{5}$ (terbalik!). Ingat: perbandingan sisi segitiga sebanding dengan jarak dari **sumber cahaya** $(4 - h)$, bukan jarak dari lantai $(h)$.',
      speechText:
        'Kunci jawaban D, 1,6 meter. Dengan kesebangunan segitiga dari titik lampu, perbandingan panjang A B dengan bayangannya A aksen B aksen sama dengan jarak lampu ke meja dibagi tinggi lampu. Satu dibagi 5 per 3 sama dengan 3 per 5. Jadi 4 dikurangi h dibagi 4 sama dengan 3 per 5, sehingga 4 dikurangi h sama dengan 2,4. Maka tinggi meja h adalah 4 dikurangi 2,4 sama dengan 1,6 meter.',
    },
  },
  {
    id: 10,
    groupId: 'teks-3',
    topic: 'Perbandingan Luas Bangun Sebangun',
    prompt: 'Jika luas meja adalah $0{,}5\\text{ m}^2$, luas bayangan meja di lantai adalah ....$\\text{m}^2$',
    speechText:
      'Soal nomor 10. Jika luas meja adalah 0,5 meter persegi, luas bayangan meja di lantai adalah. Pilihan A: 1 lima per 18. Pilihan B: 1 enam per 18. Pilihan C: 1 tujuh per 18. Pilihan D: 1 delapan per 18. Pilihan E: 1 sembilan per 18.',
    options: [
      { key: 'A', text: '$1\\dfrac{5}{18}$', speechText: '1 lima per 18' },
      { key: 'B', text: '$1\\dfrac{6}{18}$', speechText: '1 enam per 18' },
      { key: 'C', text: '$1\\dfrac{7}{18}$', speechText: '1 tujuh per 18' },
      { key: 'D', text: '$1\\dfrac{8}{18}$', speechText: '1 delapan per 18' },
      { key: 'E', text: '$1\\dfrac{9}{18}$', speechText: '1 sembilan per 18' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.2, b: 0.3, level: 'Sedang' },
    solution: {
      answerKey: 'C',
      mainConcept: 'Pada dua bangun datar sebangun dengan faktor skala panjang $k$, perbandingan luasnya adalah $k^2$.',
      stimulusInfo: [
        'Sisi meja $AB = 1\\text{ m}$, sisi bayangan $A\'B\' = \\frac{5}{3}\\text{ m}$.',
        'Luas meja = $0{,}5\\text{ m}^2 = \\frac{1}{2}\\text{ m}^2$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Tentukan faktor skala linear $k$',
          detail: '$$k = \\frac{A\'B\'}{AB} = \\frac{5/3}{1} = \\frac{5}{3}$$',
        },
        {
          title: 'Langkah 2 — Kuadratkan faktor skala untuk mendapatkan perbandingan luas',
          detail: '$$\\frac{L_{\\text{bayangan}}}{L_{\\text{meja}}} = k^2 = \\left(\\frac{5}{3}\\right)^2 = \\frac{25}{9}$$',
        },
        {
          title: 'Langkah 3 — Hitung luas bayangan',
          detail: '$$L_{\\text{bayangan}} = \\frac{25}{9} \\times \\frac{1}{2} = \\frac{25}{18} = 1\\frac{7}{18}\\text{ m}^2$$',
        },
      ],
      fastTrick: 'Langsung kuadratkan perbandingan panjang lalu bagi $2$: $\\frac{5^2}{3^2 \\times 2} = \\frac{25}{18} = 1\\frac{7}{18}$.',
      wrongOptionsNote: 'Jangan tergoda mengalikan langsung $0{,}5 \\times \\frac{5}{3} = \\frac{5}{6}$ — itu perbandingan panjang, bukan luas!',
      commonMistakes: 'Lupa mengkuadratkan rasio kesebangunan saat menghitung luas (hanya dikali $k$ alih-alih $k^2$).',
      speechText:
        'Kunci jawaban C, 1 tujuh per 18 meter persegi. Rasio panjang bayangan terhadap meja adalah 5 per 3. Karena luas berbanding lurus dengan kuadrat skala panjang, rasio luasnya adalah 5 per 3 dikuadratkan menjadi 25 per 9. Kalikan dengan luas meja 0,5 atau setengah, hasilnya 25 per 18 sama dengan 1 tujuh per 18 meter persegi.',
    },
  },
  {
    id: 11,
    groupId: 'teks-3',
    topic: 'Gerak & Proyeksi Bayangan',
    prompt: 'Di depan lampu tersebut, seekor belalang terbang lurus sejajar dengan dinding dan lantai pada ketinggian $2\\text{ m}$ dari lantai. Jika bayangan belalang di lantai menempuh jarak $4\\text{ m}$ dalam waktu $10\\text{ detik}$, jarak sebenarnya yang ditempuh oleh belalang dalam waktu $5\\text{ detik}$ adalah..... m.',
    speechText:
      'Soal nomor 11. Di depan lampu tersebut, seekor belalang terbang lurus sejajar dengan dinding dan lantai pada ketinggian 2 meter dari lantai. Jika bayangan belalang di lantai menempuh jarak 4 meter dalam waktu 10 detik, jarak sebenarnya yang ditempuh oleh belalang dalam waktu 5 detik adalah berapa meter. Pilihan A: 1,00. Pilihan B: 1,25. Pilihan C: 1,50. Pilihan D: 1,75. Pilihan E: 2,00.',
    options: [
      { key: 'A', text: '1,00', speechText: '1,00' },
      { key: 'B', text: '1,25', speechText: '1,25' },
      { key: 'C', text: '1,50', speechText: '1,50' },
      { key: 'D', text: '1,75', speechText: '1,75' },
      { key: 'E', text: '2,00', speechText: '2,00' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.3, b: 0.4, level: 'Sedang' },
    solution: {
      answerKey: 'A',
      mainConcept: 'Kesebangunan lintasan sejajar dan kecepatan konstan.',
      stimulusInfo: [
        'Tinggi lampu $H = 4\\text{ m}$.',
        'Ketinggian belalang $h = 2\\text{ m}$ (tepat di tengah-tengah antara lampu dan lantai!).',
        'Bayangan menempuh $4\\text{ m}$ dalam $10$ detik.',
        'Ditanya: jarak sebenarnya belalang dalam $5$ detik.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung skala jarak belalang terhadap bayangannya',
          detail: 'Jarak vertikal lampu ke belalang $= 4 - 2 = 2\\text{ m}$.\n$$\\frac{s_{\\text{belalang}}}{s_{\\text{bayangan}}} = \\frac{4 - 2}{4} = \\frac{2}{4} = \\frac{1}{2}$$',
        },
        {
          title: 'Langkah 2 — Hitung jarak belalang dalam $10$ detik',
          detail: '$$s_{\\text{belalang (10 dtk)}} = \\frac{1}{2} \\times 4\\text{ m} = 2\\text{ m}$$',
        },
        {
          title: 'Langkah 3 — Sesuaikan untuk waktu $5$ detik',
          detail: 'Karena gerak lurus beraturan ($s \\propto t$), dalam setengah waktu ($5$ detik):\n$$s_{\\text{belalang (5 dtk)}} = \\frac{5}{10} \\times 2\\text{ m} = 1{,}00\\text{ m}$$',
        },
      ],
      fastTrick: 'Belalang terbang di **setengah tinggi** lampu $\\to$ jaraknya setengah bayangan ($4/2 = 2\\text{ m}$). Waktu yang diminta **setengah waktu** ($5/10$) $\\to$ bagi dua lagi ($2/2 = 1{,}00\\text{ m}$)!',
      wrongOptionsNote: 'Opsi E ($2{,}00\\text{ m}$) adalah jebakan utama bagi siswa yang hanya membagi dua salah satu (ketinggian saja atau waktu saja).',
      commonMistakes: 'Lupa bahwa waktu berubah dari $10$ detik menjadi $5$ detik setelah menghitung jarak $2\\text{ m}$.',
      speechText:
        'Kunci jawaban A, 1,00 meter. Belalang terbang di ketinggian 2 meter, tepat setengah dari tinggi lampu 4 meter, sehingga jarak tempuh belalang selalu setengah dari jarak bayangannya. Dalam 10 detik bayangan menempuh 4 meter, berarti belalang menempuh 2 meter. Maka dalam 5 detik atau setengah waktunya, belalang menempuh 1,00 meter.',
    },
  },
  {
    id: 12,
    groupId: 'teks-3',
    topic: 'Bayangan Benda Vertikal',
    prompt: 'Alas patung ditempatkan di depan lampu dengan jarak $2\\text{ m}$ dari dinding. Tinggi alas patung tersebut $1\\text{ m}$. sebuah patung setinggi $1{,}5\\text{ m}$ diletakkan di atas alas tersebut. Panjang bayangan patung adalah.....m.',
    speechText:
      'Soal nomor 12. Alas patung ditempatkan di depan lampu dengan jarak 2 meter dari dinding. Tinggi alas patung tersebut 1 meter. Sebuah patung setinggi 1,5 meter diletakkan di atas alas tersebut. Panjang bayangan patung adalah berapa meter. Pilihan A: 14 per 6. Pilihan B: 15 per 6. Pilihan C: 16 per 6. Pilihan D: 17 per 6. Pilihan E: 18 per 6.',
    options: [
      { key: 'A', text: '$\\dfrac{14}{6}$', speechText: '14 per 6' },
      { key: 'B', text: '$\\dfrac{15}{6}$', speechText: '15 per 6' },
      { key: 'C', text: '$\\dfrac{16}{6}$', speechText: '16 per 6' },
      { key: 'D', text: '$\\dfrac{17}{6}$', speechText: '17 per 6' },
      { key: 'E', text: '$\\dfrac{18}{6}$', speechText: '18 per 6' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.5, b: 0.9, level: 'Sulit' },
    solution: {
      answerKey: 'C',
      mainConcept: 'Kesebangunan proyeksi sinar dari lampu untuk dua titik ketinggian berbeda (selisih ujung bayangan).',
      stimulusInfo: [
        'Lampu pada dinding $(x = 0,\\; y = 4\\text{ m})$.',
        'Jarak alas patung dari dinding: $d = 2\\text{ m}$.',
        'Tinggi dasar patung (puncak alas): $y_1 = 1\\text{ m}$.',
        'Tinggi puncak patung: $y_2 = 1 + 1{,}5 = 2{,}5\\text{ m}$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Cari posisi bayangan dasar patung ($x_1$)',
          detail: 'Dari kesebangunan sinar lampu yang melewati $(2, 1)$ hingga mengenai lantai ($y = 0$):\n$$\\frac{x_1}{4} = \\frac{2}{4 - 1} = \\frac{2}{3} \\implies x_1 = \\frac{8}{3} = \\frac{16}{6}\\text{ m}$$',
        },
        {
          title: 'Langkah 2 — Cari posisi bayangan puncak patung ($x_2$)',
          detail: 'Dari sinar lampu yang melewati $(2, 2{,}5)$ hingga mengenai lantai ($y = 0$):\n$$\\frac{x_2}{4} = \\frac{2}{4 - 2{,}5} = \\frac{2}{1{,}5} = \\frac{4}{3} \\implies x_2 = \\frac{16}{3} = \\frac{32}{6}\\text{ m}$$',
        },
        {
          title: 'Langkah 3 — Kurangkan kedua posisi untuk panjang bayangan patung saja',
          detail: '$$\\text{Panjang bayangan} = x_2 - x_1 = \\frac{32}{6} - \\frac{16}{6} = \\frac{16}{6}\\text{ m}$$',
        },
      ],
      fastTrick: 'Rumus cepat posisi jatuhnya sinar dari lampu tinggi $H$ melewati titik $(d, y)$: $x = \\dfrac{d \\cdot H}{H - y}$. Substitusi $dH = 2 \\times 4 = 8$, maka bayangan patung $= \\frac{8}{4 - 2{,}5} - \\frac{8}{4 - 1} = \\frac{8}{1{,}5} - \\frac{8}{3} = \\frac{16}{3} - \\frac{8}{3} = \\frac{8}{3} = \\frac{16}{6}$.',
      wrongOptionsNote: 'Jangan salah menghitung $x_2 - d = \\frac{16}{3} - 2 = \\frac{10}{3}$ — itu panjang bayangan **alas dan patung gabungan**, padahal yang ditanya hanya bayangan **patung**.',
      commonMistakes: 'Mengira bayangan patung sama dengan panjang bayangan total puncak patung sampai dasar alas (lupa mengurangkan bayangan alasnya).',
      speechText:
        'Kunci jawaban C, 16 per 6 meter. Bayangan dasar patung pada tinggi 1 meter jatuh di jarak 2 kali 4 dibagi 4 kurang 1 sama dengan 8 per 3 meter atau 16 per 6 meter dari dinding. Bayangan puncak patung pada tinggi 2,5 meter jatuh di jarak 2 kali 4 dibagi 4 kurang 2,5 sama dengan 16 per 3 meter atau 32 per 6 meter dari dinding. Panjang bayangan patung saja adalah 32 per 6 dikurangi 16 per 6 sama dengan 16 per 6 meter.',
    },
  },

  // ===================== TEKS 4 (Soal 13 - 16) =====================
  {
    id: 13,
    groupId: 'teks-4',
    topic: 'Membaca Grafik & Stok Kumulatif',
    prompt: 'Dari diagram di atas, stok gula yang terbanyak terjadi pada hari.....',
    speechText:
      'Soal nomor 13. Dari diagram di atas, stok gula yang terbanyak terjadi pada hari. Pilihan A: Senin. Pilihan B: Selasa. Pilihan C: Rabu. Pilihan D: Sabtu. Pilihan E: Minggu.',
    options: [
      { key: 'A', text: 'Senin', speechText: 'Senin' },
      { key: 'B', text: 'Selasa', speechText: 'Selasa' },
      { key: 'C', text: 'Rabu', speechText: 'Rabu' },
      { key: 'D', text: 'Sabtu', speechText: 'Sabtu' },
      { key: 'E', text: 'Minggu', speechText: 'Minggu' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.15, b: -0.25, level: 'Mudah' },
    solution: {
      answerKey: 'C',
      mainConcept: 'Menghitung stok kumulatif harian: $\\text{Stok}_t = \\text{Stok}_{t-1} + \\text{Pasokan}_t - \\text{Terjual}_t$.',
      stimulusInfo: [
        'Senin: Pasokan $8$, Terjual $4$ (selisih $+4$).',
        'Selasa: Pasokan $14$, Terjual $12$ (selisih $+2$).',
        'Rabu: Pasokan $9$, Terjual $8$ (selisih $+1$).',
        'Kamis: Pasokan $10$, Terjual $12$ (selisih $-2$).',
        'Jumat: Pasokan $8$, Terjual $8$ (selisih $0$).',
        'Sabtu: Pasokan $10$, Terjual $14$ (selisih $-4$).',
        'Minggu: Pasokan $11$, Terjual $12$ (selisih $-1$).',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung stok kumulatif tiap akhir hari',
          detail: 'Dengan asumsi stok awal sebelum Senin adalah $0$:\n- Senin: $0 + 8 - 4 = 4$ kuintal\n- Selasa: $4 + 14 - 12 = 6$ kuintal\n- **Rabu: $6 + 9 - 8 = 7$ kuintal**\n- Kamis: $7 + 10 - 12 = 5$ kuintal\n- Jumat: $5 + 8 - 8 = 5$ kuintal\n- Sabtu: $5 + 10 - 14 = 1$ kuintal\n- Minggu: $1 + 11 - 12 = 0$ kuintal',
        },
        {
          title: 'Langkah 2 — Bandingkan nilai stok',
          detail: 'Nilai maksimum adalah $7$ kuintal yang terjadi pada hari **Rabu**.',
        },
      ],
      fastTrick: 'Selama garis biru (Pasokan) masih **di atas** garis merah (Terjual), stok terus bertambah! Garis biru berada di atas dari Senin hingga **Rabu**, lalu Kamis mulai turun. Jadi puncak stok pasti di hari **Rabu**!',
      wrongOptionsNote: 'Opsi A (Senin) hanya memiliki **selisih harian** terbesar ($+4$), bukan total stok. Opsi B (Selasa) hanya memiliki **pasokan harian** tertinggi ($14$).',
      commonMistakes: 'Menganggap stok = Pasokan $-$ Terjual per hari secara terpisah (mengabaikan sisa stok dari hari sebelumnya).',
      speechText:
        'Kunci jawaban C, Rabu. Stok bersifat kumulatif dari hari ke hari. Akhir Senin stok 4 kuintal, Selasa naik 2 menjadi 6 kuintal, Rabu naik 1 menjadi 7 kuintal, Kamis turun 2 menjadi 5 kuintal, Jumat tetap 5, Sabtu turun 4 menjadi 1, dan Minggu turun 1 menjadi 0. Cara cepatnya, selama garis pasokan di atas garis terjual stok terus bertambah, dan titik terakhir sebelum turun adalah hari Rabu.',
    },
  },
  {
    id: 14,
    groupId: 'teks-4',
    topic: 'Evaluasi Data Grafik & Rata-Rata',
    prompt: 'Pilihlah jawaban pada kolom di sebelah kanan pernyataan yang sesuai dengan jawaban.',
    speechText:
      'Soal nomor 14. Pilihlah jawaban Ya atau Tidak untuk setiap pernyataan berikut. Pernyataan 1: Jumlah stok terbanyak dalam toko pada Minggu itu adalah 7 kuintal. Pernyataan 2: Stok gula dalam satu minggu sebanyak 6 kuintal terjadi pada hari Rabu dan Minggu. Pernyataan 3: Rata-rata stok gula per hari dalam waktu satu minggu adalah 4 kuintal. Pilihan A: Ya, Ya, Tidak. Pilihan B: Ya, Tidak, Ya. Pilihan C: Tidak, Ya, Ya. Pilihan D: Tidak, Ya, Tidak. Pilihan E: Tidak, Tidak, Ya.',
    statementTable: [
      { statement: 'Jumlah stok terbanyak dalam toko pada Minggu itu adalah 7 kuintal.', expected: 'Ya' },
      { statement: 'Stok gula dalam satu minggu sebanyak 6 kuintal terjadi pada hari Rabu dan Minggu.', expected: 'Tidak' },
      { statement: 'Rata-rata stok gula per hari dalam waktu satu minggu adalah 4 kuintal.', expected: 'Ya' },
    ],
    options: [
      { key: 'A', text: 'Ya – Ya – Tidak', speechText: 'Ya, Ya, Tidak' },
      { key: 'B', text: 'Ya – Tidak – Ya', speechText: 'Ya, Tidak, Ya' },
      { key: 'C', text: 'Tidak – Ya – Ya', speechText: 'Tidak, Ya, Ya' },
      { key: 'D', text: 'Tidak – Ya – Tidak', speechText: 'Tidak, Ya, Tidak' },
      { key: 'E', text: 'Tidak – Tidak – Ya', speechText: 'Tidak, Tidak, Ya' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.25, b: 0.35, level: 'Sedang' },
    solution: {
      answerKey: 'B',
      mainConcept: 'Analisis tabel stok kumulatif dan perhitungan rata-rata (mean).',
      stimulusInfo: [
        'Stok harian (kuintal): Senin $= 4$, Selasa $= 6$, Rabu $= 7$, Kamis $= 5$, Jumat $= 5$, Sabtu $= 1$, Minggu $= 0$.',
      ],
      formalSteps: [
        {
          title: 'Pernyataan 1 — Stok terbanyak pada minggu itu adalah 7 kuintal',
          detail: 'Nilai stok tertinggi adalah $7$ kuintal (pada hari Rabu). Jadi pernyataan ini **Ya** (benar).',
        },
        {
          title: 'Pernyataan 2 — Stok 6 kuintal terjadi pada hari Rabu dan Minggu',
          detail: 'Stok $6$ kuintal terjadi pada hari **Selasa**. Pada hari Rabu stoknya $7$ kuintal dan hari Minggu $0$ kuintal. Jadi pernyataan ini **Tidak** (salah).',
        },
        {
          title: 'Pernyataan 3 — Rata-rata stok per hari adalah 4 kuintal',
          detail: '$$\\bar{x} = \\frac{4 + 6 + 7 + 5 + 5 + 1 + 0}{7} = \\frac{28}{7} = 4\\text{ kuintal}$$ Jadi pernyataan ini **Ya** (benar).',
        },
      ],
      fastTrick: 'Setelah memperoleh urutan stok $(4, 6, 7, 5, 5, 1, 0)$, langsung jumlahkan: $(4+6) + (7+1) + (5+5) + 0 = 10 + 8 + 10 = 28$, bagi $7$ pas hasilnya $4$!',
      wrongOptionsNote: 'Opsi E terjadi jika siswa salah menafsirkan kata "Minggu itu" sebagai hari Minggu (stok $0$), padahal yang dimaksud adalah pekan/minggu tersebut.',
      commonMistakes: 'Menghitung rata-rata dari pasokan ($70/7 = 10$) alih-alih rata-rata dari **stok** harian ($28/7 = 4$).',
      editorialNote: 'Pada naskah PDF asli, tertulis "pada Minggu itu" dengan huruf M kapital. Dalam konteks soal, ini merujuk pada pekan/minggu tersebut (bukan hari Minggu), sehingga pernyataan pertama bernilai Ya.',
      speechText:
        'Kunci jawaban B, Ya, Tidak, Ya. Pernyataan pertama benar karena stok terbanyak dalam pekan itu memang 7 kuintal pada hari Rabu. Catatan: kata Minggu di naskah PDF merujuk pada pekan tersebut, bukan hari Minggu. Pernyataan kedua salah karena stok 6 kuintal hanya terjadi pada hari Selasa, bukan Rabu dan Minggu. Pernyataan ketiga benar karena rata-rata dari 4, 6, 7, 5, 5, 1, dan 0 adalah 28 dibagi 7 sama dengan 4 kuintal.',
    },
  },
  {
    id: 15,
    groupId: 'teks-4',
    topic: 'Aritmetika Sosial & Persentase',
    prompt: 'Berdasarkan pengalaman, biaya operasional akan tercukupi jika sudah terjual $40\\%$ dalam minggu itu. Jika $1$ kuintal gula dijual dengan harga $\\text{Rp }150.000{,}00$, keuntungan pedagang dalam minggu itu adalah.....juta rupiah.',
    speechText:
      'Soal nomor 15. Berdasarkan pengalaman, biaya operasional akan tercukupi jika sudah terjual 40 persen dalam minggu itu. Jika 1 kuintal gula dijual dengan harga 150.000 rupiah, keuntungan pedagang dalam minggu itu adalah berapa juta rupiah. Pilihan A: 3,15. Pilihan B: 4,20. Pilihan C: 5,25. Pilihan D: 6,30. Pilihan E: 7,35.',
    options: [
      { key: 'A', text: '3,15', speechText: '3,15' },
      { key: 'B', text: '4,20', speechText: '4,20' },
      { key: 'C', text: '5,25', speechText: '5,25' },
      { key: 'D', text: '6,30', speechText: '6,30' },
      { key: 'E', text: '7,35', speechText: '7,35' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.0, b: -0.5, level: 'Mudah' },
    solution: {
      answerKey: 'D',
      mainConcept: 'Persentase keuntungan dari total omzet penjualan mingguan.',
      stimulusInfo: [
        'Total gula terjual dalam 1 minggu: $4 + 12 + 8 + 12 + 8 + 14 + 12 = 70$ kuintal.',
        'Harga jual = $\\text{Rp }150.000$ per kuintal.',
        'Biaya operasional = $40\\%$ dari penjualan $\\implies$ keuntungan = $60\\%$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung total gula terjual',
          detail: '$$4 + 12 + 8 + 12 + 8 + 14 + 12 = 70\\text{ kuintal}$$',
        },
        {
          title: 'Langkah 2 — Hitung total pendapatan (omzet)',
          detail: '$$\\text{Omzet} = 70 \\times \\text{Rp }150.000 = \\text{Rp }10.500.000 = 10{,}5\\text{ juta rupiah}$$',
        },
        {
          title: 'Langkah 3 — Hitung keuntungan ($100\\% - 40\\% = 60\\%$)',
          detail: '$$\\text{Untung} = 60\\% \\times 10{,}5\\text{ juta} = 0{,}6 \\times 10{,}5 = 6{,}30\\text{ juta rupiah}$$',
        },
      ],
      fastTrick: 'Langsung kalikan $60\\%$ ke jumlah kuintal: $0{,}6 \\times 70 = 42$ kuintal. Lalu $42 \\times 0{,}15\\text{ juta} = 42 \\times \\frac{3}{20} = 6{,}30\\text{ juta rupiah}$!',
      wrongOptionsNote: 'Opsi B ($4{,}20$ juta) adalah **biaya operasionalnya** ($40\\%$ dari $10{,}5$ juta), bukan keuntungannya!',
      commonMistakes: 'Salah menghitung $40\\%$ alih-alih $60\\%$, atau salah membaca salah satu titik pada garis merah (Terjual).',
      speechText:
        'Kunci jawaban D, 6,30 juta rupiah. Total gula terjual selama satu minggu adalah 4 tambah 12 tambah 8 tambah 12 tambah 8 tambah 14 tambah 12 sama dengan 70 kuintal. Dengan harga 150 ribu per kuintal, omzetnya 10,5 juta rupiah. Karena biaya operasional tercukupi 40 persen, keuntungannya adalah 60 persen dikali 10,5 juta sama dengan 6,30 juta rupiah.',
    },
  },
  {
    id: 16,
    groupId: 'teks-4',
    topic: 'Simpangan Baku & Batas Aman Stok',
    prompt: 'Berdasarkan pengalaman pedagang, stok akan aman dalam satu hari jika lebih dari rata-rata stok ditambah $\\frac{1}{4}$ simpangan baku. Pedagang merasa kurang aman untuk berjualan pada hari.....',
    speechText:
      'Soal nomor 16. Berdasarkan pengalaman pedagang, stok akan aman dalam satu hari jika lebih dari rata-rata stok ditambah seperempat simpangan baku. Pedagang merasa kurang aman untuk berjualan pada hari. Pilihan A: Senin, Selasa, Rabu. Pilihan B: Selasa, Rabu, Kamis. Pilihan C: Rabu, Kamis, Jumat. Pilihan D: Senin, Sabtu, Minggu. Pilihan E: Rabu, Jumat, Minggu.',
    options: [
      { key: 'A', text: 'Senin, selasa , Rabu', speechText: 'Senin, Selasa, Rabu' },
      { key: 'B', text: 'Selasa, Rabu, Kamis', speechText: 'Selasa, Rabu, Kamis' },
      { key: 'C', text: 'Rabu, Kamis, Jumat', speechText: 'Rabu, Kamis, Jumat' },
      { key: 'D', text: 'Senin, Sabtu, Minggu', speechText: 'Senin, Sabtu, Minggu' },
      { key: 'E', text: 'Rabu, Jumat, Minggu', speechText: 'Rabu, Jumat, Minggu' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.4, b: 0.65, level: 'Sulit' },
    solution: {
      answerKey: 'D',
      mainConcept: 'Rata-rata, ragam (varians), simpangan baku, dan perbandingan ambang batas data.',
      stimulusInfo: [
        'Stok harian: Senin $= 4$, Selasa $= 6$, Rabu $= 7$, Kamis $= 5$, Jumat $= 5$, Sabtu $= 1$, Minggu $= 0$.',
        'Rata-rata stok: $\\bar{x} = 4$ kuintal.',
        'Syarat aman: $\\text{stok} > \\bar{x} + \\frac{1}{4}\\sigma$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung ragam ($\\sigma^2$) dan simpangan baku ($\\sigma$)',
          detail: '$$\\sigma^2 = \\frac{(4-4)^2+(6-4)^2+(7-4)^2+(5-4)^2+(5-4)^2+(1-4)^2+(0-4)^2}{7}$$ $$= \\frac{0+4+9+1+1+9+16}{7} = \\frac{40}{7} \\approx 5{,}714$$ $$\\sigma = \\sqrt{\\frac{40}{7}} \\approx 2{,}39$$',
        },
        {
          title: 'Langkah 2 — Tentukan batas aman stok',
          detail: '$$\\text{Batas aman} = 4 + \\frac{1}{4}(2{,}39) \\approx 4 + 0{,}60 = 4{,}60\\text{ kuintal}$$',
        },
        {
          title: 'Langkah 3 — Tentukan hari yang kurang aman ($\\text{stok} \\le 4{,}60$)',
          detail: '- Aman ($> 4{,}60$): Selasa ($6$), Rabu ($7$), Kamis ($5$), Jumat ($5$).\n- **Kurang aman ($\\le 4{,}60$): Senin ($4$), Sabtu ($1$), Minggu ($0$).**',
        },
      ],
      fastTrick: 'Tak usah hitung akar simpangan baku! Karena $\\frac{1}{4}\\sigma$ pasti positif dan kecil ($< 1$), batas aman berada di antara $4$ dan $5$. Jadi semua hari dengan stok $\\le 4$ langsung masuk kategori kurang aman: **Senin ($4$), Sabtu ($1$), Minggu ($0$)**!',
      wrongOptionsNote: 'Bahkan jika memakai simpangan baku sampel ($s = \\sqrt{40/6} \\approx 2{,}58$), batas amannya $\\approx 4{,}65$ — tetap menghasilkan 3 hari yang persis sama: Senin, Sabtu, dan Minggu.',
      commonMistakes: 'Menghabiskan waktu menghitung akar $\\sqrt{40/7}$ hingga banyak angka desimal. Cukup analisis logis bahwa tiga hari dengan stok **terendah** pasti kurang aman!',
      speechText:
        'Kunci jawaban D, Senin, Sabtu, Minggu. Data stok harian adalah 4, 6, 7, 5, 5, 1, dan 0 dengan rata-rata 4. Ragamnya 40 per 7 sekitar 5,71, sehingga simpangan bakunya sekitar 2,39. Batas amannya adalah 4 ditambah seperempat kali 2,39 sama dengan 4,60 kuintal. Hari dengan stok di bawah 4,60 kuintal adalah Senin 4, Sabtu 1, dan Minggu 0. Cara cepatnya, langsung pilih 3 hari dengan stok paling kecil yaitu Senin, Sabtu, dan Minggu.',
    },
  },

  // ===================== TEKS 5 (Soal 17 - 20) =====================
  {
    id: 17,
    groupId: 'teks-5',
    topic: 'Fungsi Linear & Konversi Satuan Luas',
    prompt: 'Jika $f$ adalah fungsi yang menyatakan luas sawah (dalam $\\text{hm}^2$), $f(x) = \\dots$',
    speechText:
      'Soal nomor 17. Jika f adalah fungsi yang menyatakan luas sawah dalam hektometer persegi, maka f x sama dengan. Pilihan A: 36x. Pilihan B: 3,6x. Pilihan C: 0,36x. Pilihan D: 0,0036x. Pilihan E: 0,000036x.',
    options: [
      { key: 'A', text: '$36x$', speechText: '36x' },
      { key: 'B', text: '$3{,}6x$', speechText: '3,6x' },
      { key: 'C', text: '$0{,}36x$', speechText: '0,36x' },
      { key: 'D', text: '$0{,}0036x$', speechText: '0,0036x' },
      { key: 'E', text: '$0{,}000036x$', speechText: '0,000036x' },
    ],
    correctAnswer: 'D',
    irt: { a: 0.9, b: -0.85, level: 'Mudah' },
    solution: {
      answerKey: 'D',
      mainConcept: 'Pemodelan fungsi luas dan konversi satuan luas ($\\text{m}^2 \\to \\text{hm}^2$).',
      stimulusInfo: [
        'Terdapat $x$ petak kecil lahan.',
        'Ukuran tiap petak = $6 \\times 6\\text{ m}^2 = 36\\text{ m}^2$.',
        'Satuan yang diminta: $\\text{hm}^2$ (hektometer persegi / hektare).',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung luas total dalam $\\text{m}^2$',
          detail: '$$L = x \\times (6 \\times 6) = 36x\\text{ m}^2$$',
        },
        {
          title: 'Langkah 2 — Konversi dari $\\text{m}^2$ ke $\\text{hm}^2$',
          detail: 'Tangga satuan: $\\text{m}^2 \\to \\text{dam}^2 \\to \\text{hm}^2$ (naik $2$ tangga). Setiap naik $1$ tangga luas dibagi $100$, maka naik $2$ tangga dibagi $100^2 = 10.000$.',
        },
        {
          title: 'Langkah 3 — Tuliskan fungsi $f(x)$',
          detail: '$$f(x) = \\frac{36x}{10.000} = 0{,}0036x\\text{ hm}^2$$',
        },
      ],
      fastTrick: 'Ingat $1\\text{ hm}^2 = 1\\text{ hektare} = 10.000\\text{ m}^2$. Geser koma ke kiri **4 tempat** dari $36$: $36 \\to 0{,}0036$.',
      wrongOptionsNote: 'Opsi C ($0{,}36x$) hanya dibagi $100$ (satuan $\\text{dam}^2$/are). Opsi E ($0{,}000036x$) dibagi $1.000.000$ (satuan $\\text{km}^2$).',
      commonMistakes: 'Menukar faktor konversi panjang ($100$) dengan luas ($100^2 = 10.000$).',
      speechText:
        'Kunci jawaban D, 0,0036 x. Luas satu petak adalah 6 kali 6 sama dengan 36 meter persegi. Untuk x petak luasnya 36 x meter persegi. Karena 1 hektometer persegi sama dengan 10.000 meter persegi, bagi 36 x dengan 10.000, hasilnya 0,0036 x.',
    },
  },
  {
    id: 18,
    groupId: 'teks-5',
    topic: 'Dimensi Persegi Panjang',
    prompt: 'Jika jumlah petak kecil sebanyak $36$ petak dan panjang sisi depan sawah $12\\text{ m}$, Panjang sisi samping sawah adalah ....m',
    speechText:
      'Soal nomor 18. Jika jumlah petak kecil sebanyak 36 petak dan panjang sisi depan sawah 12 meter, panjang sisi samping sawah adalah berapa meter. Pilihan A: 72. Pilihan B: 78. Pilihan C: 90. Pilihan D: 96. Pilihan E: 108.',
    options: [
      { key: 'A', text: '72', speechText: '72' },
      { key: 'B', text: '78', speechText: '78' },
      { key: 'C', text: '90', speechText: '90' },
      { key: 'D', text: '96', speechText: '96' },
      { key: 'E', text: '108', speechText: '108' },
    ],
    correctAnswer: 'E',
    irt: { a: 0.85, b: -1.1, level: 'Mudah' },
    solution: {
      answerKey: 'E',
      mainConcept: 'Pembagian luas persegi panjang dengan panjang sisinya.',
      stimulusInfo: [
        'Terdapat $36$ petak kecil, masing-masing berukuran $6 \\times 6\\text{ m}^2$.',
        'Panjang sisi depan sawah = $12\\text{ m}$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung banyak petak pada sisi depan',
          detail: '$$\\text{Banyak baris/kolom depan} = \\frac{12\\text{ m}}{6\\text{ m}} = 2\\text{ petak}$$',
        },
        {
          title: 'Langkah 2 — Hitung banyak petak ke samping (belakang)',
          detail: '$$\\text{Banyak petak samping} = \\frac{36}{2} = 18\\text{ petak}$$',
        },
        {
          title: 'Langkah 3 — Kalikan dengan sisi petak ($6\\text{ m}$)',
          detail: '$$\\text{Panjang sisi samping} = 18 \\times 6\\text{ m} = 108\\text{ m}$$',
        },
      ],
      fastTrick: 'Pakai luas total: $36 \\times 36 = 12 \\times p \\implies p = \\frac{36}{12} \\times 36 = 3 \\times 36 = 108\\text{ m}$!',
      wrongOptionsNote: 'Tidak perlu terkecoh angka genap lainnya — karena $36/12 = 3$, jawabannya pasti $3 \\times 36 = 108$.',
      commonMistakes: 'Lupa mengalikan $18$ petak dengan ukuran sisi petak ($6\\text{ m}$), atau salah membagi $36$ dengan $12$ tanpa memperhitungkan ukuran petak.',
      speechText:
        'Kunci jawaban E, 108 meter. Sisi depan 12 meter terdiri dari 12 dibagi 6 sama dengan 2 petak. Karena total ada 36 petak, ke arah samping terdapat 36 dibagi 2 sama dengan 18 petak. Panjang sisi sampingnya adalah 18 kali 6 sama dengan 108 meter.',
    },
  },
  {
    id: 19,
    groupId: 'teks-5',
    topic: 'Geometri Terapan & Jarak Celah',
    prompt: 'Untuk keperluan pengairan tanaman, sawah dilengkapi parit yang letaknya diantara tiap tiap petak kecil. Jika terdapat dua baris petak sawah, masing masing terdiri atas $18$ petak dan lebar parit $0{,}5\\text{ m}$, luas sawah beserta parit yang ada di dalamnya adalah ...$\\text{m}^2$',
    speechText:
      'Soal nomor 19. Untuk keperluan pengairan tanaman, sawah dilengkapi parit yang letaknya di antara tiap-tiap petak kecil. Jika terdapat dua baris petak sawah, masing-masing terdiri atas 18 petak dan lebar parit 0,5 meter, luas sawah beserta parit yang ada di dalamnya adalah. Pilihan A: 1,25 kali 116,5. Pilihan B: 1,25 kali 115,5. Pilihan C: 12,5 kali 116,5. Pilihan D: 12,5 kali 112,5. Pilihan E: 12,5 kali 109,5.',
    options: [
      { key: 'A', text: '$1{,}25 \\times 116{,}5$', speechText: '1,25 kali 116,5' },
      { key: 'B', text: '$1{,}25 \\times 115{,}5$', speechText: '1,25 kali 115,5' },
      { key: 'C', text: '$12{,}5 \\times 116{,}5$', speechText: '12,5 kali 116,5' },
      { key: 'D', text: '$12{,}5 \\times 112{,}5$', speechText: '12,5 kali 112,5' },
      { key: 'E', text: '$12{,}5 \\times 109{,}5$', speechText: '12,5 kali 109,5' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.15, b: 0.05, level: 'Sedang' },
    solution: {
      answerKey: 'C',
      mainConcept: 'Menghitung banyak celah (parit) di antara $n$ benda berjajar adalah $(n - 1)$ celah.',
      stimulusInfo: [
        'Terdapat $2$ baris petak, masing-masing baris terdiri atas $18$ petak.',
        'Ukuran tiap petak = $6 \\times 6\\text{ m}^2$.',
        'Parit terletak **di antara** tiap-tiap petak kecil (tidak di luar keliling sawah), dengan lebar $0{,}5\\text{ m}$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung lebar total (sisi depan, $2$ petak)',
          detail: 'Di antara $2$ baris petak terdapat $2 - 1 = 1$ parit.\n$$\\text{Lebar} = (2 \\times 6) + (1 \\times 0{,}5) = 12 + 0{,}5 = 12{,}5\\text{ m}$$',
        },
        {
          title: 'Langkah 2 — Hitung panjang total (sisi samping, $18$ petak)',
          detail: 'Di antara $18$ petak terdapat $18 - 1 = 17$ parit.\n$$\\text{Panjang} = (18 \\times 6) + (17 \\times 0{,}5) = 108 + 8{,}5 = 116{,}5\\text{ m}$$',
        },
        {
          title: 'Langkah 3 — Tuliskan luas total sawah beserta parit',
          detail: '$$\\text{Luas} = 12{,}5 \\times 116{,}5\\text{ m}^2$$',
        },
      ],
      fastTrick: 'Rumus jumlah parit dalam: selalu **$n - 1$**. Jadi $18$ petak punya $17$ celah $\\implies 17 \\times 0{,}5 = 8{,}5\\text{ m}$, ditambah $108\\text{ m} = 116{,}5\\text{ m}$. Lebar $2$ petak punya $1$ celah $\\implies 12 + 0{,}5 = 12{,}5\\text{ m}$.',
      wrongOptionsNote: 'Opsi A dan B salah koma ($1{,}25$ padahal $2 \\times 6 = 12$). Opsi D dan E salah menghitung jumlah parit memanjang.',
      commonMistakes: 'Menganggap ada $18$ parit (atau $19$ parit termasuk di pinggir luar). Perhatikan kalimat soal: "parit yang letaknya **diantara** tiap tiap petak kecil" dan "parit yang ada **di dalamnya**".',
      speechText:
        'Kunci jawaban C, 12,5 kali 116,5 meter persegi. Untuk 2 baris petak terdapat 1 parit di antaranya, jadi lebarnya 2 kali 6 tambah 0,5 sama dengan 12,5 meter. Untuk 18 petak memanjang terdapat 17 parit di antaranya, jadi panjangnya 18 kali 6 tambah 17 kali 0,5 yaitu 108 tambah 8,5 sama dengan 116,5 meter. Maka luasnya 12,5 kali 116,5 meter persegi.',
    },
  },
  {
    id: 20,
    groupId: 'teks-5',
    topic: 'Aritmetika Terapan Biaya & Luas',
    prompt: 'Petak petak kecil pada sawah ditanami padi. Biaya pemeliharaan tanaman padi tersebut, mulai dari tanam sampai panen, sebesar $\\text{Rp}650.000{,}00$ per petak. Jika biaya pemeliharaan padi seluruhnya sebesar $\\text{Rp}26.000.000{,}00$ luas sawah yang ditanami padi ....$\\text{m}^2$',
    speechText:
      'Soal nomor 20. Petak-petak kecil pada sawah ditanami padi. Biaya pemeliharaan tanaman padi tersebut, mulai dari tanam sampai panen, sebesar 650.000 rupiah per petak. Jika biaya pemeliharaan padi seluruhnya sebesar 26.000.000 rupiah, luas sawah yang ditanami padi adalah berapa meter persegi. Pilihan A: 1.340. Pilihan B: 1.440. Pilihan C: 1.460. Pilihan D: 1.540. Pilihan E: 1.560.',
    options: [
      { key: 'A', text: '1.340', speechText: '1.340' },
      { key: 'B', text: '1.440', speechText: '1.440' },
      { key: 'C', text: '1.460', speechText: '1.460' },
      { key: 'D', text: '1.540', speechText: '1.540' },
      { key: 'E', text: '1.560', speechText: '1.560' },
    ],
    correctAnswer: 'B',
    irt: { a: 0.9, b: -0.75, level: 'Mudah' },
    solution: {
      answerKey: 'B',
      mainConcept: 'Perbandingan senilai antara total biaya, banyak petak, dan luas total lahan.',
      stimulusInfo: [
        'Biaya pemeliharaan per petak = $\\text{Rp }650.000$.',
        'Total biaya pemeliharaan = $\\text{Rp }26.000.000$.',
        'Luas $1$ petak = $6 \\times 6 = 36\\text{ m}^2$.',
      ],
      formalSteps: [
        {
          title: 'Langkah 1 — Hitung banyak petak sawah yang ditanami padi',
          detail: '$$\\text{Banyak petak} = \\frac{26.000.000}{650.000} = \\frac{2.600}{65} = 40\\text{ petak}$$',
        },
        {
          title: 'Langkah 2 — Hitung luas total lahan',
          detail: '$$\\text{Luas} = 40 \\times 36\\text{ m}^2 = 1.440\\text{ m}^2$$',
        },
      ],
      fastTrick: 'Coret empat nol: $2.600 / 65$. Ingat $260 / 65 = 4$ (karena $65 \\times 2 = 130$, $130 \\times 2 = 260$), jadi hasilnya langsung $40$ petak! Kalikan $40 \\times 36 = 1.440\\text{ m}^2$.',
      wrongOptionsNote: 'Opsi E ($1.560$) atau A ($1.340$) terjadi akibat salah mengalikan $4 \\times 36$ (seharusnya $144$, bukan $156$ atau $134$).',
      commonMistakes: 'Menggunakan jumlah petak $36$ dari soal nomor 18 padahal soal nomor 20 berdiri sendiri terhadap stimulus umum (banyak petak ditentukan oleh biaya Rp26.000.000).',
      speechText:
        'Kunci jawaban B, 1.440 meter persegi. Jumlah petak yang ditanami adalah 26 juta dibagi 650 ribu sama dengan 40 petak. Karena luas satu petak adalah 6 kali 6 sama dengan 36 meter persegi, maka luas sawah yang ditanami padi adalah 40 kali 36 sama dengan 1.440 meter persegi.',
    },
  },
];

export function getQuestionsByGroup(groupId: string): Question[] {
  return QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getQuestionById(id: number): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function getGroupIndexForQuestion(questionId: number): number {
  return STIMULUS_GROUPS.findIndex((g) => g.questionIds.includes(questionId));
}
