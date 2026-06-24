export type Lang = "id" | "en";

export const couple = {
  groom: {
    name: "Ardi Pratama",
    fullName: "Ardi Pratama, S.Kom.",
    parent: "Putra dari Bapak Hendra & Ibu Dewi",
    instagram: "@Ardipratama",
    photo: "/images/groom_pict.jpg",
  },
  bride: {
    name: "Putri Anggraini",
    fullName: "Putri Anggraini, S.E.",
    parent: "Putri dari Bapak Wahyu & Ibu Sari",
    instagram: "@putrianggraini",
    photo: "/images/bride.jpg",
  },
};

export const events = {
  akad: {
    name: { id: "Akad Nikah", en: "Akad Ceremony" },
    day: { id: "Sabtu", en: "Saturday" },
    date: "12 Juli 2025",
    time: "08.00 – 10.00 WIB",
    venue: "Masjid Al-Ikhlas",
    address: "Jl. Mawar No. 10, Jakarta Selatan",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v0",
    mapsLink: "https://maps.google.com/?q=Masjid+Al-Ikhlas+Jakarta+Selatan",
  },
  resepsi: {
    name: { id: "Resepsi Pernikahan", en: "Wedding Reception" },
    day: { id: "Sabtu", en: "Saturday" },
    date: "12 Juli 2025",
    time: "11.00 – 14.00 WIB",
    venue: "Gedung Serbaguna Indah",
    address: "Jl. Melati No. 25, Jakarta Selatan",
    mapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5!2d106.82!3d-6.21!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzYuMCJTIDEwNsKwNDknMTIuMCJF!5e0!3m2!1sen!2sid!4v0",
    mapsLink:
      "https://maps.google.com/?q=Gedung+Serbaguna+Indah+Jakarta+Selatan",
  },
};

// Wedding date for countdown (ISO 8601)
export const weddingDate = "2025-07-12T08:00:00+07:00";

export const openingQuote = {
  id: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu merasa nyaman kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
  en: "And of His signs is that He created for you mates from your own kind that you may find tranquility in them, and He placed between you affection and mercy.",
  source: "QS. Ar-Rum: 21",
};

export const loveStory = [
  {
    id: "2020-01-15",
    title: { id: "Pertama Bertemu", en: "First Meeting" },
    description: {
      id: "Pertemuan pertama kami di sebuah kafe kecil di Jakarta — obrolan biasa yang berujung pada perasaan yang luar biasa.",
      en: "Our first meeting at a small café in Jakarta — a simple conversation that turned into something extraordinary.",
    },
    photo: "/images/story-1.jpg",
  },
  {
    id: "2021-03-20",
    title: { id: "Mulai Berpacaran", en: "Started Dating" },
    description: {
      id: "Setelah setahun menjadi teman dekat, kami memutuskan untuk melangkah lebih jauh dan menjalin hubungan.",
      en: "After a year of close friendship, we decided to take the next step and begin our relationship.",
    },
    photo: "/images/story-2.jpg",
  },
  {
    id: "2022-12-25",
    title: { id: "Lamaran", en: "Engagement" },
    description: {
      id: "Hari yang paling berkesan — dia melamarku di bawah sinar bintang, dan jawabannya sudah pasti.",
      en: "The most memorable day — he proposed under the stars, and the answer was an obvious yes.",
    },
    photo: "/images/story-3.jpg",
  },
  {
    id: "2025-07-12",
    title: { id: "Hari Pernikahan", en: "Wedding Day" },
    description: {
      id: "Hari yang kami nantikan — awal dari babak baru kehidupan bersama.",
      en: "The day we've been waiting for — the beginning of a new chapter together.",
    },
    photo: "/images/story-4.jpg",
  },
];

export const gallery = [
  { src: "/images/gallery-1.jpg", alt: "Photo 1" },
  { src: "/images/gallery-2.jpg", alt: "Photo 2" },
  { src: "/images/gallery-3.jpg", alt: "Photo 3" },
  { src: "/images/gallery-4.jpg", alt: "Photo 4" },
  { src: "/images/gallery-5.jpg", alt: "Photo 5" },
  { src: "/images/gallery-6.jpg", alt: "Photo 6" },
  { src: "/images/gallery-7.jpg", alt: "Photo 7" },

];

export const bankAccounts = [
  {
    bank: "BCA",
    accountNumber: "1234567890",
    accountName: "Ardi Pratama",
  },
  {
    bank: "BNI",
    accountNumber: "0987654321",
    accountName: "Putri Anggraini",
  },
];

export const giftAddress = {
  id: "Jl. Mawar Indah No. 5, RT 02/RW 03, Kebayoran Baru, Jakarta Selatan 12180",
  en: "Jl. Mawar Indah No. 5, RT 02/RW 03, Kebayoran Baru, South Jakarta 12180",
  recipient: "Ardi & Putri",
};

export const footer = {
  closing: {
    id: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.",
    en: "It would be a great honor and joy for us if you could attend and give us your blessing.",
  },
};

// UI labels (bilingual)
export const ui: Record<string, { id: string; en: string }> = {
  openInvitation: { id: "Buka Undangan", en: "Open Invitation" },
  theWeddingOf: { id: "The Wedding of", en: "The Wedding of" },
  dearGuest: { id: "Kepada Yth.", en: "Dear" },
  defaultGuest: { id: "Tamu Undangan", en: "Our Beloved Guest" },
  attending: { id: "Hadir", en: "Attending" },
  notAttending: { id: "Tidak Hadir", en: "Not Attending" },
  rsvpTitle: { id: "Konfirmasi Kehadiran", en: "RSVP" },
  rsvpName: { id: "Nama", en: "Name" },
  rsvpAttendance: { id: "Kehadiran", en: "Attendance" },
  rsvpGuestCount: { id: "Jumlah Tamu", en: "Number of Guests" },
  rsvpMessage: { id: "Ucapan & Doa", en: "Wishes & Prayers" },
  rsvpSubmit: { id: "Kirim", en: "Send" },
  rsvpLoading: { id: "Mengirim...", en: "Sending..." },
  rsvpSuccess: {
    id: "Terima kasih! Kami menantikan kehadiran Anda.",
    en: "Thank you! We look forward to seeing you.",
  },
  rsvpError: {
    id: "Terjadi kesalahan. Silakan coba lagi.",
    en: "Something went wrong. Please try again.",
  },
  giftTitle: { id: "Amplop Digital", en: "Digital Gift" },
  giftCopy: { id: "Salin Nomor", en: "Copy Number" },
  giftCopied: { id: "Tersalin!", en: "Copied!" },
  galleryTitle: { id: "Galeri Foto", en: "Photo Gallery" },
  loveStoryTitle: { id: "Kisah Cinta", en: "Our Love Story" },
  coupleTitle: { id: "Mempelai", en: "The Couple" },
  eventTitle: { id: "Waktu & Tempat", en: "When & Where" },
  countdownTitle: { id: "Menuju Hari Bahagia", en: "Counting Down" },
  openMaps: { id: "Buka di Google Maps", en: "Open in Maps" },
  wishesTitle: { id: "Doa & Ucapan", en: "Wishes" },
  days: { id: "Hari", en: "Days" },
  hours: { id: "Jam", en: "Hours" },
  minutes: { id: "Menit", en: "Minutes" },
  seconds: { id: "Detik", en: "Seconds" },
  son: { id: "Putra", en: "Son" },
  daughter: { id: "Putri", en: "Daughter" },
  of: { id: "dari", en: "of" },
};
