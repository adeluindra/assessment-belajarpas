import { LearningStyle } from "@/types/quiz";

export interface StyleInfo {
  label: string;
  emoji: string;
  description: string;
  tips: string[];
  barClass: string;
}

export const styleInfo: Record<LearningStyle, StyleInfo> = {
  visual: {
    label: "Visual",
    emoji: "👁️",
    description:
      "Kamu cenderung lebih mudah memahami materi lewat gambar, diagram, warna, dan catatan tertulis yang tersusun rapi.",
    tips: [
      "Ubah materi menjadi mind map, diagram, atau infografis sederhana.",
      "Gunakan stabilo atau kode warna berbeda untuk konsep, definisi, dan contoh.",
      "Tonton video penjelasan atau cari ilustrasi untuk topik yang sulit.",
      "Buat ringkasan satu halaman berisi poin utama dan taruh di tempat yang sering kamu lihat.",
    ],
    barClass: "bg-blue-600",
  },
  auditory: {
    label: "Auditori",
    emoji: "🎧",
    description:
      "Kamu cenderung lebih mudah memahami materi lewat mendengarkan penjelasan, berdiskusi, dan mengucapkan kembali apa yang dipelajari.",
    tips: [
      "Diskusikan materi dengan teman atau kelompok belajar.",
      "Jelaskan materi dengan suara keras seolah-olah sedang mengajar orang lain.",
      "Rekam ringkasan dengan suaramu lalu dengarkan kembali saat senggang.",
      "Manfaatkan podcast, rekaman kuliah, atau video penjelasan berbasis audio.",
    ],
    barClass: "bg-indigo-600",
  },
  kinesthetic: {
    label: "Kinestetik",
    emoji: "🛠️",
    description:
      "Kamu cenderung lebih mudah memahami materi lewat praktik langsung, percobaan, dan pengalaman nyata.",
    tips: [
      "Kerjakan latihan soal dan studi kasus sebanyak mungkin, bukan hanya membaca.",
      "Praktikkan langsung, misalnya mencoba fitur aplikasi atau membuat proyek kecil.",
      "Belajar sambil bergerak, misalnya berjalan sambil mengulang materi atau memakai kartu belajar.",
      "Pecah sesi belajar menjadi blok pendek dengan jeda aktif agar tetap fokus.",
    ],
    barClass: "bg-violet-600",
  },
};