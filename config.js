/**
 * =====================================================================
 *  KONFIGURASI UNDANGAN PERNIKAHAN — TEMA 3D MOTION MAROON (M16)
 * =====================================================================
 *  Semua teks, nama mempelai, tanggal, lokasi, rekening bank, foto,
 *  cerita cinta, galeri, dan musik dapat diedit dengan mudah di file ini
 *  ATAU langsung melalui tombol Edit (ikon gerigi) di pojok kiri bawah
 *  saat undangan dibuka di browser.
 *
 *  Tips:
 *  - Gunakan parameter URL ?to=Nama+Tamu untuk menampilkan nama tamu
 *    secara otomatis (contoh: index.html?to=Budi+Santoso).
 *  - Setelah selesai mengedit via panel browser, Anda dapat menekan
 *    "Unduh config.js" untuk menyimpan perubahan secara permanen.
 */

window.WEDDING_CONFIG = {
  // Pengaturan Umum & Tema Warna
  theme: {
    primaryMaroon: "#550000",
    secondaryMaroon: "#820000",
    crimsonAccent: "#C20000",
    blushBg: "#F1E2E2",
    creamSurface: "#FAF8F8",
    textDark: "#333333",
    authorGold: "#88775D",
    sageGreen: "#85A57A",
  },

  meta: {
    title: "The Wedding Of Putri & Andika — 28 Desember 2027",
    description:
      "Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan Putri & Andika.",
    hashtag: "#PutriAndika2027",
  },

  // Pengaturan Cover & Hero
  cover: {
    subtitle: "The Wedding Of",
    coupleTitle: "PUTRI & ANDIKA",
    dateDisplay: "28 . 12 . 2027",
    greetingLabel: "Kepada Yth.",
    recipientSublabel: "Bapak/Ibu/Saudara/i",
    defaultGuestName: "Tamu Undangan",
    disclaimer:
      "*Mohon maaf jika ada kesalahan dalam penulisan nama / gelar.",
    buttonText: "Buka Undangan",
    coverPhoto: "assets/couple-cover.jpg",
  },

  // Musik Latar
  // Biarkan audioUrl kosong ("") untuk memakai alunan piano lembut otomatis,
  // atau isi dengan path file MP3 Anda (contoh: "assets/musik.mp3").
  music: {
    audioUrl: "",
    autoPlay: true,
    volume: 0.45,
  },

  // Bagian Ayat / Quote
  quote: {
    monogramLeft: "P",
    monogramRight: "A",
    text:
      "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    source: "Q.S Ar-Rum : 21",
    slides: [
      "assets/couple-cover.jpg",
      "assets/gallery-forest.jpg",
      "assets/couple-closeup.jpg",
    ],
  },

  // Profil Kedua Mempelai
  couple: {
    sectionTitle: "Kedua Mempelai",
    salam: "Assalamu’alaikum Warahmatullahi Wabarakatuh",
    intro:
      "Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi pernikahan kami.",
    bride: {
      nickname: "Putri",
      fullName: "Putri Cantika Sari",
      childOrder: "Putri Pertama dari",
      parents: "Bapak Abdul Rozak dan Ibu Adelia Marni",
      instagramHandle: "putri.cantika",
      instagramUrl: "https://www.instagram.com/",
      photo: "assets/bride.jpg",
    },
    groom: {
      nickname: "Andika",
      fullName: "Putra Andika Pratama",
      childOrder: "Putra Pertama dari",
      parents: "Bapak Deni Bastian dan Ibu Aisha Dania",
      instagramHandle: "andika.pratama",
      instagramUrl: "https://www.instagram.com/",
      photo: "assets/groom.jpg",
    },
  },

  // Hitung Mundur (Save The Date)
  countdown: {
    title: "Save The Date",
    // Format ISO: YYYY-MM-DDTHH:mm:ss+07:00
    targetDate: "2027-12-28T08:00:00+07:00",
    buttonText: "Simpan Tanggal",
    calendarTitle: "The Wedding of Putri & Andika",
    calendarDetails:
      "Merupakan suatu kehormatan dan kebahagiaan bagi kami atas kehadiran Bapak/Ibu/Saudara/i di hari bahagia kami.",
    calendarLocation: "Menara 165, Jl. TB Simatupang, Jakarta Selatan",
    // Format UTC YYYYMMDDTHHmmssZ
    calendarStartUtc: "20271228T010000Z",
    calendarEndUtc: "20271228T060000Z",
    slides: [
      "assets/gallery-forest.jpg",
      "assets/forest-closeup.jpg",
      "assets/detail-hands.jpg",
    ],
  },

  // Rangkaian Acara
  events: [
    {
      id: "akad",
      title: "AKAD NIKAH",
      dayName: "Minggu",
      dateNumber: "28",
      monthYear: "DESEMBER 2027",
      time: "08:00 WIB",
      locationLabel: "Lokasi Acara",
      venueName: "Menara 165",
      venueAddress: "Jl. TB Simatupang Jakarta Selatan",
      mapsUrl: "https://maps.app.goo.gl/TsZCeupoF4p6bksT6",
      buttonText: "Google Maps",
    },
    {
      id: "resepsi",
      title: "RESEPSI",
      dayName: "Minggu",
      dateNumber: "28",
      monthYear: "DESEMBER 2027",
      time: "09:00 - 13:00 WIB",
      locationLabel: "Lokasi Acara",
      venueName: "Menara 165",
      venueAddress: "Jl. TB Simatupang Jakarta Selatan",
      mapsUrl: "https://maps.app.goo.gl/TsZCeupoF4p6bksT6",
      buttonText: "Google Maps",
    },
  ],

  // Dresscode
  dresscode: {
    title: "Dresscode",
    description:
      "Kami dengan hormat menganjurkan tamu kami untuk mengenakan warna-warna ini untuk hari istimewa kami.",
    colors: [
      { label: "Maroon", hex: "#550000" },
      { label: "Ivory", hex: "#FAF8F8" },
    ],
  },

  // Live Streaming
  liveStreaming: {
    title: "Live Streaming",
    description:
      "Temui kami secara virtual untuk menyaksikan acara pernikahan kami yang insyaaAllah akan disiarkan langsung melalui link dibawah ini.",
    buttonText: "Lihat Live Streaming",
    // Isi dengan URL YouTube Live / Instagram Live / Zoom Anda
    url: "",
    platformNote: "Siaran langsung akan dimulai pukul 08:00 WIB via YouTube Live.",
  },

  // Kisah Cinta (Love Story)
  loveStory: {
    title: "Love Story",
    items: [
      {
        date: "25 AGUSTUS 2023",
        text:
          "Pertemuan pertama kami bermula dari sebuah acara komunitas di Jakarta. Dari percakapan sederhana sore itu, kami mulai saling mengenal dan berbagi banyak cerita tentang impian masa depan.",
        photo: "assets/story-1.jpg",
      },
      {
        date: "03 JUNI 2024",
        text:
          "Seiring berjalannya waktu, kami semakin yakin bahwa Tuhan mempertemukan kami di waktu yang tepat. Bersama keluarga besar, kami memulai komitmen serius menuju jenjang yang lebih sakral.",
        photo: "assets/story-2.jpg",
      },
      {
        date: "29 DESEMBER 2025",
        text:
          "Alhamdulillah, lamaran berjalan hangat dan penuh haru. Dengan penuh rasa syukur, kami kini bersiap melangkah ke babak baru sebagai pasangan suami istri.",
        photo: "assets/story-3.jpg",
      },
    ],
  },

  // Video Prewedding (YouTube)
  video: {
    // Masukkan ID Video YouTube saja (contoh: "dQw4w9WgXcQ"), atau biarkan kosong
    // untuk menampilkan kartu pratinjau sinematik elegan.
    youtubeId: "",
    title: "PREWEDDING PUTRI & ANDIKA",
    caption: "Kisah Singkat Menuju Hari Bahagia",
    poster: "assets/forest-wide.jpg",
  },

  // Galeri Foto ("Our Moments")
  gallery: {
    title: "Our Moments",
    images: [
      { src: "assets/couple-cover.jpg", alt: "Potret Putri & Andika" },
      { src: "assets/gallery-forest.jpg", alt: "Prewedding Hutan Pinus" },
      { src: "assets/bride.jpg", alt: "Potret Mempelai Wanita" },
      { src: "assets/groom.jpg", alt: "Potret Mempelai Pria" },
      { src: "assets/detail-bouquet.jpg", alt: "Buket Bunga Peony Maroon" },
      { src: "assets/couple-closeup.jpg", alt: "Senyum Bahagia" },
      { src: "assets/detail-hands.jpg", alt: "Genggaman Tangan" },
      { src: "assets/forest-closeup.jpg", alt: "Langkah Bersama" },
      { src: "assets/forest-wide.jpg", alt: "Cahaya Pagi di Hutan Pinus" },
      { src: "assets/story-2.jpg", alt: "Momen Spesial" },
    ],
  },

  // Wedding Gift / Amplop Digital
  gift: {
    title: "Wedding Gift",
    description:
      "Doa Restu Anda merupakan karunia yang sangat berarti bagi kami. Dan jika memberi adalah ungkapan tanda kasih Anda, Anda dapat memberi kado secara cashless.",
    buttonText: "Klik di Sini",
    accounts: [
      {
        bank: "BCA",
        accountNumber: "123123123",
        holderName: "Putri Cantika Sari",
        type: "bank",
      },
      {
        bank: "BRI",
        accountNumber: "321321321",
        holderName: "Putra Andika Pratama",
        type: "bank",
      },
      {
        bank: "BNI",
        accountNumber: "123111222",
        holderName: "Putra Andika Pratama",
        type: "bank",
      },
      {
        bank: "Kado",
        accountNumber: "+6285150000715",
        holderName: "Putri / Putra",
        address: "Jl. Raya Cilandak KKO No.27 Jakarta Selatan",
        type: "gift",
      },
    ],
  },

  // Ucapan & RSVP
  wishes: {
    title: "Wishes",
    subtitle: "Berikan doa dan ucapan terbaik untuk kami.",
    namePlaceholder: "Nama",
    messagePlaceholder: "Ucapan",
    attendanceLabel: "Konfirmasi Kehadiran",
    presentText: "Hadir",
    absentText: "Tidak Hadir",
    submitText: "Kirim",
    initialMessages: [
      {
        id: "w1",
        name: "Rizky Pratama",
        message:
          "Selamat menempuh hidup baru untuk Putri dan Andika! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah serta diberkahi kebahagiaan selamanya.",
        attendance: "Hadir",
        createdAt: "2 jam yang lalu",
      },
      {
        id: "w2",
        name: "Nadia Rahma",
        message:
          "MasyaAllah, cantiknya undangannya! InsyaAllah aku hadir bersama keluarga ya. Lancar terus persiapannya sampai hari H!",
        attendance: "Hadir",
        createdAt: "5 jam yang lalu",
      },
      {
        id: "w3",
        name: "Fajar Hidayat",
        message:
          "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Mohon maaf belum bisa hadir langsung karena tugas luar kota, doa terbaik selalu menyertai.",
        attendance: "Tidak Hadir",
        createdAt: "1 hari yang lalu",
      },
      {
        id: "w4",
        name: "Siti Aisyah",
        message:
          "Selamat ya Putri & Andika! Semoga langgeng sampai kakek nenek dan selalu dipenuhi cinta serta keberkahan.",
        attendance: "Hadir",
        createdAt: "1 hari yang lalu",
      },
      {
        id: "w5",
        name: "Dimas Saputra",
        message:
          "Happy wedding bro Andika dan Putri! Siap hadir meramaikan resepsi di Menara 165.",
        attendance: "Hadir",
        createdAt: "2 hari yang lalu",
      },
    ],
  },

  // Bagian Penutup
  closing: {
    title: "Terima Kasih",
    message:
      "Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i, berkenan hadir dan memberikan do’a restu kepada kami.",
    salam: "Wassalamu’alaikum warahmatullahi wabarakatuh",
    familyLabel: "Kami Yang Berbahagia",
    coupleNames: "PUTRI & ANDIKA",
    slides: [
      "assets/couple-cover.jpg",
      "assets/gallery-forest.jpg",
      "assets/detail-bouquet.jpg",
    ],
  },

  // Footer
  footer: {
    brandName: "Undangan M16",
    contactLabel: "HUBUNGI KAMI",
    instagramUrl: "https://www.instagram.com/",
    whatsappUrl: "https://wa.me/6285150000715",
    tiktokUrl: "https://www.tiktok.com/",
  },
};
