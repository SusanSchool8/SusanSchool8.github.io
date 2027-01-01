/* =========================================================
   Susan School — Daily Parenting News & Library Archive
   ---------------------------------------------------------
   To add a new daily article, copy the newest entry, paste it
   at the TOP of the list below, and edit the fields.
   The website automatically shows the newest article (by date)
   as "Today's Parenting Read" and lists every article in the
   Library Archive. After editing, run:
     python3 tools/build-articles.py
   Then upload both articles.js and index.html.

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
  "id": "understanding-child-emotions-2027-01-01",
  "date": "2027-01-01",
  "category": {
    "en": "Emotions & Connection",
    "id": "Emosi & Kedekatan"
  },
  "readTime": {
    "en": "3 min read",
    "id": "3 menit baca"
  },
  "title": {
    "en": "Your Child Is Easiest to Read by Those Closest: New Research on Understanding Children's Emotions",
    "id": "Si Kecil Paling Mudah Dibaca oleh Orang Terdekat: Riset Baru tentang Memahami Emosi Anak"
  },
  "summary": {
    "en": "A new study in the Journal of Experimental Child Psychology found that parents and children read each other's emotional expressions more accurately than they read the expressions of strangers.",
    "id": "Sebuah riset baru di Journal of Experimental Child Psychology menemukan bahwa orang tua dan anak saling membaca ekspresi emosi dengan lebih tepat dibandingkan saat membaca ekspresi orang yang tidak dikenal."
  },
  "body": {
    "en": [
      {
        "type": "p",
        "text": "A new study in the Journal of Experimental Child Psychology found that parents and children read each other's emotional expressions more accurately than they read the expressions of strangers. The researchers came from Adelaide University, the University of Queensland and Victoria University of Wellington. In the experiment, parents and children took turns opening boxes with emotion-evoking objects: stickers (happy), a toy spider (scared), a broken photo (sad) and toy poop (disgust). Their partner then guessed what was inside from their facial expression. Parents were better at reading their own child's expressions than other adults were. Parents who didn't know a child did no better than adults without children. In other words, understanding a child's emotions grows from closeness and everyday interaction with that child, not just from being a parent."
      },
      {
        "type": "h",
        "text": "Practical tips for parents"
      },
      {
        "type": "list",
        "items": [
          "Set aside screen-free, face-to-face time every day. Playing, eating or telling stories while looking at each other helps you read your child's expressions better, and helps your child read yours.",
          "Play \"guess the face.\" Make a happy, scared, sad or disgusted face and let your child guess, then switch roles. It's a fun way to practice recognizing emotions.",
          "Name the feeling. When your child looks upset or scared, gently say what you see: \"You look surprised, don't you?\" This helps children recognize and express their emotions.",
          "Show your own emotions honestly and calmly. The study suggests emotional understanding grows both ways, so children also learn by reading their parents' faces."
        ]
      },
      {
        "type": "p",
        "text": "Source: Kye Palmer et al., \"Parent-child facial expression recognition: the role of familiarity in interactive contexts,\" Journal of Experimental Child Psychology (2027), DOI: 10.1016/j.jecp.2026.106696. Reported by Healthmedicinet, December 28, 2026 (https://healthmedicinet.com/familiar-children-emotional/)."
      }
    ],
    "id": [
      {
        "type": "p",
        "text": "Sebuah riset baru di Journal of Experimental Child Psychology menemukan bahwa orang tua dan anak saling membaca ekspresi emosi dengan lebih tepat dibandingkan saat membaca ekspresi orang yang tidak dikenal. Penelitinya berasal dari Adelaide University, University of Queensland, dan Victoria University of Wellington. Dalam percobaannya, orang tua dan anak bergantian membuka kotak berisi benda pemancing emosi: stiker (senang), mainan laba-laba (takut), foto rusak (sedih), dan mainan \"kotoran\" (jijik). Setelah itu mereka menebak isi kotak dari ekspresi wajah pasangannya. Orang tua lebih jago membaca ekspresi anaknya sendiri daripada orang dewasa lain. Orang tua yang tidak mengenal si anak juga tidak lebih jago daripada orang dewasa yang belum punya anak. Artinya, kemampuan memahami emosi anak tumbuh dari kedekatan dan interaksi sehari-hari dengan anak itu, bukan sekadar dari status sebagai orang tua."
      },
      {
        "type": "h",
        "text": "Tips praktis untuk Ayah & Bunda"
      },
      {
        "type": "list",
        "items": [
          "Sediakan waktu tatap muka tanpa gawai setiap hari. Main, makan, atau bercerita sambil saling menatap membantu Ayah/Bunda makin peka membaca ekspresi si Kecil, dan sebaliknya.",
          "Main \"tebak ekspresi\". Tunjukkan wajah senang, takut, sedih, atau jijik, lalu minta si Kecil menebak. Gantian juga. Permainan sederhana ini melatih kemampuan mengenali emosi dengan cara yang seru.",
          "Beri nama pada perasaan. Saat si Kecil terlihat kesal atau takut, ucapkan perasaannya dengan lembut: \"Kamu kelihatan kaget, ya?\" Dengan begitu anak belajar mengenali dan mengungkapkan emosinya.",
          "Tunjukkan emosi Ayah/Bunda dengan jujur dan tenang. Riset ini menunjukkan pemahaman emosi tumbuh dua arah, jadi anak juga belajar membaca wajah orang tuanya."
        ]
      },
      {
        "type": "p",
        "text": "Sumber: Kye Palmer dkk., \"Parent-child facial expression recognition: the role of familiarity in interactive contexts\", Journal of Experimental Child Psychology (2027), DOI: 10.1016/j.jecp.2026.106696. Diliput oleh Healthmedicinet, 28 Desember 2026 (https://healthmedicinet.com/familiar-children-emotional/)."
      }
    ]
  }
},
  {
    "id": "dialogic-reading-storytellers-2026-12-31",
    "date": "2026-12-31",
    "category": {
      "en": "Reading & Storytelling",
      "id": "Membaca & Bercerita"
    },
    "readTime": {
      "en": "3 min read",
      "id": "3 menit baca"
    },
    "title": {
      "en": "Let Your Little One Tell the Story: Dialogic Reading Builds Stronger Young Storytellers",
      "id": "Ajak Si Kecil Ikut Bercerita: Membaca Dialogis Bikin Anak Lebih Pintar Menyusun Cerita"
    },
    "summary": {
      "en": "A systematic review and meta-analysis in Frontiers in Education (published June 19, 2026), pooling 16 experimental studies with more than 1,800 preschoolers, found that dialogic reading (sharing a book while inviting the child to ask, answer, and retell) has a meaningful positive effect on children's narrative skills.",
      "id": "Kajian sistematis dan meta-analisis di jurnal Frontiers in Education (terbit 19 Juni 2026) yang merangkum 16 studi eksperimental dengan total lebih dari 1.800 anak prasekolah menemukan bahwa dialogic reading (membaca dialogis), yaitu membaca buku bersama sambil mengajak anak bertanya, menjawab, dan menceritakan ulang, memberi pengaruh positif yang nyata pada kemampuan bercerita (naratif) anak."
    },
    "body": {
      "en": [
        {
          "type": "p",
          "text": "A systematic review and meta-analysis in Frontiers in Education (published June 19, 2026), pooling 16 experimental studies with more than 1,800 preschoolers, found that dialogic reading (sharing a book while inviting the child to ask, answer, and retell) has a meaningful positive effect on children's narrative skills. The biggest gains were in building a story's structure (beginning, middle, end) and in cause-and-effect reasoning (\"why did that happen?\"). Storytelling skills in the preschool years are a key predictor of later reading comprehension and school success."
        },
        {
          "type": "h",
          "text": "4 Practical Tips for Parents"
        },
        {
          "type": "list",
          "items": [
            "Pause and ask. Mid-page, ask \"What do you think happens next?\" or \"Why is she sad?\" Give your child time to think before answering.",
            "Repeat and expand. If your child says \"The cat ran,\" reply, \"Yes, the cat ran fast because the thunder scared it!\" This builds vocabulary and models cause and effect.",
            "Let your child be the storyteller. When you finish, ask your little one to retell the story in their own words using the pictures: what happened at the beginning, the middle, and the end.",
            "Connect it to real life. \"Have you ever felt scared like him? What did you do?\" Stories become more meaningful, and your bond grows stronger, no screen needed."
          ]
        },
        {
          "type": "tip",
          "text": "Note: The review also found that digital/robotic formats appeared to show larger effects, but the authors stress this should be read with caution because few studies used them. The heart of it is still warm, two-way conversation between parent and child."
        },
        {
          "type": "p",
          "text": "Source: \"The effect of dialogic reading interventions on narrative skills in the preschool period: a systematic review,\" Frontiers in Education, June 19, 2026 — https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1817388/full"
        }
      ],
      "id": [
        {
          "type": "p",
          "text": "Kajian sistematis dan meta-analisis di jurnal Frontiers in Education (terbit 19 Juni 2026) yang merangkum 16 studi eksperimental dengan total lebih dari 1.800 anak prasekolah menemukan bahwa dialogic reading (membaca dialogis), yaitu membaca buku bersama sambil mengajak anak bertanya, menjawab, dan menceritakan ulang, memberi pengaruh positif yang nyata pada kemampuan bercerita (naratif) anak. Pengaruh terbesar terlihat pada kemampuan menyusun alur cerita (awal–tengah–akhir) dan penalaran sebab-akibat (\"kenapa itu terjadi?\"). Kemampuan bercerita di usia prasekolah adalah salah satu prediktor penting pemahaman membaca dan prestasi belajar anak di kemudian hari."
        },
        {
          "type": "h",
          "text": "4 Tips Praktis untuk Ayah & Bunda"
        },
        {
          "type": "list",
          "items": [
            "Berhenti sejenak dan bertanya. Di tengah halaman, tanyakan, \"Menurutmu, nanti apa yang terjadi?\" atau \"Kenapa dia sedih, ya?\" Beri anak waktu untuk berpikir sebelum menjawab.",
            "Ulangi dan kembangkan jawaban anak. Kalau anak bilang \"Kucingnya lari,\" sambut dengan \"Iya, kucingnya lari cepat karena takut sama suara petir!\" Ini menambah kosakata dan menunjukkan hubungan sebab-akibat.",
            "Biarkan anak menjadi pencerita. Setelah selesai, minta si kecil menceritakan ulang dengan kata-katanya sendiri sambil melihat gambar: apa yang terjadi di awal, di tengah, dan di akhir.",
            "Hubungkan dengan pengalaman sehari-hari. \"Kamu pernah takut juga seperti dia? Waktu itu kamu ngapain?\" Cerita jadi lebih bermakna dan bonding Ayah/Bunda dengan anak makin erat, tanpa perlu gadget."
          ]
        },
        {
          "type": "tip",
          "text": "Catatan: Studi ini juga melihat bahwa metode digital/robotik tampak memberi efek lebih besar, tetapi penulis menegaskan temuan itu perlu ditafsirkan hati-hati karena jumlah studinya masih sedikit. Kuncinya tetap interaksi hangat dan percakapan dua arah antara orang tua dan anak."
        },
        {
          "type": "p",
          "text": "Sumber: \"The effect of dialogic reading interventions on narrative skills in the preschool period: a systematic review\", Frontiers in Education, 19 Juni 2026 — https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.1817388/full"
        }
      ]
    }
  },
  {
    id: "screen-use-context-early-childhood-2026-12-30",
    date: "2026-12-30",
    category: { en: "Screen-Free Parenting", id: "Parenting Bebas Layar" },
    readTime: { en: "3 min read", id: "3 menit baca" },
    title: {
      en: "Not Just How Long: When and Where Kids Use Screens Matters Too",
      id: "Bukan Cuma Berapa Lama: Kapan & Di Mana Anak Menonton Layar Juga Penting"
    },
    summary: {
      en: "A study of 2,569 children in Hungary found that both the length of toddlers' screen time and the situations it happens in were linked to their development at age 3. Here are four simple screen-free habits to try at home.",
      id: "Studi terhadap 2.569 anak di Hungaria menemukan bahwa durasi dan situasi saat balita menatap layar berkaitan dengan tumbuh kembang mereka di usia 3 tahun. Ini empat kebiasaan sederhana bebas layar yang bisa dicoba di rumah."
    },
    body: {
      en: [
        { type: "p", text: "A long-term study of 2,569 children in Hungary (Cohort '18 Growing Up in Hungary) found that by 18 months, toddlers already averaged about 86 minutes of screen time a day. Only 14% had no screen exposure on a typical day." },
        { type: "p", text: "More screen time was linked to higher odds of delays at age 3 in communication, fine motor, problem-solving, and personal-social skills. Context mattered as well: screens given during chores, meals, bedtime, or to soothe the child were also linked to delays, especially in fine motor and problem-solving skills." },
        { type: "h", text: "Practical tips for parents" },
        { type: "list", items: [
          "Keep mealtimes screen-free. Chat with your child about the colors, tastes, and shapes of their food. It's fun language practice.",
          "Switch screens off at least 1 hour before bed. Read a picture book or sing together instead.",
          "When your child is upset, try calming them without a screen first: hug them, take slow breaths together, or name the feeling (\"You feel frustrated, don't you?\"). This helps children learn to manage their emotions.",
          "When you're busy at home, keep a \"play basket\" ready with blocks, crayons, or playdough. It builds fine motor skills and creativity without screens."
        ] },
        { type: "tip", text: "Source: Frontiers in Public Health (17 November 2026), \"Beyond screen time: how screen use context is associated with developmental outcomes in early childhood\" (https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2026.1934086/full). Note: the study relies on maternal reports and shows associations, not direct cause and effect." }
      ],
      id: [
        { type: "p", text: "Sebuah studi jangka panjang di Hungaria terhadap 2.569 anak (Cohort '18 Growing Up in Hungary) menemukan bahwa pada usia 18 bulan, anak rata-rata sudah menatap layar sekitar 86 menit per hari. Hanya 14% anak yang tidak terpapar layar sama sekali dalam sehari." },
        { type: "p", text: "Waktu layar yang lebih panjang berkaitan dengan risiko keterlambatan di usia 3 tahun pada kemampuan komunikasi, motorik halus, pemecahan masalah, dan sosial-personal. Selain lamanya, situasi saat anak memakai layar juga berpengaruh. Layar yang diberikan saat orang tua mengerjakan pekerjaan rumah, saat makan, menjelang tidur, atau untuk menenangkan anak juga berkaitan dengan keterlambatan, terutama pada motorik halus dan pemecahan masalah." },
        { type: "h", text: "Tips praktis untuk Ayah & Bunda" },
        { type: "list", items: [
          "Jadikan waktu makan bebas layar. Ajak anak mengobrol tentang warna, rasa, dan bentuk makanannya. Ini latihan bahasa yang menyenangkan.",
          "Matikan layar minimal 1 jam sebelum tidur. Ganti dengan membacakan buku cerita atau bernyanyi bersama.",
          "Saat anak rewel, coba tenangkan dulu tanpa layar: peluk, ajak tarik napas, atau beri nama perasaannya (\"Kamu sedang kesal, ya?\"). Cara ini membantu anak belajar mengelola emosi.",
          "Saat Bunda sibuk di rumah, siapkan \"keranjang main\" berisi balok, krayon, atau playdough. Kegiatan ini melatih motorik halus dan kreativitas tanpa layar."
        ] },
        { type: "tip", text: "Sumber: Frontiers in Public Health (17 November 2026), \"Beyond screen time: how screen use context is associated with developmental outcomes in early childhood\" (https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2026.1934086/full). Catatan: penelitian ini memakai laporan ibu dan menunjukkan keterkaitan, bukan sebab-akibat langsung." }
      ]
    }
  },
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
