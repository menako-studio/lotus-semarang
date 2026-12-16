import { OPENING_HOURS } from "./seo";

/* Opening hours come from lib/seo.ts so the page text and the JSON-LD can't drift apart. */
const OPEN_ID = `${OPENING_HOURS.opens.replace(":", ".")} – ${OPENING_HOURS.closes.replace(":", ".")}`;
const OPEN_EN = `${OPENING_HOURS.opens} – ${OPENING_HOURS.closes}`;

export const translations: Record<string, any> = {
  id: {
    navbar: {
      layanan: "Layanan",
      tentangKami: "Tentang Kami",
      kontak: "Kontak",
      reservasi: "Reservasi Jadwal",
      layananKami: "Layanan Kami",
      hubungiKami: "Hubungi Kami",
      tutupMenu: "Tutup menu",
      bukaMenu: "Buka menu",
      reservasiWa: "Reservasi Jadwal via WhatsApp",
      address: "Jl. Pamularsih No. 90/100, Semarang"
    },
    hero: {
      eyebrow: "Akupunktur · Fisioterapi · Hidroterapi Semarang",
      titleStart: "Sehat Itu ",
      titleEnd: "Menyenangkan.",
      subheading: "Karena merawat tubuh bukan hanya tentang mengatasi keluhan, tetapi juga tentang menjaga dan menikmati kualitas hidup. Di Lotus, setiap perawatan dilakukan secara personal, profesional, dan privat dalam suasana yang nyaman.",
      ctaStart: "Reservasi Sekarang",
      ctaAbout: "Tentang Kami",
      sectionLabel: "Lotus Akupunktur, Hidroterapi, Fisioterapi",
      imageAlt: "Terapis profesional Lotus Semarang memberikan perawatan dalam suasana yang nyaman dan privat",
    },
    services: {
      eyebrow: "Layanan Lotus",
      hubTitle: "Layanan Kami di Semarang",
      title: "Temukan Perawatan yang Sesuai\nuntukmu.",
      subheading: "Di Lotus, setiap perawatan disesuaikan dengan kondisi, tujuan, dan kebutuhanmu—dengan pendekatan yang personal dan profesional.",
      helpsWithLabel: "Dapat membantu untuk:",
      learnMore: "Pelajari Lebih Lanjut",
      akupunktur: {
        name: "Akupunktur",
        tagline: "Mengembalikan Keseimbangan, Mendukung Kesehatan",
        desc: "Tindakan menggunakan jarum steril sekali pakai pada titik-titik akupunktur yang disesuaikan dengan kebutuhan setiap individu. Stimulasi akupunktur berperan dalam mengharmoniskan sistem saraf, peredaran darah, hormonal, dan imunitas.",
        indications: [
          "Nyeri dan gangguan saraf",
          "Vertigo, GERD, hipertensi, dan diabetes",
          "Gangguan tidur, stres, dan stabilitas emosi",
          "Pemulihan pasca stroke",
          "Program hamil dan persiapan bayi tabung",
          "Stimulasi tumbuh kembang anak",
          "Perawatan estetika wajah dan slimming"
        ],
        cta: "Pelajari Lebih Lanjut"
      },
      hidroterapi: {
        name: "Hidroterapi",
        tagline: "Bergerak Lebih Mudah, Terasa Lebih Ringan",
        desc: "Tindakan fisioterapi yang memanfaatkan media air untuk mengurangi beban tubuh sehingga latihan gerak menjadi lebih mudah. Efek relaksasi dari air membantu membuat latihan lebih nyaman, menyenangkan, dan mendukung proses pemulihan.",
        indications: [
          "Keluhan pinggang, bahu, dan leher",
          "Keluhan lutut dan persendian",
          "Kelainan tulang belakang",
          "Pemulihan pasca stroke dan operasi",
          "Gangguan motorik dan keseimbangan",
          "Stimulasi tumbuh kembang anak",
          "Kehamilan dan persiapan persalinan"
        ],
        badges: ["Kolam privat", "1 pasien : 1 fisioterapis"],
        badge: "Kolam privat · 1 pasien : 1 fisioterapis",
        cta: "Pelajari Lebih Lanjut"
      },
      fisioterapi: {
        name: "Fisioterapi",
        tagline: "Memulihkan dan Mengoptimalkan Gerak Tubuh",
        desc: "Tindakan fisioterapi untuk membantu memelihara, memulihkan, dan memaksimalkan fungsi fisik sesuai kondisi dan kebutuhan setiap individu, mulai dari anak hingga lansia.",
        indications: [
          "Keluhan bahu, leher, dan pinggang",
          "Nyeri lutut dan persendian",
          "Gangguan tulang belakang",
          "Pemulihan pasca stroke dan operasi",
          "Gangguan motorik dan keseimbangan",
          "Stimulasi tumbuh kembang anak",
          "Persiapan kehamilan dan persalinan"
        ],
        cta: "Pelajari Lebih Lanjut"
      },
      swimCourse: {
        name: "Swim Course",
        tagline: "Renang privat untuk anak, dewasa, hingga lansia",
        title: "Swim Course",
        desc: "Menjaga tubuh tetap aktif juga menjadi bagian dari kesehatan. Lotus menghadirkan latihan renang privat untuk anak hingga dewasa, baik untuk yang ingin mulai belajar berenang, meningkatkan kemampuan, maupun menjadikan renang sebagai bagian dari rutinitas menjaga kesehatan.",
        badges: ["Kolam privat", "Anak, dewasa, lansia", "Instruktur berpengalaman"],
        badge: "Kolam privat · Anak, dewasa, lansia · Instruktur berpengalaman",
        cta: "Pelajari Lebih Lanjut"
      }
    },
    experience: {
      tagline: "The Lotus Experience",
      title: "Dirancang untuk Membuatmu Nyaman",
      desc: "Kesehatan bukan hanya tentang perawatan, tetapi juga tentang bagaimana kamu menjalaninya. Di Lotus, setiap detail dirancang untuk menciptakan pengalaman yang nyaman dan menenangkan, dengan privasi serta kebersihan yang menjadi bagian dari setiap proses perawatan.",
      pillars: [
        {
          title: "Privat",
          desc: "Setiap sesi dilakukan dengan memperhatikan privasi pasien. Ruang akupunktur, fisioterapi, dan kolam hidroterapi dirancang untuk menghadirkan suasana yang tenang, nyaman, dan personal."
        },
        {
          title: "Personal",
          desc: "Kami percaya setiap tubuh memiliki kebutuhan yang berbeda. Karena itu, setiap tindakan disesuaikan dengan kondisi, kebutuhan, dan tujuan pasien."
        },
        {
          title: "Nyaman untuk Menjadi Dirimu Sendiri",
          desc: "Kami memahami bahwa setiap orang memiliki kebutuhan yang berbeda untuk merasa nyaman. Karena itu, Lotus menghadirkan ruang dan fasilitas yang mendukung privasi, sehingga kamu dapat menjalani perawatan dengan lebih nyaman dan leluasa."
        },
        {
          title: "Bersih, Terawat, dan Profesional",
          desc: "Kenyamanan berjalan seiring dengan standar kebersihan dan profesionalisme. Perawatan dilakukan oleh tenaga medis profesional dan didukung oleh fasilitas yang terjaga kebersihan serta perawatannya. Penggunaan jarum steril sekali pakai, perawatan kolam secara berkala, dan pengelolaan limbah medis yang tepat menjadi bagian dari perhatian kami dalam menjaga lingkungan perawatan tetap bersih dan nyaman."
        }
      ]
    },
    team: {
      tagline: "Trust & Kredibilitas",
      title: "Kenali Tim yang Merawatmu",
      subtitle: "Berpengalaman mendampingi perjalanan kesehatan sejak 2014.",
      desc: "Di balik setiap perawatan, ada tenaga medis profesional yang siap mendampingi prosesmu. Kenali tim Lotus yang akan membantu memberikan perawatan sesuai kondisi, kebutuhan, dan tujuanmu.",
      members: [
        { name: "drg. Arini, S.Tr.Akup.", role: "Founder & Terapis Akupunktur", image: "/images/1670255493152.jpg" },
        { name: "Ayun, S.Tr.Akup.", role: "Terapis Akupunktur", image: "/images/1670255538800.jpg" },
        { name: "Sofin, S.Tr.Akup.", role: "Terapis Akupunktur", image: "/images/1670255458385.jpg" },
        { name: "Zul, A.Md.Fis", role: "Fisioterapis", image: "/images/1670255352307.jpg" },
        { name: "Aziz, S.Tr.Kes., Ftr", role: "Fisioterapis", image: "/images/1670255425034.jpg" },
        { name: "Nikmah, A.Md.Kes", role: "Fisioterapis" },
        { name: "Dicky, S.Pd.", role: "Instruktur", image: "/images/dicky(instruktur).jpg" },
        { name: "Esti", role: "Instruktur" },
      ]
    },
    gallery: {
      tagline: "Eksplorasi Ruang",
      title: "Galeri Lotus",
    },
    reels: {
      eyebrow: "Reels & Video",
      title: "Reels Lotus",
      desc: "Lihat suasana perawatan, alur kedatangan, dan aktivitas terapi di Lotus Semarang.",
      ctaInstagram: "Lihat Reels Lainnya",
      list: [
        { title: "Penjelasan Lotus", category: "Lotus" },
        { title: "Alur Kedatangan", category: "Reservasi" },
        { title: "Cinematic Hydrotherapy", category: "Hidroterapi" },
        { title: "Proses Renang Anak", category: "Swim Course" }
      ]
    },
    reviews: {
      eyebrow: "Cerita & Pengalaman Pasien",
      title: "Kata Mereka",
      desc: "Setiap langkah pemulihan dan kesehatan memiliki cerita yang berharga. Berikut penuturan langsung dari pasien yang telah menjalani perawatan di Lotus.",
      list: [
        {
          name: "Ibu Lanny",
          role: "Pasien hidroterapi pasca operasi lutut",
          category: "Hidroterapi",
          quote: "Pertama kali coba hidroterapi itu pas saya sakit saraf kejepit, saat itu saya menjalani pengobatan dan hidroterapi di Singapur. Tapi kan saya gak mungkin menetap lama disana. Akhirnya saya pulang ke Semarang. Pas di Semarang lutut saya sakit jadi perlu di operasi, lalu saya mikir \"wah setelah operasi gak mungkin langsung selesai pasti saya tetep butuh latihan\". Kalo latihan di darat itu gak nyaman karena udh sulit untuk tekuk lutut. Lalu temen saya info ada hidroterapi di Semarang, saya datangi dan ini seperti yang saya harapkan. Saya latihan seminggu sekali dan saat ini sudah ngejalanin 16 sesi. Senang karena dulu kalo naik tangga harus satu-satu kakinya, kalo sekarang sudah bisa kanan kiri."
        },
        {
          name: "Nin Hisyam dan Hisyam",
          role: "Pasien Akupunktur anak - Nafsu makan",
          category: "Akupunktur",
          quote: "Cucu saya susah sekali makan nasi. Maunya cuma kentang, roti, dan tahu bagian dalamnya aja. Trus adik saya menyarankan untuk akupunktur di Lotus Pamularsih. Setelah beberapa sesi terapi, cucu saya sudah mulai mau makan nasi sedikit-sedikit. Alhamdulillah sekarang bongsor ya. Cucu saya juga ga merasa kesakitan karena Bude Arini dan tim yang jago sekali melakukan pendekatan ke anak jadi ngebuat anak ga takut. Terima Kasih Lotus."
        },
        {
          name: "Ibu Anny Chris",
          role: "Pasien Hidroterapi kasus saraf kejepit",
          category: "Hidroterapi",
          quote: "Saya memang ada saraf kejepit di tulang belakang 5-6. Selain itu saya itu punya kelemahan di kaki jadi kalo lagi jalan itu suka kesandung trs kecetit rasanya. Setelah menjalani hidroterapi saya merasa lebih enak. Saya sempat berhenti saat pandemi, lalu anak saya bilang \"mama kenapa kok jalannya miring-miring lagi?\" Akhirnya setelah pandemi selesai saya mulai latihan lagi. Saya ngerasa latihan 2x seminggu hasilnya lebih enak daripada latihan seminggu sekali. Kaki saya terasa lebih kuat, jadi pas saya mau jatuh saya berhasil menghindar dan bisa berdiri stabil lagi. Latihan di air itu jauh lebih enak karena lebih ringan."
        },
        {
          name: "Ibu Reynelda",
          role: "Pasien akupunktur promil & slimming",
          category: "Akupunktur & Hidroterapi",
          quote: "Saat itu, pernikahan saya sudah memasuki usia 4 tahun. Saya mencoba akupunktur dan Alhamdulillah, saya berhasil mendapatkan garis dua. Saat hamil, saya juga mengalami nyeri punggung karena ukuran kandungan yang semakin besar hingga mengganggu aktivitas. Saya kemudian menjalani hidroterapi. Selama hidroterapi, saya melakukan stretching dan beberapa gerakan yang membantu mengurangi nyeri, sehingga saya bisa kembali beraktivitas. Setelah melahirkan, saya sempat mengalami kendala karena produksi ASI saya berkurang. Saya akupunktur lagi untuk membantu meningkatkan produksi ASI. Alhamdulillah, saya berhasil memberikan ASI hingga anak saya berusia 2 tahun. Tidak berhenti di situ, saya juga melakukan akupunktur slimming untuk membantu mengembalikan bentuk tubuh setelah melahirkan dan menyusui."
        },
        {
          name: "Indira",
          role: "Pasien akupunktur kasus psoriasis",
          category: "Akupunktur",
          quote: "Setelah psoriasis menahun, akhirnya aku memutuskan untuk ke dokter kulit. Tapi setelah dikasih krim dan obat, bekas psoriasis menjadi kehitaman. Akhirnya coba akupunktur dan bekas psoriasis menjadi lebih cerah! Selain terasa perbedaan di kulit, pola tidur pun jadi bagus karena terbantu oleh akupunktur di Lotus."
        }
      ]
    },
    footer: {
      ctaTitle: "Mulai Hari Ini,\nKarena Kamu Layak.",
      ctaDesc: "Satu langkah kecil untuk hidupmu yang lebih sehat dan bahagia. Tim kami siap menyambut kamu.",
      ctaBtn: "🌸 Reservasi Jadwal Terapi",
      desc: "Tempat perawatan kesehatan yang terasa seperti rumah sendiri — hangat, privat, dan selalu menyambut kamu apa adanya.",
      opsHours: "Jam Operasional",
      mondaySaturday: `Senin – Sabtu: ${OPEN_ID}`,
      sundayClosed: "Minggu: Libur (Tutup)",
      allServices: "Semua Layanan",
      servicesHeader: "Layanan",
      contactHeader: "Hubungi Kami",
      askWa: "💬 Tanya Gratis via WA",
      rights: "Lotus Akupunktur, Hidroterapi, Fisioterapi. Semua hak dilindungi."
    },
    faq: {
      eyebrow: "Pusat Edukasi & FAQ",
      title: "Pertanyaan Yang Sering Diajukan",
      searchPlaceholder: "Cari keluhan atau pertanyaan Anda di sini...",
      noResults: "Tidak ada hasil pencarian yang cocok dengan kata kunci Anda.",
      categories: {
        all: "Semua Kategori",
        umum: "Umum & Fasilitas",
        akupunktur: "Akupunktur",
        hidroterapi: "Hidroterapi",
        fisioterapi: "Fisioterapi",
        renang: "Swim Course"
      },
      list: [
        {
          category: "umum",
          q: "Apakah harus reservasi terlebih dahulu?",
          a: "Ya. Seluruh perawatan di Lotus dilakukan berdasarkan reservasi agar waktu dan ruang perawatan dapat dipersiapkan sesuai kebutuhanmu. Pasien datang sesuai jadwal yg sudah direservasikan tanpa perlu antre.",
        },
        {
          category: "akupunktur",
          q: "Apakah akupunktur itu sakit?",
          a: "Akupunktur tidak menimbulkan rasa sakit, tidak berdarah, tidak berbekas bahkan sangat aman untuk anak-anak dikarenakan jarum yang digunakan merupakan jarum steril satu kali pakai yang sangat tipis dan lentur sehingga aman dari resiko penularan penyakit.",
        },
        {
          category: "akupunktur",
          q: "Apakah anak-anak bisa menjalani akupunktur?",
          a: "Bisa. Akupunktur pada anak dilakukan dengan pendekatan yang disesuaikan dengan usia, kondisi, dan kebutuhan anak.",
        },
        {
          category: "hidroterapi",
          q: "Apa perbedaan hidroterapi dengan berenang biasa?",
          a: "Hidroterapi merupakan tindakan fisioterapi yang memanfaatkan sifat fisik air untuk tujuan terapi dan pemulihan, didampingi secara privat (1 pasien : 1 fisioterapis). Berbeda dengan berenang biasa, gerakan dalam hidroterapi dirancang khusus sesuai kondisi tubuh pasien.",
        },
        {
          category: "hidroterapi",
          q: "Apakah harus bisa berenang untuk mengikuti hidroterapi?",
          a: "Tidak perlu. Seluruh sesi hidroterapi dilakukan di kolam khusus yang aman dan didampingi secara langsung oleh fisioterapis selama sesi berlangsung.",
        },
        {
          category: "fisioterapi",
          q: "Apakah harus membawa rujukan dokter?",
          a: "Tidak wajib. Namun jika Anda memiliki hasil pemeriksaan medis, rontgen, atau riwayat pengobatan sebelumnya, sangat dianjurkan untuk dibawa agar fisioterapis dapat memahami kondisi Anda dengan lebih menyeluruh.",
        },
        {
          category: "umum",
          q: "Bagaimana proses saat pertama kali datang ke Lotus?",
          a: "Pada kunjungan pertama, terapis akan melakukan konsultasi awal dan asesmen kondisi fisik untuk memahami keluhan, kebutuhan, serta tujuan terapi Anda, sebelum menentukan rencana perawatan yang paling sesuai.",
        }
      ]
    },
    contact: {
      eyebrow: "Hubungi Kami",
      title: "Siap Memulai Perawatanmu?",
      subtitle: "Temukan perawatan yang sesuai dengan kebutuhanmu dan jalani prosesnya dengan lebih nyaman bersama Lotus.",
      nameLabel: "Nama Lengkap *",
      namePlaceholder: "Masukkan nama Anda",
      genderLabel: "Jenis Kelamin *",
      genderFemale: "Perempuan",
      genderMale: "Laki-laki",
      ageLabel: "Usia *",
      agePlaceholder: "Contoh: 28",
      msgLabel: "Pesan / Catatan (Opsional)",
      msgPlaceholder: "Tuliskan keluhan atau perawatan yang ingin Anda konsultasikan...",
      submitBtn: "Kirim via WhatsApp",
      note: "Data Anda dijaga kerahasiaannya khusus untuk koordinasi konsultasi dan pelayanan medis.",
      successTitle: "WhatsApp Disiapkan!",
      successDesc: "WhatsApp sedang terbuka. Tim Lotus akan segera merespons jadwal dan kebutuhan konsultasi Anda.",
      sendAgain: "Kirim Pesan Lain",
      errName: "Masukkan nama lengkap Anda.",
      errAge: "Masukkan usia Anda, misalnya 28 atau 6 bulan.",
      ageHint: "Untuk bayi, tulis usia dalam bulan, misalnya 6 bulan.",
      orBook: "Sudah tahu kapan ingin datang? Pilih tanggal dan jam di halaman reservasi.",
      orBookCta: "Pilih jadwal",
      showMap: "Tampilkan peta",
      infoTitle: "Info tentang Kami",
      addressLabel: "Alamat",
      addressVal: "Jl. Pamularsih No. 90/100, Gisikdrono, Semarang Barat, Semarang 50149",
      opsLabel: "Jam Operasional",
      opsVal: `Senin – Sabtu: ${OPEN_ID} WIB\nMinggu: Tutup`,
      waLabel: "WhatsApp",
      igLabel: "Instagram",
      chatDirect: "Chat WhatsApp Sekarang 💬",
    },
    akupunkturPage: {
      eyebrow: "Layanan Terapi",
      title: "Akupunktur Medis & Estetika",
      desc: "Terapi tusuk jarum modern dengan jarum sekali pakai super tipis (single-use steril). Mengkombinasikan titik meridian anatomi saraf tubuh untuk kesembuhan fisik dan kecantikan alami.",
      cta: "Pesan Sesi Akupunktur",
      whatsAppPrompt: "Halo Lotus, saya ingin booking terapi Akupunktur",
      pricingTitle: "Daftar Tarif Akupunktur",
      pricingDesc: "Semua tindakan dilakukan oleh praktisi berlisensi dengan jarum steril sekali pakai.",
      session: "sesi",
      features: {
        title: "Mengapa Memilih Akupunktur di Lotus?",
        items: [
          {
            title: "Higienis & Steril",
            desc: "Jarum ultra-tipis sekali pakai langsung dibuang di depan pasien."
          },
          {
            title: "Tenaga Medis Resmi",
            desc: "Ditangani terapis berlisensi Surat Izin Praktik Terapis Akupunktur (SIPTA)."
          },
          {
            title: "Pendekatan Holistik",
            desc: "Diagnosa mencakup anamnesa fisik, denyut nadi, dan pemeriksaan lidah."
          }
        ]
      }
    },
    hidroterapiPage: {
      eyebrow: "Layanan Terapi",
      title: "Hidroterapi Air Hangat Privat",
      desc: "Terapi latihan fisik di dalam kolam air hangat bersuhu konstan 32°C - 34°C. Sifat buoyancy (gaya apung) air meminimalkan beban sendi, sehingga Anda dapat bergerak bebas tanpa nyeri.",
      cta: "Reservasi Kolam Hidroterapi",
      whatsAppPrompt: "Halo Lotus, saya ingin booking terapi Hidroterapi",
      pricingTitle: "Investasi Kesehatan Hidroterapi",
      pricingDesc: "Sesi privat 1:1 bersama instruktur terlatih, kolam steril dan eksklusif disewa hanya untuk Anda.",
      features: {
        title: "Kelebihan Hidroterapi Kami",
        items: [
          {
            title: "Suhu Air Konstan",
            desc: "Suhu kolam dipantau ketat untuk memaksimalkan relaksasi pembuluh darah."
          },
          {
            title: "Privasi 100%",
            desc: "Kolam berada di ruangan tertutup penuh, bebas canggung atau pandangan orang lain."
          },
          {
            title: "Sangat Aman untuk Lansia",
            desc: "Minim risiko jatuh karena disangga gaya apung air alami."
          }
        ]
      }
    },
    fisioterapiPage: {
      eyebrow: "Rehabilitasi Fisik",
      title: "Fisioterapi Medis Profesional",
      desc: "Kembalikan fungsi gerak bebas nyeri dengan fisioterapi berbasis sains. Kami memadukan terapi manual (exercise therapy) dengan modalitas alat modern untuk mengatasi masalah otot, sendi, saraf kejepit, dan pasca cedera.",
      cta: "Konsultasi Fisioterapi Sekarang",
      whatsAppPrompt: "Halo Lotus, saya ingin booking Fisioterapi",
      pricingTitle: "Biaya Sesi Fisioterapi",
      pricingDesc: "Tindakan disesuaikan dengan diagnosa kondisi fisik pasien oleh fisioterapis berlisensi.",
      features: {
        title: "Keunggulan Fisioterapi Lotus",
        items: [
          {
            title: "Peralatan Modern Lengkap",
            desc: "Mulai dari Ultrasound, TENS, Infrared, hingga modalitas terbaru."
          },
          {
            title: "Program Personal",
            desc: "Terapis merancang program latihan bertahap yang disesuaikan dengan target kesembuhan Anda."
          },
          {
            title: "Edukasi Gerakan Rumah",
            desc: "Diajarkan latihan mandiri yang aman agar pemulihan tetap berlanjut di rumah."
          }
        ]
      }
    },
    swimCoursePage: {
      eyebrow: "Program Edukasi",
      title: "Swim Course (Kursus Renang Privat)",
      desc: "Belajar renang dengan nyaman dan percaya diri dalam kolam air hangat privat. Dirancang untuk anak-anak, ibu hamil, dewasa, hingga lansia yang ingin melatih ketahanan fisik tanpa tekanan.",
      cta: "Daftar Kursus Renang",
      whatsAppPrompt: "Halo Lotus, saya ingin mendaftar Swim Course",
      pricingTitle: "Paket Swim Course Privat",
      pricingDesc: "Sesi privat 1-on-1 dengan pelatih berpengalaman di kolam yang steril.",
      features: {
        title: "Mengapa Belajar Renang di Lotus?",
        items: [
          {
            title: "Kolam Air Hangat",
            desc: "Mencegah kram otot, sangat nyaman untuk bayi maupun lansia."
          },
          {
            title: "100% Bebas Canggung",
            desc: "Kolam disewa eksklusif untuk Anda sendiri tanpa gangguan pengunjung lain."
          },
          {
            title: "Instruktur Ramah & Sabar",
            desc: "Metode belajar disesuaikan dengan tingkat kenyamanan dan kemampuan Anda."
          }
        ]
      }
    },
    tentangKamiPage: {
      eyebrow: "Tentang Kami",
      title: "Merawat Kesehatan di Semarang dengan Pendekatan yang Personal dan Profesional",
      desc: "Sejak 2014, Lotus hadir untuk memberikan pengalaman perawatan yang nyaman, privat, dan personal melalui akupunktur, fisioterapi, dan hidroterapi. Kami percaya bahwa setiap orang memiliki kondisi, kebutuhan, dan tujuan yang berbeda. Karena itu, setiap perawatan dilakukan dengan pendekatan yang disesuaikan, didukung oleh tenaga profesional dan fasilitas yang terjaga.",
      missionTitle: "Tentang Lotus",
      missionDesc1: "Lotus hadir dari keinginan untuk menciptakan tempat perawatan kesehatan yang tidak hanya berfokus pada tindakan, tetapi juga pada pengalaman pasien selama menjalaninya.",
      missionDesc2: "Kami menggabungkan pendekatan profesional dengan suasana yang nyaman dan privat, sehingga setiap pasien dapat menjalani proses perawatan dengan lebih tenang dan leluasa. Selain perawatan, Lotus juga menghadirkan Swim Course sebagai pilihan aktivitas untuk tetap aktif dan menjaga tubuh tetap bergerak.",
      valuesTitle: "Yang Menjadi Perhatian Kami",
      values: [
        {
          title: "Privat",
          desc: "Setiap sesi dirancang dengan memperhatikan privasi pasien, termasuk ruang perawatan dan kolam hidroterapi yang digunakan secara privat."
        },
        {
          title: "Personal",
          desc: "Setiap tubuh memiliki kebutuhan yang berbeda. Karena itu, pendekatan perawatan disesuaikan dengan kondisi, kebutuhan, dan tujuan masing-masing pasien."
        },
        {
          title: "Nyaman",
          desc: "Kami menghadirkan lingkungan yang nyaman dan tenang agar pasien dapat menjalani setiap proses perawatan dengan lebih leluasa."
        },
        {
          title: "Bersih & Terawat",
          desc: "Kebersihan dan perawatan fasilitas menjadi bagian penting dari pengalaman di Lotus, mulai dari penggunaan jarum sekali pakai hingga perawatan kolam dan pengelolaan limbah medis."
        }
      ],
      founderTitle: "Didirikan Sejak 2014",
      founderName: "drg. Arini Jannata, S.Tr. Akup, MM",
      founderDesc1: "Lotus didirikan pada tahun 2014 oleh drg. Arini Jannata dengan visi menghadirkan layanan perawatan kesehatan yang profesional, nyaman, dan memperhatikan kebutuhan setiap pasien.",
      founderDesc2: "Seiring waktu, Lotus berkembang dengan menghadirkan layanan akupunktur, fisioterapi, hidroterapi, serta Swim Course sebagai bagian dari perjalanan untuk membantu masyarakat menjaga kesehatan dan tetap aktif.",
      galleryTitle: "Galeri Ruang Kami",
      galleryTag: "Fasilitas & Suasana"
    },
    bookingFlow: {
      step: "Langkah",
      of: "dari",
      prev: "Kembali",
      next: "Lanjut",
      title: "Reservasi Jadwal Terapi di Lotus Semarang",
      subtitle: "Sistem reservasi privat mudah yang langsung terhubung dengan admin kami via WhatsApp.",
      tag: "Reservasi Online",
      step1Title: "Layanan apa yang Anda butuhkan?",
      step2Title: "Kapan Anda ingin berkunjung?",
      step2LabelDay: "Pilih Hari Kunjungan",
      step2LabelTime: "Pilih Waktu (WIB)",
      step2Notice: `*Jam operasional: Senin – Sabtu: ${OPEN_ID} (Minggu Libur).`,
      step3Title: "Detail Informasi Pasien",
      step3LabelName: "Nama Lengkap Pasien",
      step3PlaceholderName: "Masukkan nama lengkap Anda",
      step3LabelComplaint: "Keluhan Utama (Gejala)",
      step3PlaceholderComplaint: "Contoh: Nyeri sendi lutut kanan saat digerakkan, atau keluhan lainnya",
      step3LabelNotes: "Catatan Tambahan",
      step3PlaceholderNotes: "Catatan atau kebutuhan khusus lainnya (opsional)",
      step3LabelGender: "Jenis Kelamin",
      step3LabelAge: "Usia",
      step3PlaceholderAge: "Contoh: 28",
      genderFemale: "Perempuan",
      genderMale: "Laki-laki",
      stepNames: ["Layanan", "Jadwal", "Data Pasien", "Konfirmasi"],
      errDate: "Pilih tanggal kunjungan.",
      errPast: "Tanggal ini sudah lewat. Pilih hari ini atau setelahnya.",
      errSunday: "Klinik tutup setiap hari Minggu. Pilih Senin sampai Sabtu.",
      errTime: "Pilih jam kunjungan.",
      errName: "Masukkan nama pasien.",
      errAge: "Masukkan usia pasien, misalnya 28 atau 6 bulan.",
      ageHint: "Untuk bayi, tulis usia dalam bulan, misalnya 6 bulan.",
      errComplaint: "Tuliskan keluhan utama pasien.",
      summaryGender: "Jenis Kelamin:",
      summaryAge: "Usia:",
      summaryNotes: "Catatan Tambahan:",
      step4Title: "Konfirmasi Reservasi",
      step4Subtitle: "Silakan periksa kembali rincian janji terapi Anda sebelum mengirimkan konfirmasi.",
      summaryService: "Layanan:",
      summarySchedule: "Jadwal:",
      summaryTime: "Jam Terapi:",
      summaryPatient: "Nama Pasien:",
      summaryComplaint: "Keluhan:",
      sendWhatsApp: "💬 Kirim via WhatsApp",
      waMessage: {
        intro: "Halo Lotus Semarang, saya ingin melakukan reservasi sesi terapi:",
        service: "Layanan",
        date: "Hari",
        time: "Jam",
        name: "Nama Lengkap",
        complaint: "Keluhan",
        notes: "Catatan Tambahan",
        gender: "Jenis Kelamin",
        age: "Usia",
        outro: "Mohon konfirmasi ketersediaan jadwalnya. Terima kasih."
      }
    },
    a11y: {
      skipToContent: "Lewati ke konten utama",
      language: "Bahasa",
      home: "Lotus Akupunktur, Hidroterapi, Fisioterapi, ke beranda",
      mainMenu: "Menu utama",
      closeGallery: "Tutup galeri",
      closePhoto: "Tutup foto",
      closeVideo: "Tutup video",
      photoCategories: "Kategori foto",
      openPhoto: "Perbesar foto",
      playVideo: "Putar video",
      quickActions: "Aksi cepat",
    },
    mobileCta: {
      reservasi: "Reservasi",
      whatsapp: "WhatsApp",
      waText: "Halo Lotus Semarang, saya ingin konsultasi jadwal perawatan.",
    },
    notFound: {
      title: "404 Halaman Tidak Ditemukan",
      subtitle: "Halaman yang Anda minta tidak tersedia.",
      backHome: "Kembali ke Beranda"
    }
  },
  en: {
    navbar: {
      layanan: "Services",
      tentangKami: "About Us",
      kontak: "Contact",
      reservasi: "Book Schedule",
      layananKami: "Our Services",
      hubungiKami: "Contact Us",
      tutupMenu: "Close menu",
      bukaMenu: "Open menu",
      reservasiWa: "Book Appointment via WhatsApp",
      address: "Jl. Pamularsih No. 90/100, Semarang"
    },
    hero: {
      eyebrow: "Acupuncture · Physiotherapy · Hydrotherapy Semarang",
      titleStart: "Healthy Living is ",
      titleEnd: "Delightful.",
      subheading: "Because caring for your body is not just about addressing complaints, but also about maintaining and enjoying your quality of life. At Lotus, each treatment is delivered personally, professionally, and privately in a comfortable atmosphere.",
      ctaStart: "Book Reservation",
      ctaAbout: "About Us",
      sectionLabel: "Lotus Acupuncture, Hydrotherapy, Physiotherapy",
      imageAlt: "A Lotus Semarang therapist giving care in a comfortable, private setting",
    },
    services: {
      eyebrow: "Lotus Services",
      hubTitle: "Our Services in Semarang",
      title: "Find the Care Tailored\nFor You.",
      subheading: "At Lotus, every treatment is tailored to your condition, goals, and needs — with a personalized and professional approach.",
      helpsWithLabel: "Can help with:",
      learnMore: "Learn More",
      akupunktur: {
        name: "Acupuncture",
        tagline: "Restoring Balance, Supporting Health",
        desc: "Procedure using single-use sterile needles on acupuncture points tailored to each individual's needs. Acupuncture stimulation harmonizes the nervous, circulatory, hormonal, and immune systems.",
        indications: [
          "Nerve pain and disorders",
          "Vertigo, GERD, hypertension, and diabetes",
          "Sleep issues, stress, and emotional stability",
          "Post-stroke recovery",
          "Pregnancy preparation and IVF support",
          "Child growth and motor development stimulation",
          "Facial aesthetic rejuvenation and slimming"
        ],
        cta: "Learn More"
      },
      hidroterapi: {
        name: "Hydrotherapy",
        tagline: "Move Easier, Feel Lighter",
        desc: "Physiotherapy utilizing water properties to reduce body weight impact, making movement exercises easier. Water relaxation enhances comfort, ease, and supports active recovery.",
        indications: [
          "Waist, shoulder, and neck complaints",
          "Knee and joint issues",
          "Spine conditions and disorders",
          "Post-stroke and post-surgery recovery",
          "Motor and balance impairments",
          "Child development stimulation",
          "Pregnancy support and labor preparation"
        ],
        badges: ["Private pool", "1 patient : 1 physiotherapist"],
        badge: "Private pool · 1 patient : 1 physiotherapist",
        cta: "Learn More"
      },
      fisioterapi: {
        name: "Physiotherapy",
        tagline: "Restoring and Optimizing Body Movement",
        desc: "Physiotherapy care to maintain, restore, and maximize physical function according to individual conditions and needs, from children to seniors.",
        indications: [
          "Shoulder, neck, and lower back complaints",
          "Knee and joint pain",
          "Spinal disorders",
          "Post-stroke and surgery rehab",
          "Motor and balance challenges",
          "Child development stimulation",
          "Pregnancy and labor conditioning"
        ],
        cta: "Learn More"
      },
      swimCourse: {
        name: "Swim Course",
        tagline: "Private swimming for children, adults, to seniors",
        title: "Swim Course",
        desc: "Keeping your body active is an essential part of health. Lotus presents private swimming lessons for children to adults, whether beginning to swim, leveling up skills, or maintaining lifelong active vitality.",
        badges: ["Private pool", "Children, adults, seniors", "Experienced instructors"],
        badge: "Private pool · Children to seniors · Experienced instructors",
        cta: "Learn More"
      }
    },
    experience: {
      tagline: "The Lotus Experience",
      title: "Designed for Your Comfort",
      desc: "Health is not only about treatment, but also about how you experience it. At Lotus, every detail is designed to create a comfortable, soothing journey, with privacy and cleanliness embedded in every step.",
      pillars: [
        {
          title: "Private",
          desc: "Every session is conducted with patient privacy at the forefront. Acupuncture rooms, physiotherapy suites, and the hydrotherapy pool are tailored to provide a quiet, calm, and personal environment."
        },
        {
          title: "Personal",
          desc: "We believe every body has distinct needs. Therefore, each medical intervention is tailored to the patient's individual condition, goals, and lifestyle."
        },
        {
          title: "Comfort to Be Yourself",
          desc: "We understand that everyone needs different conditions to feel at ease. Lotus provides private facilities so you can undergo care with peace of mind and freedom."
        },
        {
          title: "Clean, Well-Maintained & Professional",
          desc: "Comfort goes hand in hand with clinical cleanliness and professionalism. Treatments are delivered by professional medical personnel, supported by well-maintained facilities. The use of single-use sterile needles, periodic pool maintenance, and proper medical waste management are central to maintaining a pristine environment."
        }
      ]
    },
    team: {
      tagline: "Trust & Credibility",
      title: "Meet the Team Caring for You",
      subtitle: "Experienced in guiding your health journey since 2014.",
      desc: "Behind every treatment is a certified healthcare specialist dedicated to your recovery. Get to know our Lotus team who will provide personalized care tailored to your needs.",
      members: [
        { name: "drg. Arini, S.Tr.Akup.", role: "Founder & Acupuncture Therapist", image: "/images/1670255493152.jpg" },
        { name: "Ayun, S.Tr.Akup.", role: "Acupuncture Therapist", image: "/images/1670255538800.jpg" },
        { name: "Sofin, S.Tr.Akup.", role: "Acupuncture Therapist", image: "/images/1670255458385.jpg" },
        { name: "Zul, A.Md.Fis", role: "Physiotherapist", image: "/images/1670255352307.jpg" },
        { name: "Aziz, S.Tr.Kes., Ftr", role: "Physiotherapist", image: "/images/1670255425034.jpg" },
        { name: "Nikmah, A.Md.Kes", role: "Physiotherapist" },
        { name: "Dicky, S.Pd.", role: "Instructor", image: "/images/dicky(instruktur).jpg" },
        { name: "Esti", role: "Instructor" },
      ]
    },
    gallery: {
      tagline: "Space Exploration",
      title: "Lotus Gallery",
    },
    reels: {
      eyebrow: "Reels & Video",
      title: "Lotus Reels",
      desc: "Take a closer look at our private clinic atmosphere, arrival walkthrough, and therapies in action.",
      ctaInstagram: "Watch More Reels",
      list: [
        { title: "Lotus Clinic Overview", category: "Lotus" },
        { title: "Arrival & Consultation Flow", category: "Reservation" },
        { title: "Cinematic Hydrotherapy", category: "Hydrotherapy" },
        { title: "Kids Swimming Program", category: "Swim Course" }
      ]
    },
    reviews: {
      eyebrow: "Patient Stories & Experiences",
      title: "Words from Our Patients",
      desc: "Every step towards recovery and well-being carries a meaningful story. Here are genuine experiences shared by patients cared for at Lotus.",
      list: [
        {
          name: "Mrs. Lanny",
          role: "Post-Knee Surgery Hydrotherapy Patient",
          category: "Hydrotherapy",
          quote: "I first tried hydrotherapy when suffering from a pinched nerve, receiving therapy in Singapore. But I couldn't stay abroad indefinitely, so I returned to Semarang. Here my knee required surgery, and I realized recovery wouldn't happen immediately without progressive rehab. Land exercises felt uncomfortable due to stiffness. A friend told me about Lotus hydrotherapy—it exceeded my expectations. I practice weekly and have completed 16 sessions. Before, climbing stairs required step-by-step caution; now I alternate steps naturally."
        },
        {
          name: "Nin Hisyam & Hisyam",
          role: "Pediatric Acupuncture Patient (Appetite)",
          category: "Acupuncture",
          quote: "My grandson found it very hard to eat rice—he only accepted potatoes, bread, and tofu centres. My sister recommended acupuncture at Lotus Pamularsih. After a few gentle sessions, he gradually started eating rice. Thank God he is growing strong and healthy now! He never felt scared or in pain because Bude Arini and the team are wonderful at connecting with young children."
        },
        {
          name: "Mrs. Anny Chris",
          role: "Hydrotherapy Patient (Pinched Nerve)",
          category: "Hydrotherapy",
          quote: "I have a pinched nerve between L5-S6 and weakness in my legs causing occasional stumbling and sudden sharp aches. Hydrotherapy brought immense relief. During the pandemic I paused, and my child noticed my gait shifting again. Once reopened, I returned twice a week—which yielded even better stability than once weekly. My legs feel firmer; whenever I lose balance, I can recover and stand firmly. Water exercises are so much gentler because body weight is lifted."
        },
        {
          name: "Mrs. Reynelda",
          role: "Acupuncture Fertility & Postnatal Slimming Patient",
          category: "Acupuncture & Hydrotherapy",
          quote: "Four years into our marriage, I underwent acupuncture at Lotus and Alhamdulillah, conceived. During pregnancy, back discomfort grew as the baby grew, so I took hydrotherapy to stretch safely and stay active. After delivery, when breast milk production dropped, I received acupuncture again to support lactation until my child reached age 2. Later, I also continued with acupuncture slimming to gently regain my natural body shape."
        },
        {
          name: "Indira",
          role: "Acupuncture Patient (Psoriasis Care)",
          category: "Acupuncture",
          quote: "After chronic psoriasis, creams and medications left darkened blemishes on my skin. I decided to try acupuncture at Lotus—and the post-inflammatory hyperpigmentation visibly brightened! Beyond noticeable skin improvement, my sleep patterns improved significantly thanks to regular acupuncture sessions."
        }
      ]
    },
    footer: {
      ctaTitle: "Start Today,\nBecause You Deserve It.",
      ctaDesc: "One small step to a healthier and happier life. Our team is ready to welcome you.",
      ctaBtn: "🌸 Book Therapy Appointment",
      desc: "A healthcare treatment space that feels like home — warm, private, and always welcoming you as you are.",
      opsHours: "Opening Hours",
      mondaySaturday: `Monday – Saturday: ${OPEN_EN}`,
      sundayClosed: "Sunday: Closed",
      allServices: "All Services",
      servicesHeader: "Services",
      contactHeader: "Contact Us",
      askWa: "💬 Free Inquiry via WA",
      rights: "Lotus Akupunktur, Hidroterapi, Fisioterapi. All rights reserved."
    },
    faq: {
      eyebrow: "Education & FAQ",
      title: "Frequently Asked Questions",
      searchPlaceholder: "Search your concern or question here...",
      noResults: "No answers found matching your search term.",
      categories: {
        all: "All Categories",
        umum: "General & Facilities",
        akupunktur: "Acupuncture",
        hidroterapi: "Hydrotherapy",
        fisioterapi: "Physiotherapy",
        renang: "Swim Course"
      },
      list: [
        {
          category: "umum",
          q: "Do I need to make a reservation in advance?",
          a: "Yes. All treatments at Lotus are conducted by prior reservation so that preparation of time and room suits your needs. Patients arrive according to booked slots without waiting in lines.",
        },
        {
          category: "akupunktur",
          q: "Does acupuncture hurt?",
          a: "Acupuncture does not cause pain, bleeding, or marks, and is very safe even for children because the needles used are sterile single-use disposable needles that are ultra-thin and flexible.",
        },
        {
          category: "akupunktur",
          q: "Can children receive acupuncture?",
          a: "Yes. Acupuncture for children is performed with an approach tailored to their age, emotional state, and developmental needs.",
        },
        {
          category: "hidroterapi",
          q: "What is the difference between hydrotherapy and regular swimming?",
          a: "Hydrotherapy is a specialized physiotherapy intervention utilizing water physical properties for therapeutic recovery, guided 1-on-1 (1 patient : 1 physiotherapist) in a private pool.",
        },
        {
          category: "hidroterapi",
          q: "Do I need to know how to swim for hydrotherapy?",
          a: "No. All hydrotherapy sessions take place in a secure, dedicated private pool under direct guidance and supervision of a physiotherapist.",
        },
        {
          category: "fisioterapi",
          q: "Do I need a physician referral letter?",
          a: "Not mandatory. However, if you have prior medical reports or X-rays, bringing them is highly encouraged to give the physiotherapist comprehensive diagnostic context.",
        },
        {
          category: "umum",
          q: "What is the procedure for a first-time visit?",
          a: "On your first visit, therapists perform an initial consultation and functional movement assessment before designing your customized care program.",
        }
      ]
    },
    contact: {
      eyebrow: "Contact Us",
      title: "Ready to Begin Your Care?",
      subtitle: "Find treatments suited to your needs and experience clinical rehabilitation comfortably with Lotus.",
      nameLabel: "Full Name *",
      namePlaceholder: "Enter your name",
      genderLabel: "Gender *",
      genderFemale: "Female",
      genderMale: "Male",
      ageLabel: "Age *",
      agePlaceholder: "e.g. 28",
      msgLabel: "Notes / Concerns (Optional)",
      msgPlaceholder: "Describe your physical condition or treatment interest...",
      submitBtn: "Send via WhatsApp",
      note: "Your personal information is kept strictly confidential for medical coordination.",
      successTitle: "WhatsApp Ready!",
      successDesc: "WhatsApp is opening. The Lotus team will promptly assist with your schedule and consultation needs.",
      sendAgain: "Send Another Message",
      errName: "Enter your full name.",
      errAge: "Enter your age, for example 28 or 6 months.",
      ageHint: "For babies, write the age in months, for example 6 months.",
      orBook: "Already know when you want to come? Pick a date and time on the booking page.",
      orBookCta: "Pick a time",
      showMap: "Show map",
      infoTitle: "About Lotus",
      addressLabel: "Address",
      addressVal: "Jl. Pamularsih No. 90/100, Gisikdrono, West Semarang, Semarang 50149",
      opsLabel: "Operating Hours",
      opsVal: `Monday – Saturday: ${OPEN_EN} WIB\nSunday: Closed`,
      waLabel: "WhatsApp",
      igLabel: "Instagram",
      chatDirect: "Chat on WhatsApp Now 💬",
    },
    akupunkturPage: {
      eyebrow: "Therapy Services",
      title: "Medical & Aesthetic Acupuncture",
      desc: "Modern needle therapy using super-thin, sterile, single-use disposable needles. Combines body anatomy meridian points for physical healing and natural beauty.",
      cta: "Book Acupuncture Session",
      whatsAppPrompt: "Hello Lotus, I would like to book Acupuncture therapy",
      pricingTitle: "Acupuncture Rates",
      pricingDesc: "All procedures are performed by licensed practitioners using sterile single-use disposable needles.",
      session: "session",
      features: {
        title: "Why Choose Acupuncture at Lotus?",
        items: [
          {
            title: "Hygienic & Sterile",
            desc: "Ultra-thin single-use needles are discarded immediately in front of the patient."
          },
          {
            title: "Licensed Medical Staff",
            desc: "Handled by therapists holding official license to practice (SIPTA)."
          },
          {
            title: "Holistic Approach",
            desc: "Diagnosis covers physical anamnesis, pulse rate, and tongue inspection."
          }
        ]
      }
    },
    hidroterapiPage: {
      eyebrow: "Therapy Services",
      title: "Private Warm Water Hydrotherapy",
      desc: "Physical therapy exercises in a warm pool with a constant temperature of 32°C - 34°C. The buoyancy of water minimizes joint load, allowing you to move freely without pain.",
      cta: "Reserve Hydrotherapy Pool",
      whatsAppPrompt: "Hello Lotus, I would like to book Hydrotherapy",
      pricingTitle: "Hydrotherapy Health Investment",
      pricingDesc: "Private 1:1 sessions with trained instructors in a sterile, exclusive pool reserved only for you.",
      features: {
        title: "Advantages of Our Hydrotherapy",
        items: [
          {
            title: "Constant Water Temperature",
            desc: "Pool temperature is strictly monitored to maximize blood vessel relaxation."
          },
          {
            title: "100% Privacy",
            desc: "The pool is in a fully enclosed room, free from awkwardness or outside eyes."
          },
          {
            title: "Extremely Safe for Seniors",
            desc: "Minimized risk of falls thanks to the support of natural water buoyancy."
          }
        ]
      }
    },
    fisioterapiPage: {
      eyebrow: "Physical Rehabilitation",
      title: "Professional Medical Physiotherapy",
      desc: "Restore pain-free movement with science-based physiotherapy. We combine manual exercises (exercise therapy) with modern modality devices to treat muscle, joint, pinched nerve, and post-injury issues.",
      cta: "Consult Physiotherapy Now",
      whatsAppPrompt: "Hello Lotus, I would like to book Physiotherapy",
      pricingTitle: "Physiotherapy Session Rates",
      pricingDesc: "Treatments are customized based on physical condition diagnosis by a licensed physical therapist.",
      features: {
        title: "Why Choose Lotus Physiotherapy",
        items: [
          {
            title: "Modern & Complete Equipment",
            desc: "Including Ultrasound, TENS, Infrared, and the latest modalities."
          },
          {
            title: "Personalized Program",
            desc: "Therapist designs gradual exercise routines tailored to your specific healing target."
          },
          {
            title: "Home Exercise Education",
            desc: "Safe self-exercises are taught so recovery continues at home."
          }
        ]
      }
    },
    swimCoursePage: {
      eyebrow: "Education Program",
      title: "Swim Course (Private Swimming)",
      desc: "Learn to swim comfortably and confidently in a private warm water pool. Designed for children, pregnant mothers, adults, and seniors seeking to build physical endurance without pressure.",
      cta: "Register Swim Course",
      whatsAppPrompt: "Hello Lotus, I would like to register for the Swim Course",
      pricingTitle: "Private Swim Course Packages",
      pricingDesc: "Private 1-on-1 sessions with an experienced coach in a sterile warm pool.",
      features: {
        title: "Why Learn to Swim at Lotus?",
        items: [
          {
            title: "Warm Water Pool",
            desc: "Prevents muscle cramps, highly comfortable for babies and seniors."
          },
          {
            title: "100% Worry-Free Privacy",
            desc: "The pool is booked exclusively for you, free from interruptions."
          },
          {
            title: "Patient & Friendly Coach",
            desc: "Learning methods are tailored to your pace and comfort level."
          }
        ]
      }
    },
    tentangKamiPage: {
      eyebrow: "About Us",
      title: "Caring for Health in Semarang with a Personal and Professional Approach",
      desc: "Since 2014, Lotus has provided a comfortable, private, and personalized care experience through acupuncture, physiotherapy, and hydrotherapy. We believe each person has unique needs, conditions, and goals. Therefore, every treatment is delivered with tailored care, supported by certified professionals and pristine facilities.",
      missionTitle: "About Lotus",
      missionDesc1: "Lotus was born from the desire to create a healthcare space that focuses not only on medical action, but also on the patient's entire journey and experience.",
      missionDesc2: "We blend clinical professionalism with a calm and private atmosphere, allowing each patient to undergo their care with peace of mind and freedom. Beyond therapies, Lotus also offers our Swim Course as an active way to stay mobile and healthy.",
      valuesTitle: "What Guides Our Care",
      values: [
        {
          title: "Private",
          desc: "Every session is designed around patient privacy, including private therapy rooms and hydrotherapy pool used exclusively."
        },
        {
          title: "Personalized",
          desc: "Every body has unique needs. Treatment approaches are customized to each individual's physical condition, goals, and pace."
        },
        {
          title: "Comfortable",
          desc: "We foster a soothing and quiet environment so patients can experience each step of treatment in complete ease."
        },
        {
          title: "Clean & Pristine",
          desc: "Cleanliness and facility maintenance are fundamental to the Lotus experience, from single-use sterile needles to pool sanitization and medical waste management."
        }
      ],
      founderTitle: "Founded in 2014",
      founderName: "drg. Arini Jannata, S.Tr. Akup, MM",
      founderDesc1: "Lotus was founded in 2014 by drg. Arini Jannata with the vision of delivering professional, comfortable healthcare tailored to each patient's individual needs.",
      founderDesc2: "Over time, Lotus expanded to integrate acupuncture, physiotherapy, hydrotherapy, and a Swim Course to empower the community in maintaining health and staying active.",
      galleryTitle: "Our Space Gallery",
      galleryTag: "Facilities & Ambiance"
    },
    bookingFlow: {
      step: "Step",
      of: "of",
      prev: "Back",
      next: "Next",
      title: "Reserve Your Therapy at Lotus Semarang",
      subtitle: "Simple private booking system directly connected to our admin via WhatsApp.",
      tag: "Online Reservation",
      step1Title: "Which service do you need?",
      step2Title: "When would you like to visit?",
      step2LabelDay: "Select Date of Visit",
      step2LabelTime: "Select Time (GMT+7)",
      step2Notice: `*Operating hours: Monday – Saturday: ${OPEN_EN} (Sunday Closed).`,
      step3Title: "Patient Information Details",
      step3LabelName: "Patient's Full Name",
      step3PlaceholderName: "Enter your full name",
      step3LabelComplaint: "Main Complaint (Symptoms)",
      step3PlaceholderComplaint: "Example: Right knee joint pain when moving, or other health concerns",
      step3LabelNotes: "Additional Notes",
      step3PlaceholderNotes: "Any additional notes or specific preferences (optional)",
      step3LabelGender: "Gender",
      step3LabelAge: "Age",
      step3PlaceholderAge: "e.g. 28",
      genderFemale: "Female",
      genderMale: "Male",
      stepNames: ["Service", "Schedule", "Patient", "Confirm"],
      errDate: "Choose a visit date.",
      errPast: "This date has passed. Choose today or a later date.",
      errSunday: "The clinic is closed on Sundays. Choose Monday to Saturday.",
      errTime: "Choose a visit time.",
      errName: "Enter the patient's name.",
      errAge: "Enter the patient's age, for example 28 or 6 months.",
      ageHint: "For babies, write the age in months, for example 6 months.",
      errComplaint: "Describe the main complaint.",
      summaryGender: "Gender:",
      summaryAge: "Age:",
      summaryNotes: "Additional Notes:",
      step4Title: "Confirm Reservation",
      step4Subtitle: "Please review your therapy appointment details before sending confirmation.",
      summaryService: "Service:",
      summarySchedule: "Schedule:",
      summaryTime: "Therapy Time:",
      summaryPatient: "Patient Name:",
      summaryComplaint: "Complaint:",
      sendWhatsApp: "💬 Send via WhatsApp",
      waMessage: {
        intro: "Hello Lotus Semarang, I'd like to book a therapy schedule:",
        service: "Service",
        date: "Date",
        time: "Time",
        name: "Patient Name",
        complaint: "Complaint",
        notes: "Additional Notes",
        gender: "Gender",
        age: "Age",
        outro: "Please confirm availability. Thank you."
      }
    },
    a11y: {
      skipToContent: "Skip to main content",
      language: "Language",
      home: "Lotus Acupuncture, Hydrotherapy, Physiotherapy, home",
      mainMenu: "Main menu",
      closeGallery: "Close gallery",
      closePhoto: "Close photo",
      closeVideo: "Close video",
      photoCategories: "Photo categories",
      openPhoto: "Enlarge photo",
      playVideo: "Play video",
      quickActions: "Quick actions",
    },
    mobileCta: {
      reservasi: "Book",
      whatsapp: "WhatsApp",
      waText: "Hello Lotus Semarang, I would like to ask about available appointments.",
    },
    notFound: {
      title: "404 Page Not Found",
      subtitle: "The page you requested does not exist.",
      backHome: "Back to the frontpage"
    }
  }
};
