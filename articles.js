/* =========================================================
   Susan School — Daily Parenting News & Library Archive
   ---------------------------------------------------------
   To add a new daily article, copy the newest entry, paste it
   at the TOP of the list below, and edit the fields.
   The website automatically shows the newest article (by date)
   as "Today's Parenting Read" and lists every article in the
   Library Archive. No other file needs to change.

   Fields:
     id        unique slug (used in links)
     date      "YYYY-MM-DD"
     category  { en, id }
     readTime  { en, id }
     title     { en, id }
     summary   { en, id }
     body      { en: [blocks...], id: [blocks...] }
       block types:
         { type: "p",    text: "..." }            paragraph
         { type: "h",    text: "..." }            subheading
         { type: "list", items: ["...", "..."] }  bullet list
         { type: "tip",  text: "..." }            highlighted tip
   ========================================================= */
window.SUSAN_ARTICLES = [
  {
    id: "rainy-day-creative-family-moments-2026-12-29",
    date: "2026-12-29",
    category: { en: "Reading & Creativity", id: "Membaca & Kreativitas" },
    readTime: { en: "4 min read", id: "4 menit baca" },
    title: {
      en: "Turning Rainy Days into Creative Family Moments: Simple Reading & Drawing Habits for Ages 3–6",
      id: "Mengubah Hari Hujan Jadi Momen Kreatif Keluarga: Kebiasaan Membaca & Menggambar Sederhana untuk Usia 3–6 Tahun"
    },
    summary: {
      en: "When rain keeps everyone indoors, a cozy read-aloud, a little chat about feelings, and some tracing and coloring together can turn a gray afternoon into warm family time.",
      id: "Saat hujan membuat semua orang di dalam rumah, membacakan cerita dengan nyaman, mengobrol sedikit tentang perasaan, serta menarik garis dan mewarnai bersama bisa mengubah sore yang mendung menjadi waktu keluarga yang hangat."
    },
    body: {
      en: [
        { type: "p", text: "Rainy days can feel long, especially with little ones who have lots of energy. The good news is that a rainy afternoon doesn't need a big plan. A few simple habits — reading aloud, talking together, and drawing side by side — can make the day feel calm, cozy, and creative." },
        { type: "h", text: "1. Build a cozy read-aloud routine" },
        { type: "p", text: "Pick a comfortable spot, such as a sofa with a blanket or a cushion by the window where you can watch the rain together. Let your child choose the book, even if it is the same one again. Familiar stories help young children feel safe and confident." },
        { type: "list", items: [
          "Read slowly and use different voices for different characters.",
          "Pause to look at the pictures and ask, \"What do you see here?\"",
          "Let your child \"read\" by retelling the story in their own words.",
          "Keep it short if attention wanders — a few happy minutes still count."
        ] },
        { type: "h", text: "2. Talk about feelings through the story" },
        { type: "p", text: "Stories are a gentle way to talk about emotions. When a character feels excited, worried, or disappointed, pause and ask simple questions. This helps children aged 3–6 put words to their own feelings." },
        { type: "list", items: [
          "\"How do you think the little bear feels now?\"",
          "\"Have you ever felt like that?\"",
          "\"What could help the character feel better?\"",
          "Share your own feelings too, so your child sees that every feeling is okay to talk about."
        ] },
        { type: "h", text: "3. Trace and color together, without pressure" },
        { type: "p", text: "After reading, bring out paper, crayons, or a tracing and coloring book. Sit beside your child and draw too. The goal is to enjoy the process together, not to make a perfect picture." },
        { type: "list", items: [
          "Trace lines slowly with a finger first, then with a crayon.",
          "Let your child choose the colors, even unusual ones.",
          "Praise effort and ideas: \"I love how you made the raindrops!\"",
          "Avoid correcting how they hold the crayon or stay inside the lines — confidence grows with practice."
        ] },
        { type: "h", text: "4. Connect the story to their drawing" },
        { type: "p", text: "Invite your child to draw a favorite moment or character from the book, or to imagine what happens next. Then ask them to tell you about their picture. Drawing and storytelling together builds language, imagination, and fine motor skills in a playful way." },
        { type: "tip", text: "Rainy-day idea: make a small \"story corner\" with a blanket, a few books, and crayons. When it rains, your child already knows where the cozy creative time happens." },
        { type: "p", text: "Small, repeated moments matter more than perfect ones. With a warm story, a caring conversation, and a little drawing together, a rainy day can become a favorite family memory." }
      ],
      id: [
        { type: "p", text: "Hari hujan bisa terasa panjang, apalagi bersama si kecil yang punya banyak energi. Kabar baiknya, sore yang hujan tidak butuh rencana besar. Beberapa kebiasaan sederhana — membacakan cerita, mengobrol bersama, dan menggambar berdampingan — bisa membuat hari terasa tenang, nyaman, dan kreatif." },
        { type: "h", text: "1. Bangun rutinitas membacakan cerita yang nyaman" },
        { type: "p", text: "Pilih tempat yang nyaman, misalnya sofa dengan selimut atau bantal di dekat jendela agar bisa melihat hujan bersama. Biarkan anak memilih bukunya, walaupun itu buku yang sama lagi. Cerita yang sudah dikenal membantu anak kecil merasa aman dan percaya diri." },
        { type: "list", items: [
          "Bacalah perlahan dan gunakan suara berbeda untuk setiap tokoh.",
          "Berhenti sejenak untuk melihat gambar dan bertanya, \"Kamu lihat apa di sini?\"",
          "Biarkan anak \"membaca\" dengan menceritakan ulang kisahnya memakai kata-katanya sendiri.",
          "Tidak apa-apa berhenti lebih cepat jika perhatian anak mulai teralihkan — beberapa menit yang menyenangkan tetap berarti."
        ] },
        { type: "h", text: "2. Bicarakan perasaan lewat cerita" },
        { type: "p", text: "Cerita adalah cara lembut untuk membicarakan emosi. Saat seorang tokoh merasa senang, khawatir, atau kecewa, berhenti sejenak dan ajukan pertanyaan sederhana. Ini membantu anak usia 3–6 tahun menemukan kata untuk perasaannya sendiri." },
        { type: "list", items: [
          "\"Menurutmu, bagaimana perasaan beruang kecil itu sekarang?\"",
          "\"Pernahkah kamu merasa seperti itu?\"",
          "\"Apa yang bisa membuat tokoh itu merasa lebih baik?\"",
          "Ceritakan juga perasaanmu sendiri, agar anak melihat bahwa setiap perasaan boleh dibicarakan."
        ] },
        { type: "h", text: "3. Menarik garis dan mewarnai bersama, tanpa tekanan" },
        { type: "p", text: "Setelah membaca, siapkan kertas, krayon, atau buku aktivitas menarik garis dan mewarnai. Duduklah di samping anak dan ikut menggambar. Tujuannya adalah menikmati prosesnya bersama, bukan membuat gambar yang sempurna." },
        { type: "list", items: [
          "Telusuri garis perlahan dengan jari terlebih dahulu, lalu dengan krayon.",
          "Biarkan anak memilih warnanya, termasuk warna yang tidak biasa.",
          "Puji usaha dan idenya: \"Ibu/Ayah suka cara kamu menggambar tetesan hujannya!\"",
          "Hindari mengoreksi cara anak memegang krayon atau apakah warnanya keluar garis — rasa percaya diri tumbuh lewat latihan."
        ] },
        { type: "h", text: "4. Hubungkan cerita dengan gambarnya" },
        { type: "p", text: "Ajak anak menggambar momen atau tokoh favorit dari buku, atau membayangkan kelanjutan ceritanya. Lalu minta anak bercerita tentang gambarnya. Menggambar dan bercerita bersama membantu perkembangan bahasa, imajinasi, dan motorik halus dengan cara yang menyenangkan." },
        { type: "tip", text: "Ide hari hujan: buat \"pojok cerita\" kecil dengan selimut, beberapa buku, dan krayon. Saat hujan turun, anak sudah tahu di mana waktu kreatif yang nyaman itu berlangsung." },
        { type: "p", text: "Momen kecil yang dilakukan berulang lebih berarti daripada momen yang sempurna. Dengan cerita yang hangat, obrolan yang penuh perhatian, dan sedikit menggambar bersama, hari hujan bisa menjadi kenangan keluarga yang disukai." }
      ]
    }
  }
];
