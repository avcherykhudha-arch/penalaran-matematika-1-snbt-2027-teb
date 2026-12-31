/**
 * Unique humorous SNBT 2027 motivational quotes.
 * Each slide (Cover, Groups 1-5, Results) receives a distinct header quote
 * and a distinct footer quote so no quote repeats in a single session.
 */

export interface SlideQuotePair {
  header: string;
  footer: string;
}

export const SLIDE_QUOTES: Record<string, SlideQuotePair> = {
  cover: {
    header: 'SNBT 2027: yang dicari kampus impian, bukan alasan.',
    footer: 'Integral boleh sulit, menyerah jangan jadi variabel tetap.',
  },
  'teks-1': {
    header: 'Kalau peluang lulus terasa kecil, naikin usaha bukan ngeluhin ruang sampel.',
    footer: 'Kombinasi doa dan latihan tiap hari jauh lebih kuat dari sekadar nebak.',
  },
  'teks-2': {
    header: 'Deret boleh naik eksponensial, paniknya cukup turun logaritmik aja.',
    footer: 'Satu petak paham hari ini, besok satu soal SNBT beres tanpa drama.',
  },
  'teks-3': {
    header: 'Kalau x belum ketemu, jangan malah kehilangan arah.',
    footer: 'Bayangan meja aja punya skala pasti, masa target PTN kamu nggak punya?',
  },
  'teks-4': {
    header: 'Stok gula boleh turun di akhir minggu, stok semangat harus selalu surplus.',
    footer: 'Baca grafik itu kayak baca kode doi: teliti di titik potong, jangan asumsi.',
  },
  'teks-5': {
    header: 'Pelan-pelan asal tepat, bukan asal cepat.',
    footer: 'Luas sawah dihitung pakai meter persegi, perjuanganmu diukur dari konsistensi.',
  },
  results: {
    header: 'Skor hari ini adalah peta jalan, bukan batas akhir perjalananmu.',
    footer: 'Evaluasi yang jujur jauh lebih gacor daripada nilai bagus tapi lupa caranya.',
  },
};

export function getQuotesForSlide(slideKey: string): SlideQuotePair {
  return (
    SLIDE_QUOTES[slideKey] ?? {
      header: 'Matematika tidak membenci kamu, ia hanya suka diperiksa dua kali.',
      footer: 'Satu langkah logis lebih berharga daripada seribu tebakan buru-buru.',
    }
  );
}
