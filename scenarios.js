/* Sales Kick-Start: dua perjalanan utama yang bersambung; situasi alternatif disimpan sebagai contoh boleh kembang.
 * Tiada harga atau prosedur tidak disahkan; penanda kurungan siku diisi di luar portal.
 */
window.KS_EXAMPLES = [
  {
    "id": "agent-perjalanan",
    "role": "BA",
    "title": "Perjalanan Pelanggan",
    "subtitle": "Satu perbualan berterusan daripada pertanyaan awal hingga urusan selepas jualan.",
    "category": "Perjalanan A–Z",
    "statusNote": "Skrip ini contoh pembelajaran. Harga, spesifikasi, syarat, kelulusan dan caj perlu dirujuk kepada maklumat syarikat yang sah.",
    "outcome": "Kenal pasti keperluan sebelum menawarkan produk, jelaskan terma tanpa mengelirukan, minta izin untuk susulan dan sahkan status melalui saluran rasmi.",
    "turns": [
      {
        "who": "action",
        "text": "Situasi: Puan Nadia menghantar WhatsApp selepas melihat perkongsian tentang penghawa dingin. Perbualan ini mengikuti orang yang sama daripada pertanyaan awal sehingga selepas pemasangan.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Assalamualaikum. Saya nampak posting penghawa dingin tadi. Masih ada pilihan bayaran bulanan?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam, Puan. 😊 Ada pilihan mengikut model dan pelan yang ditawarkan sekarang. Puan nak pasang untuk bilik tidur atau ruang tamu?",
        "stage": "rapport",
        "note": "Sambut pertanyaan dan mulakan dengan satu soalan yang relevan."
      },
      {
        "who": "prospect",
        "text": "Untuk bilik tidur. Anak saya selalu kata panas waktu malam.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Faham, puan. Kalau untuk bilik anak, kita cari pilihan yang selesa dan sesuai dengan ruang. Boleh saya tahu anggaran saiz bilik dan sama ada bilik itu kena matahari petang?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Lebih kurang 12 kali 12 kaki. Tak kena matahari sangat. Ada gambar model?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Terima kasih, puan. Ini contoh rupa model yang kita boleh pertimbangkan: [GAMBAR]. Saya sertakan juga penerangan ringkas: [VIDEO]. Untuk ciri produk, puan lebih utamakan penjimatan elektrik atau fungsi tambahan?",
        "stage": "presentation",
        "note": "Hantar media sebenar yang dibenarkan syarikat; jangan mendakwa spesifikasi tanpa semakan."
      },
      {
        "who": "prospect",
        "text": "Jimat elektrik lebih penting. Boleh bagi katalog supaya saya tengok juga?",
        "stage": "presentation"
      },
      {
        "who": "agent",
        "text": "Boleh, puan. Ini katalog rasmi yang sedang digunakan: [LINK CATALOGUE]. Saya boleh bantu tapis pilihan supaya puan tak perlu semak terlalu banyak model. Puan selesa dengan bajet bulanan sekitar berapa?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Kalau boleh bawah RM100. Tapi saya nak tahu sampai bila kena bayar.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Untuk [MODEL PILIHAN], bayaran bulanan ialah [HARGA BULANAN] selama [TEMPOH KONTRAK], dengan jumlah komitmen [JUMLAH KESELURUHAN], tertakluk pada pelan yang disahkan. Saya tak mahu puan tengok ansuran semata-mata. Puan lebih risau tentang bayaran setiap bulan atau tempoh kontraknya?",
        "stage": "presentation",
        "note": "Isi semua butiran mengikut dokumen syarikat terkini sebelum menghantar. Jangan sembunyikan jumlah keseluruhan."
      },
      {
        "who": "prospect",
        "text": "Tempoh tu agak lama juga. Kalau nak berhenti awal macam mana?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Itu soalan yang penting. Saya perlu semak syarat penamatan awal untuk pelan ini dahulu supaya tak tersalah beritahu. Adakah puan mahu saya kongsikan syarat bertulis sebelum puan buat keputusan?",
        "stage": "objection",
        "note": "Bantahan kontrak tidak diselesaikan dengan meyakinkan pelanggan tanpa fakta."
      },
      {
        "who": "prospect",
        "text": "Ya, saya nak baca syarat dulu. Lagi satu, pemasangan termasuk sekali ke?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Baik, saya akan kongsikan syarat rasmi yang berkaitan: [DOKUMEN TERMA]. Untuk pemasangan, saya perlu semak apa yang termasuk dalam pakej dan caj tambahan jika diperlukan. Rumah puan sudah ada tempat pemasangan dan punca elektrik yang sesuai?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Tempat ada. Tapi saya masih nak bincang dengan suami pasal komitmen tu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Sudah tentu, puan. Keputusan begini elok dibincangkan bersama. Saya boleh susunkan model, jumlah bayaran dan syarat dalam satu ringkasan supaya mudah puan berdua nilai. Ada perkara khusus yang suami puan mungkin mahu tahu?",
        "stage": "objection",
        "note": "Hormati keputusan bersama; jangan cuba memintas persetujuan pasangan."
      },
      {
        "who": "prospect",
        "text": "Dia biasanya tanya tentang waranti dan kalau rosak nanti siapa urus.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Baik. Saya akan semak tempoh waranti, skop perlindungan dan cara membuat aduan bagi model yang puan pilih. Kalau semua maklumat itu jelas, puan mahu saya hantar ringkasannya di sini?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Boleh. Saya baca malam nanti ya.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Baik, puan. Saya hantar ringkasan serta dokumen rasmi dahulu: [DOKUMEN TERMA]. Puan boleh semak dengan tenang. Sesuai kalau saya bertanya khabar sekali lagi selepas puan berbincang?",
        "stage": "followup",
        "note": "Minta izin sebelum menjadualkan susulan."
      },
      {
        "who": "prospect",
        "text": "Boleh, esok petang. Terima kasih.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Keesokan petang, selepas waktu yang dipersetujui, Agent membuat susulan. Dalam situasi sebenar, jangan menghantar mesej berulang-ulang tanpa persetujuan.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Assalamualaikum, puan. Saya ikut masa yang puan cadangkan semalam. Selepas puan dan suami semak ringkasan itu, ada soalan yang saya boleh bantu jelaskan?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Waalaikumussalam. Kami dah bincang. Kalau ikut syarat yang awak hantar, kami nak teruskan. Apa langkah seterusnya?",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Terima kasih, puan. Sebelum memohon, kita semak sekali lagi model, bayaran, tempoh dan syarat utama. Jika puan sudah setuju, permohonan dibuat melalui saluran rasmi dan maklumat peribadi hanya diberi di sana. Puan mahu saya kongsikan pautan permohonan?",
        "stage": "closing"
      },
      {
        "who": "prospect",
        "text": "Ya, boleh.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Ini saluran permohonan rasmi: [LINK PERMOHONAN]. Puan boleh ikuti arahan di situ. Jangan hantarkan kata laluan atau kod pengesahan kepada saya. Jika ada langkah yang kurang jelas, boleh puan maklumkan bahagian mana?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Saya dah hantar permohonan. Dekat situ tulis sedang diproses.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Terima kasih maklumkan, puan. Status “sedang diproses” belum bermaksud diluluskan. Saya akan bantu puan semak melalui saluran rasmi. Ada apa-apa permintaan tambahan yang tertera pada sistem?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Setakat ni tak ada. Saya tunggu dulu.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Beberapa hari kemudian, keputusan rasmi diperoleh melalui saluran syarikat. Contoh ini mengandaikan permohonan diluluskan; dalam dunia sebenar, Agent mesti mengesahkan status dahulu.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Puan, saya sudah semak status melalui saluran rasmi dan permohonan puan diluluskan. Selepas ini ada urusan perjanjian serta pemasangan mengikut arahan syarikat. Adakah pihak yang mengurus jadual sudah menghubungi puan?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Ada. Mereka kata pemasangan hari Jumaat.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Baik, puan. Simpan pengesahan jadual itu untuk rujukan. Jika ada perubahan, puan boleh hubungi saluran rasmi yang diberikan. Ada apa-apa perkara tentang lokasi pemasangan yang masih perlu puan semak?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Tak ada. Hari Jumaat tu pun dah selesai pasang. Anak saya dah boleh tidur selesa. 😊",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, lega dengar begitu, puan. 😊 Terima kasih kerana memberi kepercayaan. Untuk penggunaan atau servis selepas ini, rujuk maklumat waranti rasmi yang disertakan. Ada apa-apa fungsi yang puan mahu saya bantu terangkan?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Setakat ni semua okey. Terima kasih banyak.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Sama-sama, puan. Semoga bermanfaat untuk seisi rumah. Jika ada masalah kemudian hari, saya sedia bantu tunjukkan saluran sokongan yang betul. 😊",
        "stage": "aftersales"
      },
      {
        "who": "action",
        "text": "Urusan pelanggan selesai. Status jualan dan kelayakan komisen hanya ditentukan melalui rekod rasmi syarikat, bukan berdasarkan chat semata-mata.",
        "stage": "aftersales"
      }
    ]
  },
  {
    "id": "leader-perjalanan",
    "role": "BL",
    "title": "Perjalanan Membimbing Ejen",
    "subtitle": "Satu kronologi daripada calon bertanya hingga Agent menyelesaikan jualan pertamanya.",
    "category": "Perjalanan A–Z",
    "statusNote": "Pendaftaran, orientasi, pengenalan diri dan takrif jualan yang diiktiraf mungkin berbeza mengikut perniagaan. Sahkan prosedur semasa.",
    "outcome": "Bimbing Agent berdasarkan keadaan sebenar: sokong langkah kecil, semak status, tangani bantahan dan pastikan pelanggan dilayani dengan amanah.",
    "turns": [
      {
        "who": "action",
        "text": "Situasi: Leader menerima mesej daripada Amir yang berminat menyertai pasukan. Satu perbualan yang sama diteruskan daripada calon, pendaftaran, orientasi, bimbingan hingga jualan pertama.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Assalamualaikum. Saya Amir. Nampak perkongsian peluang menjadi ejen. Kalau saya baru nak cuba, boleh ke?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam, Amir. 😊 Boleh kita bincangkan peluang ini dan syarat penyertaan yang sebenar. Amir sedang cari kerja sambilan atau mahu mempertimbangkan bidang jualan secara lebih serius?",
        "stage": "rapport"
      },
      {
        "who": "prospect",
        "text": "Sambilan dulu. Saya bekerja siang, tak pernah buat jualan.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Faham. Kalau masih bekerja, kita perlu cari cara yang realistik mengikut masa Amir. Boleh saya tahu perkara yang paling merisaukan Amir—masa, belajar produk atau bercakap dengan pelanggan?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Bercakap dengan orang. Saya takut bila orang tanya macam-macam, saya tak boleh jawab.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Itu kebimbangan yang biasa bagi orang yang baru bermula. Amir tak perlu hafal semua jawapan; kita belajar mencari maklumat yang tepat dan bertanya bila tak pasti. Amir lebih selesa bermula dengan WhatsApp atau berjumpa orang secara terus?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "WhatsApp dulu. Tapi kerja ni sebenarnya macam mana? Ada penerangan rasmi?",
        "stage": "presentation"
      },
      {
        "who": "agent",
        "text": "Tugas asas ejen ialah membantu pelanggan memahami produk dan mengurus pertanyaan hingga proses jualan mengikut syarat syarikat. Pendapatan bergantung pada transaksi yang layak, bukan gaji yang dijamin. Ini penerangan rasmi: [LINK PENERANGAN]. Amir nak faham tugas harian dahulu atau cara pengiraan komisen?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Tugas harian dulu. Kalau sesuai saya nak daftar.",
        "stage": "presentation"
      },
      {
        "who": "agent",
        "text": "Secara ringkas, ejen belajar satu kategori produk, memperkenalkannya secara beretika dan membantu prospek yang bertanya. Kita juga buat susulan apabila pelanggan bersetuju. Jika Amir mahu mencuba, nak saya terangkan syarat penyertaan dan proses pendaftaran rasmi?",
        "stage": "closing"
      },
      {
        "who": "prospect",
        "text": "Boleh. Saya nak cuba mohon.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Baik. Kita semak kelayakan terlebih dahulu. Proses pendaftaran dibuat melalui saluran rasmi syarikat, bukan dengan menghantar dokumen sensitif kepada saya dalam chat. Amir sudah mempunyai e-mel aktif untuk urusan ini?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Ada. Nanti saya daftar guna e-mel sendiri.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Bagus. Ini pautan permohonan rasmi: [LINK PENDAFTARAN]. Ikuti arahan pengesahan yang dihantar kepada Amir. Jangan kongsi kata laluan atau kod pengesahan dengan sesiapa. Boleh maklumkan selepas permohonan dihantar?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Dah isi dan submit. Sekarang saya dah jadi ejen ke?",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Belum semestinya, Amir. Permohonan yang dihantar perlu melalui semakan dan keputusan rasmi. Kita tunggu pengesahan dahulu. Dalam portal itu, status yang Amir nampak sekarang apa?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Status sedang diproses. Saya tak dapat ID lagi.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Kalau masih diproses, itu belum bermaksud akses patut tersedia. Semak e-mel rasmi jika ada tindakan tambahan. Jika status sudah diluluskan tetapi ID belum diterima, kita hubungi saluran bantuan syarikat. Boleh Amir beritahu kalau status berubah nanti?",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Kemudian status rasmi menunjukkan Amir diluluskan. Leader menyemak maklumat itu sebelum meneruskan urusan onboarding.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, Amir. Status permohonan sudah diluluskan. Selamat datang ke pasukan! 😊 Langkah pertama kita pastikan akses sistem berfungsi. Amir dah boleh log masuk ke portal ejen?",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Dah boleh masuk. Saya kena buat apa sekarang? Ada sesi penerangan dulu ke?",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Kita semak dahulu sesi orientasi atau pengenalan yang memang disediakan oleh syarikat. Ada perniagaan yang menetapkan sesi tertentu, ada yang berbeza prosesnya. Saya juga akan bantu Amir pilih satu produk untuk mula belajar. Amir lebih selesa hadir sesi penerangan atau mulakan dengan panduan ringkas dahulu?",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Kalau ada sesi saya ikut. Tapi saya malu nak buat posting umumkan diri jadi ejen.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Tak mengapa, Amir. Aktiviti memperkenalkan diri boleh dibuat mengikut keselesaan dan panduan syarikat; ia tak semestinya perlu dibuat dengan cara yang sama untuk semua orang. Amir mahu mula dengan mesej kepada beberapa kenalan yang memang selesa berbual, atau sediakan posting ringkas dahulu?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Mesej kenalan dahulu. Saya rasa lebih yakin kalau fokus satu produk.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Setuju. Kita pilih satu produk yang Amir sendiri boleh jelaskan kegunaannya, kemudian semak harga, syarat dan bahan rasmi. Daripada produk yang ada, kategori mana Amir paling kenal?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Penghawa dingin. Rumah saya pun pakai. Saya ada gambar bahan dari team.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Baik. Sebelum kongsi, semak bahan itu masih diluluskan dan tidak mengandungi promosi tamat tempoh. Amir boleh mulakan dengan penerangan ringkas bersama [GAMBAR] atau [VIDEO]. Mahu saya bantu susun satu mesej pengenalan yang santai?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Boleh. Saya dah cuba hantar pada kawan saya. Dia balas, “Berapa harga sebulan?”",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Bagus, Amir. Jawab soalan harga dengan angka semasa yang disahkan, bersama tempoh dan jumlah komitmen. Kemudian tanya penggunaan pelanggan supaya cadangan lebih tepat. Untuk ruang apa kawan Amir nak guna penghawa dingin itu?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Dia kata untuk bilik tidur. Lepas saya bagi anggaran pelan, dia kata kontrak lama sangat.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Bantahan itu memang perlu dijawab secara telus. Jangan kecilkan tempoh atau sekadar sebut ansuran rendah. Kita semak syarat penamatan dan jumlah keseluruhan dahulu. Adakah Amir sudah mempunyai dokumen rasmi untuk pelan yang dia tanya?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Saya dah semak dokumen dan hantar ringkasan. Dia kata nak bincang dengan pasangan dulu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Bagus sebab Amir beri maklumat yang lengkap. Hormati masa dia berbincang. Boleh Amir tanya sama ada dia perlukan perbandingan ringkas untuk dibawa berbincang, dan bila sesuai untuk dihubungi semula?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Saya tanya elok-elok. Dia kata boleh follow-up esok petang.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Baik. Catat masa yang dia setuju, kemudian susuli dengan satu soalan yang membantu, bukan mesej promosi yang berulang. Amir mahu saya semak ayat susulan sebelum dihantar esok?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Esok saya follow-up. Dia balas yang dia dan pasangan dah faham syarat, nak teruskan permohonan.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, itu perkembangan yang baik. Tapi jangan anggap sudah selesai jualan. Pastikan pelanggan faham semula produk, kos dan terma, kemudian gunakan saluran permohonan rasmi. Adakah pelanggan sudah bersedia menerima pautan proses tersebut?",
        "stage": "closing"
      },
      {
        "who": "prospect",
        "text": "Ya. Saya dah beri [LINK PERMOHONAN]. Dia isi sendiri dan sekarang status sedang disemak.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Bagus. Pastikan Amir tidak meminta kata laluan, kod pengesahan atau dokumen sensitif dalam chat ini. Jika pelanggan bertanya, kita semak status melalui sistem rasmi, bukan menjanjikan kelulusan. Ada notis tindakan tambahan pada permohonan itu?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Tak ada notis. Beberapa hari kemudian status lulus, pelanggan dah tandatangan perjanjian.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Tahniah, Amir. Sekarang semak urusan penyerahan atau pemasangan mengikut prosedur semasa. Adakah pelanggan sudah menerima jadual daripada pihak berkaitan?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Sudah, dan pemasangan pun selesai semalam. Saya dah dapat first sale ke?",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Amir sudah membantu pelanggan melalui banyak langkah dengan baik. Untuk menentukan sama ada ia diiktiraf sebagai jualan pertama dan layak dikira komisen, kita mesti semak status transaksi rasmi. Amir boleh tunjukkan status umum yang tertera dalam portal tanpa berkongsi data pelanggan?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Saya semak tadi, status jualan telah disahkan dalam rekod rasmi.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, tahniah atas jualan pertama yang disahkan! 🎉 Kita juga perlu pastikan pelanggan tahu saluran servis dan cara mendapatkan bantuan. Selepas pengalaman ini, bahagian mana Amir rasa paling mencabar untuk kita baiki bagi jualan seterusnya?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Menjawab bantahan kontrak. Tapi saya dah lebih faham sekarang.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Itu perkembangan yang baik. Kita boleh jadikan pengalaman tadi sebagai contoh untuk latihan yang lebih yakin. Minggu ini, Amir mahu kita berlatih dua contoh bantahan atau menyemak prospek seterusnya dahulu?",
        "stage": "coaching"
      },
      {
        "who": "action",
        "text": "Matlamat tercapai: Agent memahami perjalanan sebenar, bukan hanya berjaya menghantar borang. Semua komisen, status dan SOP perlu disemak mengikut syarikat masing-masing.",
        "stage": "aftersales"
      }
    ]
  }
];
window.KS_BRANCHES = [
  {
    "id": "objection-price",
    "role": "BA",
    "title": "Harga terlalu mahal",
    "turns": [
      {
        "who": "prospect",
        "text": "Mahalnya. Saya rasa tak mampu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Saya faham. Komitmen bulanan memang kena ikut kemampuan. Boleh saya tahu, yang lebih membimbangkan ialah jumlah bayaran setiap bulan atau tempoh komitmen keseluruhan?",
        "note": "Kenal pasti punca bantahan sebelum memberikan promosi atau harga alternatif.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Dua-dua. Saya takut bayar tiap-tiap bulan nanti.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Kalau dua-dua merisaukan, lebih baik kita semak kemampuan dan jumlah kos penuh dulu. Jika bajet belum sesuai, tak mengapa tangguh. Mahu saya bantu susun perkara yang perlu dibandingkan supaya saudara boleh buat keputusan dengan tenang?",
        "note": "Kemampuan membayar lebih penting daripada memenuhi sasaran mendapat persetujuan.",
        "stage": "objection"
      },
      {
        "who": "action",
        "text": "Jika pelanggan benar-benar tidak mampu, hentikan usaha memujuk. Hanya cadangkan pilihan lain jika pilihan itu sah, sesuai dan tidak membebankan.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar membezakan kekangan kewangan daripada keraguan tentang nilai sesuatu produk."
  },
  {
    "id": "objection-think",
    "role": "BA",
    "title": "Saya nak fikir dulu",
    "turns": [
      {
        "who": "prospect",
        "text": "Saya fikir-fikir dulu ya.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Boleh, tentu sekali. Jika ada maklumat yang masih kurang jelas, saya boleh bantu jelaskan tanpa mendesak keputusan. Bahagian mana yang saudara mahu semak dahulu—produk, harga atau perjanjian?",
        "note": "Tanya sama ada wujud persoalan yang belum terjawab, bukan mendesak keputusan.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Saya nak tengok bajet keluarga dulu.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Itu keputusan yang wajar. Ambil masa semak bajet keluarga dahulu. Saya boleh sediakan ringkasan bayaran dan tempoh yang telah disahkan. Saudara lebih selesa saya hantarkan ringkasan itu sekarang, atau kita berhenti di sini dahulu?",
        "note": "Berikan maklumat, hormati masa pelanggan dan jangan mereka-reka had promosi.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Tanya dahulu sama ada pelanggan selesa dihubungi semula dan bila masa yang sesuai. Jika tidak, hormati keputusan tersebut.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar bertanya dengan sopan tanpa menganggap pelanggan mesti membeli hari ini."
  },
  {
    "id": "objection-spouse",
    "role": "BA",
    "title": "Nak bincang dengan pasangan",
    "turns": [
      {
        "who": "prospect",
        "text": "Saya kena bincang dengan suami saya dulu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Baik, saya faham. Pembelian yang melibatkan komitmen bulanan memang elok dibincangkan bersama. Ada maklumat tertentu yang suami puan mungkin mahu tahu, seperti kos penuh, waranti atau pemasangan?",
        "note": "Jangan mempersenda atau menidakkan keperluan berbincang dengan pasangan.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Dia mesti nak tahu berapa lama dan kalau rosak macam mana.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Saya boleh sediakan ringkasan tempoh bayaran dan saluran servis berdasarkan syarat pelan yang disahkan. Puan boleh semak bersama dahulu. Maklumat mana paling membantu untuk saya ringkaskan—kos penuh atau perlindungan servis?",
        "note": "Berikan bahan yang membantu keputusan tanpa menjanjikan waranti yang belum disahkan.",
        "stage": "objection"
      },
      {
        "who": "action",
        "text": "Tawarkan perbincangan bersama hanya jika pelanggan sendiri bersetuju. Jangan menghubungi pasangan tanpa kebenaran.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar menghormati keputusan bersama dan memberi bahan yang mudah dibandingkan."
  },
  {
    "id": "objection-compare",
    "role": "BA",
    "title": "Jenama lain lebih murah",
    "turns": [
      {
        "who": "prospect",
        "text": "Kat kedai lain ada model lagi murah. Kenapa saya perlu ambil yang ini?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Soalan yang bagus. Kalau mahu banding secara adil, kita boleh semak kapasiti, ciri, waranti, pemasangan dan jumlah kos keseluruhan. Model yang Encik/Cik tengok itu ada spesifikasi yang sama?",
        "note": "Mulakan dengan fakta yang boleh dibandingkan, bukan serangan terhadap jenama lain.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Yang lain bayar tunai, yang ini bayar bulanan.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Betul, bayaran tunai dan bulanan perlu dibandingkan pada jumlah keseluruhan, bukan ansuran sahaja. Saya boleh jelaskan perbezaan itu secara telus. Saudara mahu mula dengan jumlah kos atau ciri produknya?",
        "note": "Bezakan pembiayaan ansuran dan bayaran tunai tanpa menyembunyikan kos.",
        "stage": "presentation"
      },
      {
        "who": "action",
        "text": "Jika pakej pesaing lebih sesuai, tidak perlu memaksa pelanggan menukar keputusan. Kepercayaan jangka panjang lebih bernilai.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar membuat perbandingan yang adil, bukan memburukkan pesaing."
  },
  {
    "id": "objection-contract",
    "role": "BA",
    "title": "Kontrak terlalu panjang",
    "turns": [
      {
        "who": "prospect",
        "text": "Lama sangat kontrak tu. Kalau saya berhenti awal macam mana?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Saya faham kerisauan itu. Untuk penamatan awal, saya perlu rujuk klausa rasmi bagi pelan berkenaan dahulu. Saudara lebih risau tentang tempoh komitmen atau sebarang caj jika menamatkan lebih awal?",
        "note": "Jangan mereka-reka penalti, pengecualian atau hak pembatalan.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Okay. Saya nak tahu jumlah keseluruhan sekali.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Baik. Saya akan semak bayaran bulanan, tempoh dan jumlah keseluruhan menggunakan maklumat yang disahkan. Mahu saya susun semuanya dalam satu ringkasan supaya mudah dibandingkan?",
        "note": "Bantahan kontrak diselesaikan melalui ketelusan, bukan pengalihan perhatian kepada ansuran rendah.",
        "stage": "presentation"
      },
      {
        "who": "action",
        "text": "Dapatkan rujukan terma rasmi jika terdapat pertanyaan tentang penamatan, pemilikan atau caj tambahan. Jangan meneka.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar menjelaskan tempoh, jumlah bayaran dan syarat sebelum pelanggan bersetuju."
  },
  {
    "id": "objection-installation",
    "role": "BA",
    "title": "Pemasangan dan servis",
    "turns": [
      {
        "who": "prospect",
        "text": "Kata pemasangan percuma, tapi kalau rumah saya kena tambah paip macam mana?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Pemasangan standard mungkin termasuk dalam pelan, tetapi kerja atau bahan tambahan bergantung pada keadaan lokasi. Supaya saya boleh semak skopnya, boleh puan terangkan sama ada pemasangan memerlukan tambahan paip atau pendawaian?",
        "note": "Bezakan perkataan percuma untuk kerja standard daripada semua situasi pemasangan.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Kalau aircond rosak pula, siapa datang?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Kita perlu rujuk waranti dan saluran servis rasmi model yang puan pilih. Saya boleh semak siapa yang mengurus aduan serta syarat perlindungan yang terpakai. Puan mahu saya susun cara menghubungi pihak servis juga?",
        "note": "Jangan menjanjikan servis atau penggantian percuma melebihi skop rasmi.",
        "stage": "objection"
      },
      {
        "who": "action",
        "text": "Semak jadual caj dan saluran servis semasa sebelum memberikan angka atau janji khusus kepada pelanggan.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar membezakan pemasangan standard, caj tambahan serta perlindungan waranti."
  },
  {
    "id": "objection-ghosting",
    "role": "BA",
    "title": "Prospek senyap selepas bertanya",
    "turns": [
      {
        "who": "action",
        "text": "Seorang pelanggan sudah meminta harga dan katalog, tetapi tidak membalas selepas menerima maklumat. Beberapa hari berlalu tanpa persetujuan untuk dihubungi berkali-kali.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Salam. Saya nak pastikan penerangan produk yang dikongsi tempoh hari jelas. Kalau masih ingin bandingkan pilihan, saya sedia bantu. Ada perkara yang masih saudara mahu tahu, atau belum sesuai untuk sambung sekarang?",
        "note": "Satu susulan yang relevan biasanya lebih baik daripada beberapa mesej mendesak.",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Terima kasih. Saya tangguh dulu ya.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Baik, terima kasih maklumkan. Saya hormati keputusan saudara. Kalau mahu sambung semula nanti, boleh hubungi saya apabila sesuai. 😊",
        "note": "Tidak perlu menganggap setiap tangguhan sebagai jemputan untuk terus menghubungi.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Rekod keputusan pelanggan. Jika diminta tidak dihubungi, hentikan susulan dan jangan jadualkan peringatan baharu.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar membuat susulan yang memberi nilai tanpa menghantar mesej bertubi-tubi."
  },
  {
    "id": "leader-objection-new",
    "role": "BL",
    "title": "Tiada pengalaman menjual",
    "turns": [
      {
        "who": "prospect",
        "text": "Saya tak pernah jual barang langsung. Takut tak boleh buat.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Itu kebimbangan yang wajar. Pengalaman bukan satu-satunya perkara penting, tetapi kita tetap perlu belajar cara membantu pelanggan. Saya boleh terangkan tugasan dan sokongan yang benar-benar tersedia. Yang saudara paling risau, produk atau cara bercakap dengan orang?",
        "note": "Elakkan dakwaan sesiapa pasti berjaya atau boleh memperoleh pendapatan tanpa usaha.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Kena buat live hari-hari ke?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Tidak semestinya semua ejen menggunakan saluran yang sama; kita perlu semak syarat perniagaan masing-masing. Saudara lebih selesa mulakan dengan perbualan WhatsApp, kandungan ringkas atau aktiviti bersemuka?",
        "note": "Jangan mencipta syarat aktiviti wajib yang belum disahkan.",
        "stage": "coaching"
      },
      {
        "who": "action",
        "text": "Terangkan struktur komisen dan syarat rasmi berdasarkan skim semasa. Beri peluang calon membuat keputusan tanpa tekanan.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar menerangkan peluang secara realistik tanpa menjanjikan pendapatan."
  },
  {
    "id": "leader-objection-time",
    "role": "BL",
    "title": "Tak cukup masa",
    "turns": [
      {
        "who": "prospect",
        "text": "Saya kerja shift, memang tak sempat nak posting dan layan customer.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Faham. Saya tak mahu bagi tugasan yang membebankan. Boleh saya tahu berapa banyak masa yang realistik untuk saudara peruntukkan dalam seminggu, jika masih mahu cuba?",
        "note": "Dengar dahulu sebelum menganggap Agent tidak komited.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Mungkin satu jam hari Ahad sahaja.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Kalau begitu, kita boleh cuba satu perkara kecil pada hari Ahad, contohnya fahami satu produk dan siapkan satu pengenalan ringkas. Adakah saudara selesa mencuba cara itu dahulu, atau lebih baik tangguh sehingga jadual lebih lapang?",
        "note": "Bimbing mengikut kapasiti sebenar, bukan membandingkan Agent baharu dengan orang berpengalaman.",
        "stage": "coaching"
      },
      {
        "who": "action",
        "text": "Tetapkan susulan hanya jika Agent bersetuju. Jangan melabel mereka malas kerana mempunyai komitmen lain.",
        "stage": "followup"
      }
    ],
    "subtitle": "Belajar mengenal pasti halangan sebenar dan menyusun langkah kecil yang dipersetujui."
  },
  {
    "id": "leader-agent-kurang-aktif",
    "role": "BL",
    "title": "Agent kurang aktif",
    "subtitle": "Memahami sebab Agent berhenti bergerak dan menyusun tindakan yang dipersetujui.",
    "turns": [
      {
        "who": "action",
        "text": "Situasi: Agent berdaftar dua minggu lalu tetapi belum berkongsi aktiviti. Leader belum tahu sama ada ejen menghadapi masalah, tidak berminat atau sibuk.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Assalamualaikum. 😊 Saya nak bertanya khabar tentang perjalanan saudara selepas menyertai pasukan. Apa yang paling mencabar setakat ini—memahami produk, mencari prospek atau mengurus masa?",
        "note": "Elakkan terus melabel Agent malas atau tidak komited.",
        "stage": "rapport"
      },
      {
        "who": "prospect",
        "text": "Waalaikumussalam. Saya sebenarnya blur nak mula dari mana. Banyak sangat bahan.",
        "stage": "rapport"
      },
      {
        "who": "agent",
        "text": "Terima kasih sebab berterus terang. Kita tak perlu hadap semua bahan sekali gus. Kalau kita pilih satu langkah kecil dahulu, saudara lebih selesa belajar satu produk atau cuba satu posting?",
        "note": "Kurangkan beban, bukannya menambah tugasan latihan.",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Takut orang tak reply pula.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Memang boleh berlaku orang tidak membalas. Tujuan awal ialah belajar memulakan perbualan dengan sopan dan memahami respons pelanggan. Ada kenalan yang saudara rasa selesa untuk mula berlatih tanpa mendesak?",
        "note": "Bina keyakinan melalui tindakan kecil yang boleh dicapai.",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Saya kerja shift. Masa pun tak menentu.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Faham, kita susun ikut jadual saudara. Berapa minit yang realistik untuk saudara luangkan dalam seminggu, dan hari apa paling sesuai?",
        "note": "Hormati situasi Agent dan elakkan tekanan yang tidak realistik.",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Malam Ahad saya boleh cuba.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Baik, malam Ahad kita cuba satu tindakan kecil. Saya boleh kongsikan contoh pengenalan dan satu bahan produk yang sudah disahkan. Saudara mahu saya semak draf sebelum saudara siarkan?",
        "note": "Tetapkan susulan yang dipersetujui, bukan memantau setiap masa.",
        "stage": "coaching"
      },
      {
        "who": "action",
        "text": "Leader: catat masa susulan hanya dengan persetujuan Agent. Jika mereka mahu berehat atau berhenti, hormati keputusan dan bantu mendapatkan penjelasan proses rasmi jika perlu.",
        "stage": "followup"
      }
    ]
  },
  {
    "id": "agent-pelanggan-tangguh",
    "role": "BA",
    "title": "Pelanggan mahu menangguhkan permohonan",
    "subtitle": "Menghormati keputusan dan menjelaskan langkah semakan rasmi jika permohonan sudah dihantar.",
    "turns": [
      {
        "who": "prospect",
        "text": "Saya dah isi permohonan tapi saya rasa nak tangguh dulu. Boleh ke?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Boleh kita semak dahulu, puan. Status permohonan mungkin berbeza mengikut peringkat proses, jadi saya tak mahu menjanjikan pembatalan tanpa semakan. Di portal, status semasa masih diproses atau sudah diluluskan?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Masih diproses. Saya belum pasti dengan komitmen bulanan.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Terima kasih berterus terang. Kita rujuk proses rasmi untuk menghentikan atau menarik balik permohonan, jika dibenarkan pada status itu. Jika puan tidak mahu meneruskan, saya hormati keputusan itu. Mahu saya kongsikan saluran rasmi untuk puan membuat semakan?",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Semak status dan prosedur pembatalan rasmi. Jangan menganggap semua permohonan boleh dibatalkan pada bila-bila masa atau mengenakan caj tanpa dokumen sah.",
        "stage": "registration"
      }
    ]
  }
];
