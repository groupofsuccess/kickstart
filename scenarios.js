/* Sales Kick-Start — Ammar Conversation Architecture (ACA-4).
 * Dialog berdasarkan prinsip yang diluluskan: respons khusus, natural dan kronologi bersambung.
 * Bukan transkrip pelanggan sebenar atau SOP rasmi mana-mana perniagaan.
 * Semua pautan/harga teknikal kekal penanda [..], bukan nilai rekaan.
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
        "text": "Waalaikumussalam, puan! 😊 Ada beberapa pilihan bayaran bulanan, bergantung pada model.\n\nPuan nak pasang dekat bilik tidur atau ruang tamu ya? Nanti saya bantu tengok yang sesuai.",
        "stage": "rapport",
        "note": "Sambut pertanyaan seperti perbualan sebenar, kemudian tanya perkara yang membantu memilih produk."
      },
      {
        "who": "prospect",
        "text": "Untuk bilik tidur. Anak saya selalu kata panas waktu malam.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Oh, untuk bilik anak ya. Kita tengok dulu ruangnya supaya tak tersalah pilih kapasiti.\n\nBilik tu lebih kurang berapa kaki, puan? Ada kena panas matahari petang tak?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Lebih kurang 12 kali 12 kaki. Tak kena matahari sangat. Ada gambar model?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Ada, puan. Saya kongsikan gambar model untuk puan tengok dulu: [GAMBAR]. Kalau nak tengok cara penggunaan, ini videonya: [VIDEO].\n\nUntuk bilik anak, puan lebih utamakan jimat elektrik atau fungsi lain?",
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
        "text": "Boleh sangat, puan. Ini katalog yang boleh puan tengok: [LINK CATALOGUE].\n\nKalau puan okay, saya boleh bantu pilihkan beberapa model sahaja supaya tak pening nak banding banyak-banyak. Puan selesa dengan bajet bulanan sekitar berapa?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Kalau boleh bawah RM100. Tapi saya nak tahu sampai bila kena bayar.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Untuk [MODEL PILIHAN], bayaran bulanannya [HARGA BULANAN] selama [TEMPOH KONTRAK]. Jumlah keseluruhan pula [JUMLAH KESELURUHAN], mengikut pelan yang sudah disahkan.\n\nCuma saya nak jelaskan juga, puan. Selain ansuran, kita kena tengok tempoh kontrak dan jumlah keseluruhan supaya puan boleh buat pertimbangan dengan lebih jelas.\n\nPuan lebih utamakan bayaran bulanan yang rendah atau tempoh yang lebih pendek?",
        "stage": "presentation",
        "note": "Jawab komitmen dengan telus. Beri pelanggan ruang menilai, bukan mengarah cara mereka berfikir."
      },
      {
        "who": "prospect",
        "text": "Tempoh tu agak lama juga. Kalau nak berhenti awal macam mana?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Betul puan, tempoh kontrak memang antara perkara yang kena pertimbangkan sebelum ambil mana-mana pelan.\n\nKalau nak tamatkan lebih awal, saya kena semak dulu syarat rasminya supaya tak tersalah bagi maklumat.\n\nBoleh saya kongsikan terma berkaitan untuk puan tengok dulu?",
        "stage": "objection",
        "note": "Akui kebimbangan khusus tentang kontrak; jangan guna pujian generik atau meneka penalti."
      },
      {
        "who": "prospect",
        "text": "Ya, saya nak baca syarat dulu. Lagi satu, pemasangan termasuk sekali ke?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Boleh, puan. Ini dokumen terma untuk puan semak: [DOKUMEN TERMA].\n\nTentang pemasangan pula, saya kena semak apa yang termasuk dan sama ada ada caj tambahan ikut keadaan rumah. Tempat pemasangan dengan punca elektrik tu dah tersedia ke, puan?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Tempat ada. Tapi saya masih nak bincang dengan suami pasal komitmen tu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Ya, elok bincang dengan suami dulu, puan. Ini komitmen bulanan, jadi memang kena jelas untuk kedua-dua pihak.\n\nSaya boleh ringkaskan model, kos keseluruhan dan syaratnya supaya senang puan berdua semak. Biasanya suami puan paling nak tahu bahagian mana?",
        "stage": "objection",
        "note": "Bantu pelanggan berbincang dengan pasangan. Jangan memintas keputusan bersama."
      },
      {
        "who": "prospect",
        "text": "Dia biasanya tanya tentang waranti dan kalau rosak nanti siapa urus.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Oh, kalau begitu saya semak sekali tempoh waranti, apa yang dilindungi dan cara nak dapatkan bantuan kalau ada masalah.\n\nBila semuanya dah disahkan, saya hantar satu ringkasan untuk puan dan suami tengok, boleh?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Boleh. Saya baca malam nanti ya.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Baik, puan. Saya kongsikan ringkasan dengan dokumen berkaitan di sini: [DOKUMEN TERMA].\n\nPuan baca dan bincang dulu dengan tenang. Kalau sesuai, saya mesej semula esok petang untuk tengok kalau ada apa-apa soalan yang belum jelas. Okay ya?",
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
        "text": "Assalamualaikum, puan. 😊 Saya sambung macam yang kita setuju semalam.\n\nPuan dan suami dah sempat tengok ringkasan tu? Kalau ada bahagian yang masih mengelirukan, saya boleh bantu jelaskan.",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Waalaikumussalam. Kami dah bincang. Kalau ikut syarat yang awak hantar, kami nak teruskan. Apa langkah seterusnya?",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, baik puan. Sebelum kita teruskan, saya nak pastikan model, kos keseluruhan, tempoh dan syarat utama semuanya jelas seperti yang puan dah semak.\n\nKalau puan setuju, kita boleh buat permohonan melalui saluran rasmi. Nak saya kongsikan pautannya?",
        "stage": "closing"
      },
      {
        "who": "prospect",
        "text": "Ya, boleh.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Baik, puan. Ini pautan permohonan rasmi: [LINK PERMOHONAN]. Puan boleh ikut langkah dalam portal tu.\n\nUntuk keselamatan, kata laluan dan kod pengesahan simpan sendiri ya. Kalau ada langkah yang puan kurang jelas, beritahu saya bahagian mana, nanti saya bantu tunjukkan.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Saya dah hantar permohonan. Dekat situ tulis sedang diproses.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Okay puan, status “sedang diproses” bermaksud permohonan masih dalam semakan, belum lagi diluluskan.\n\nSetakat ni ada keluar arahan atau dokumen tambahan dekat portal tak? Kalau ada, kita tengok apa yang perlu dibuat.",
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
        "text": "Puan, saya dah semak status melalui saluran rasmi. Alhamdulillah, permohonan puan diluluskan. 😊\n\nSelepas ni ada urusan perjanjian dan pemasangan mengikut proses syarikat. Pihak yang urus jadual dah hubungi puan ke?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Ada. Mereka kata pemasangan hari Jumaat.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Bagus, puan. Simpan mesej pengesahan jadual tu ya. Kalau ada perubahan nanti, boleh rujuk terus saluran yang diberikan.\n\nSebelum hari Jumaat, ada apa-apa lagi tentang lokasi pemasangan yang puan nak semak?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Tak ada. Hari Jumaat tu pun dah selesai pasang. Anak saya dah boleh tidur selesa. 😊",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, seronok dengar macam tu puan! 😊 Yang penting anak dah dapat tidur dengan lebih selesa.\n\nTerima kasih juga sebab percayakan saya untuk bantu urusan ni. Kalau ada apa-apa nanti, puan boleh mesej saya ya.",
        "stage": "aftersales",
        "note": "Pelanggan sedang berkongsi rasa lega. Raikan dan tutup dengan baik; tak perlu cipta soalan baharu."
      },
      {
        "who": "prospect",
        "text": "Setakat ni semua okey. Terima kasih banyak.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Sama-sama, puan. Semoga penghawa dingin tu banyak membantu seisi rumah. 😊 Kalau perlukan bantuan tentang servis atau waranti nanti, boleh hubungi saya. Saya bantu rujuk saluran yang betul.",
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
    "subtitle": "Daripada calon berminat dan pendaftaran, hingga pengaktifan serta jualan pertama.",
    "category": "Perjalanan A–Z",
    "statusNote": "Penerangan ringkas sebelum mendaftar tetap mesti merangkumi kerja, komisen yang tidak dijamin, syarat serta sebarang kos yang terpakai. Proses kumpulan, sesi pengenalan, Vault dan jualan pertama berbeza mengikut syarikat; semak SOP semasa.",
    "outcome": "Bantu calon membuat keputusan secara sedar, kemudian bimbing pendaftaran, komuniti, orientasi, akses, pemasaran dan jualan pertama. Jangan menganggap borang dihantar atau masuk kumpulan sebagai tanda Agent sudah aktif.",
    "turns": [
      {
        "who": "action",
        "text": "Situasi: Amir datang melalui perkongsian peluang di Threads. Leader membimbing orang yang sama daripada perkenalan, keputusan mendaftar secara sedar, onboarding, hingga jualan pertama yang disahkan. Ini simulasi, bukan SOP wajib setiap syarikat.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Assalamualaikum, saya berminat nak tahu tentang peluang jadi agent. Saya baru nak cuba, boleh ke?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam! Boleh sangat 😊\n\nSebelum tu, boleh saya tahu nama? Senang saya nak panggil nanti.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Amir.",
        "stage": "rapport"
      },
      {
        "who": "agent",
        "text": "Okay Amir, salam kenal! 😊\n\nAmir jumpa perkongsian peluang ni dekat mana ya?",
        "stage": "rapport"
      },
      {
        "who": "prospect",
        "text": "Dekat Threads.",
        "stage": "rapport"
      },
      {
        "who": "agent",
        "text": "Oh, daripada Threads rupanya. 😊\n\nAmir sekarang tengah cari pendapatan tambahan atau nak cuba bina kerjaya dalam bidang sales?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Nak buat extra income. Saya ada pengalaman menjual sikit.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Oh, Amir dah biasa berurusan dengan pelanggan, itu boleh membantu. Untuk peluang ni, kerja dan pendapatan dia ada cara tersendiri.\n\nKalau Amir okay, saya explain ringkas dulu supaya Amir boleh nilai sama ada sesuai?",
        "stage": "presentation",
        "note": "Tujuan dan pengalaman sudah diketahui. Beri nilai dahulu, jangan terus mencari soalan latar belakang tambahan."
      },
      {
        "who": "prospect",
        "text": "Boleh, explain ringkas pun okay.",
        "stage": "presentation"
      },
      {
        "who": "agent",
        "text": "Okay Amir, saya explain ringkas ya. 😊\n\nSebagai Agent, kita bantu pelanggan kenal produk yang sesuai, jelaskan pelan yang ditawarkan dan uruskan pertanyaan serta permohonan melalui saluran rasmi.",
        "stage": "presentation",
        "note": "Ini mesej pertama. Jika menghantar beberapa mesej WhatsApp, rekod setiap mesej yang benar-benar dihantar."
      },
      {
        "who": "agent",
        "text": "Dari segi income pula, komisen diperoleh daripada jualan yang memenuhi syarat skim semasa. Pendapatan bergantung pada hasil, bukan gaji tetap atau jumlah yang dijamin.\n\nLepas daftar dan diluluskan, team boleh bantu Amir belajar produk, marketing dan cara urus prospek satu-satu.\n\nSetakat ni Amir rasa konsep macam ni sesuai dengan extra income yang Amir cari?",
        "stage": "presentation",
        "note": "Ini mesej kedua. Tidak perlu hantar semula landing page yang mungkin sudah membawa calon ke WhatsApp. Tiada dokumen panjang secara automatik."
      },
      {
        "who": "prospect",
        "text": "Saya rasa sesuai. Tapi sebelum daftar, ada bayaran wajib atau syarat lain tak?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Bagus Amir tanya sebelum buat keputusan. Saya nak pastikan syarat dan sebarang kos yang terpakai memang jelas.\n\nBerdasarkan rujukan rasmi yang saya semak: [SYARAT DAN KOS PENYERTAAN YANG DISAHKAN].\n\nLepas Amir tengok perkara ni, ada apa-apa yang Amir nak saya jelaskan dulu?",
        "stage": "presentation",
        "note": "Isi penanda hanya berdasarkan syarat terkini yang telah disahkan. Jika maklumat belum tersedia, semak dahulu sebelum hantar jemputan; jangan menganggap pendaftaran percuma tanpa pengesahan."
      },
      {
        "who": "prospect",
        "text": "Saya dah baca syarat dan kos tu. Setakat ni jelas. Kalau macam tu saya nak cuba daftar.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Okay Amir. 😊 Kita boleh teruskan dengan pendaftaran rasmi. Untuk jemputan ni, saya akan guna butiran asas yang sistem minta sahaja, contohnya nama penuh, nombor telefon dan e-mel aktif.\n\nAmir okay kalau kita mulakan jemputan melalui saluran rasmi?",
        "stage": "registration",
        "note": "Dapatkan persetujuan untuk menggunakan maklumat calon, dan sesuaikan butiran sebenar dengan sistem syarikat. Jangan minta OTP, kata laluan atau gambar IC di chat."
      },
      {
        "who": "prospect",
        "text": "Okay, boleh. Saya sediakan maklumat tu.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Terima kasih Amir. Jemputan pendaftaran rasmi boleh dibuat melalui [JEMPUTAN PENDAFTARAN RASMI].\n\nAmir ikut arahan pengesahan yang dihantar oleh sistem sendiri ya. Kata laluan dan kod pengesahan jangan kongsi dengan sesiapa. Dah selesai nanti, update saya boleh?",
        "stage": "registration",
        "note": "Jika sistem menggunakan jemputan individu, isikan jemputan sebenar, bukan pautan umum yang tidak berkaitan."
      },
      {
        "who": "prospect",
        "text": "Dah submit. Saya dah jadi Agent ke sekarang?",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Belum semestinya, Amir. Borang yang dah dihantar masih perlu melalui semakan dan kelulusan rasmi.\n\nSekarang dekat sistem tertera status apa?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Masih diproses. Saya pun belum dapat ID lagi.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Kalau status masih diproses, kita tunggu keputusan rasmi dulu. Amir boleh semak e-mel juga kalau ada arahan tambahan.\n\nBila status berubah nanti, beritahu saya ya. Kalau ada masalah, kita semak melalui saluran bantuan syarikat.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Beberapa hari kemudian, Amir memaklumkan permohonan diluluskan. Leader menyemak kelulusan tersebut melalui rekod rasmi sebelum meneruskan onboarding.",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Alhamdulillah, dah lulus! Saya dapat ID Agent.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, tahniah Amir! 🎉 Dah rasmi jadi sebahagian daripada team kita.\n\nKita buat satu-satu ya. Dengan kebenaran Amir, saya boleh jemput masuk group pasukan supaya Amir dapat tengok perkongsian dan tanya bila perlukan bantuan. Amir okay?",
        "stage": "onboarding",
        "note": "Jemput ke kumpulan selepas layak dan dengan persetujuan. Menyertai kumpulan bukan bukti Agent sudah aktif menjual."
      },
      {
        "who": "prospect",
        "text": "Boleh, saya nak masuk group.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Okay, untuk ahli yang dah layak, ini jemputan group team: [LINK GROUP PASUKAN].\n\nAmir join dulu dan kenalkan diri ringkas kalau selesa. Lepas tu saya bantu Amir pilih langkah pertama, boleh?",
        "stage": "onboarding",
        "note": "Guna pautan kumpulan yang dibenarkan dan semasa. Jangan kongsi pautan dalaman kepada calon yang belum layak."
      },
      {
        "who": "prospect",
        "text": "Dah masuk. Banyak perkongsian dalam group, saya blur nak baca yang mana dulu.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Tak apa Amir, tak perlu baca semua serentak. 😊 Kita mulakan yang penting dulu.\n\nKalau ada sesi pengenalan perniagaan yang dijadualkan, saya boleh semak untuk Amir. Amir nak ikut sesi tu dahulu?",
        "stage": "onboarding",
        "note": "Sesi Business Preview bergantung pada tawaran dan keperluan syarikat. Jangan andaikan wajib atau selepas daftar dalam setiap perniagaan."
      },
      {
        "who": "prospect",
        "text": "Ada sesi pengenalan minggu ni. Saya ikut.",
        "stage": "onboarding"
      },
      {
        "who": "action",
        "text": "Amir menghadiri sesi pengenalan yang benar-benar tersedia. Selepas sesi, Leader membantu menjawab soalan tambahan dan menyemak akses mengikut kelayakan.",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Dah habis sesi. Saya lebih faham kerja Agent. Tapi portal dan bahan marketing tu dekat mana?",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Bagus Amir dah ikut sesi tu. 😊 Sekarang kita semak akses kerja pula.\n\nAmir dah boleh log masuk portal Agent rasmi? Kalau belum, kita selesaikan akses tu dulu sebelum fikir nak posting.",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Dah boleh login portal. Cuma Vault tu saya belum pernah guna.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Okay, akses portal dah selesai. Untuk Vault, kita ikut syarat keahlian dan akses pasukan yang ditetapkan. Di situ boleh ada bahan produk dan marketing yang dibenarkan untuk Agent.\n\nAmir dah diberi akses Vault atau masih perlukan bantuan pengesahan?",
        "stage": "onboarding",
        "note": "Vault mungkin memerlukan kelayakan berasingan. Jangan janji semua Agent boleh terus masuk tanpa pengesahan."
      },
      {
        "who": "prospect",
        "text": "Dah dapat akses Vault. Saya tengok bahan tu. Lepas ni perlu declare ke?",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Declaration ni biasanya cara kita maklumkan kepada kenalan bahawa kita dah mula jadi Agent. Tapi sama ada ia diwajibkan atau ada format tertentu, kita ikut panduan syarikat.\n\nKalau Amir belum selesa posting terbuka, nak kita mula dengan perkenalkan diri kepada beberapa kenalan yang Amir selesa dulu?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Saya segan nak posting. Boleh cuba mesej beberapa kawan dulu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Boleh Amir. Tak perlu paksa diri mula dengan cara yang tak selesa.\n\nContoh mesej ringkas: “Salam! Saya baru mula bantu pelanggan untuk produk [KATEGORI PRODUK]. Kalau suatu hari nanti nak tengok pilihan atau tanya pelan, boleh mesej saya ya. 😊”\n\nAmir nak mula dengan satu produk yang Amir paling kenal dulu?",
        "stage": "coaching",
        "note": "Tunjukkan skrip yang boleh terus digunakan, bukan sekadar menawarkan bantuan tanpa memberikan bahan."
      },
      {
        "who": "prospect",
        "text": "Aircond. Rumah saya pun guna. Saya ada gambar produk dari group.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Okay, kita fokus aircond dulu. Pastikan gambar, harga dan promosi yang Amir ambil masih sah ya.\n\nAmir boleh mula dengan [GAMBAR] dan penerangan pendek, kemudian tunggu pertanyaan sebenar. Dah ada sesiapa yang bertanya?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Ada seorang kawan tanya, “Berapa sebulan?”",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Haa, dah ada lead pertama. 😊 Untuk harga, semak dahulu pelan rasmi yang berkaitan.\n\nContoh balas: “Boleh, untuk [MODEL] bayaran bulanan ialah [HARGA SAH] selama [TEMPOH SAH]. Kalau nak, saya bantu tengok model yang sesuai dengan ruang rumah awak. Nak pasang dekat bahagian mana?”\n\nAmir dah semak pelan sebenar sebelum hantar?",
        "stage": "presentation",
        "note": "Jangan masukkan harga, tempoh atau promosi rekaan. Pelanggan perlu faham jumlah komitmen dan syarat."
      },
      {
        "who": "prospect",
        "text": "Dah semak dan jawab. Dia kata kontrak lama sangat.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Oh, dia risau tentang komitmen kontrak. Kita jangan pujuk kosong. Semak syarat penamatan dan jumlah bayaran berdasarkan dokumen rasmi.\n\nAmir boleh jawab: “Betul, tempoh tu memang kena pertimbangkan. Saya semak terma yang berkaitan supaya tak tersalah maklum. Boleh saya kongsi syarat bertulis untuk awak tengok dulu?”\n\nAmir dah ada terma rasmi yang boleh dikongsikan?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Dah saya semak dan ringkaskan. Dia nak bincang dengan pasangan dulu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Bagus sebab Amir beri maklumat yang jelas. Kalau nak bincang dengan pasangan, kita hormat keputusan tu.\n\nBoleh tanya sama ada mereka perlukan ringkasan dan bila masa yang selesa untuk follow-up. Dia ada bagi masa tertentu?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Esok petang dia okay untuk saya follow-up.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Okay, kita ikut masa yang dia setuju. Tak perlu hantar promosi bertalu-talu.\n\nContoh susulan esok: “Salam, saya follow-up seperti yang kita bincang semalam. Ada apa-apa yang awak dan pasangan nak saya jelaskan tentang pelan tu?”",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Pada masa yang dipersetujui, Amir menghantar satu susulan yang relevan. Pelanggan memberi respons selepas semakan bersama pasangan.",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Dia kata dah faham semua dan nak mohon.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, itu satu perkembangan bagus. 😊 Sebelum hantar pautan, pastikan pelanggan jelas tentang model, bayaran, tempoh dan terma penuh.\n\nKalau pelanggan masih setuju, bantu dia guna [LINK PERMOHONAN RASMI] dan biarkan dia isi sendiri. Amir dah semak persetujuan akhir pelanggan?",
        "stage": "closing"
      },
      {
        "who": "prospect",
        "text": "Dah. Pelanggan isi sendiri, status permohonan sedang diproses.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Okay Amir. Jangan anggap jualan sudah selesai lagi. Kita pantau status melalui sistem rasmi dan bantu kalau ada arahan tambahan.\n\nSetakat ni ada notis yang memerlukan tindakan pelanggan?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Beberapa hari kemudian status lulus, perjanjian pun ditandatangani.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah. Sekarang kita ikut proses penyerahan atau pemasangan yang berkaitan.\n\nPelanggan dah dapat maklumat tentang jadual atau langkah seterusnya daripada pihak syarikat?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Dah. Pemasangan selesai semalam. Saya dah dapat first sale ke?",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Bagus Amir, dah sampai peringkat pemasangan. Tapi untuk sahkan jualan pertama, kita perlu semak status transaksi dalam rekod rasmi dahulu.\n\nAmir boleh semak status umumnya tanpa kongsi data pelanggan?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Saya semak, rekod rasmi kata jualan dah disahkan.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, tahniah Amir! 🎉 Jualan pertama dah disahkan dalam rekod rasmi.\n\nSekarang kita jaga pelanggan selepas jualan juga. Daripada pengalaman tadi, bahagian mana Amir rasa paling mencabar untuk kita perbaiki sebelum prospek seterusnya?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Jawab bantahan kontrak, tapi saya dah lebih yakin sekarang.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Haa, itu pengalaman yang boleh Amir guna untuk jualan seterusnya. Untuk bantahan kontrak, sentiasa rujuk terma sebenar, bukan ayat pujuk semata-mata.\n\nMinggu ni Amir nak praktis satu lagi kes atau semak prospek baharu dulu?",
        "stage": "coaching"
      },
      {
        "who": "action",
        "text": "Perjalanan lengkap: calon diberi penerangan yang cukup sebelum bersetuju mendaftar, disahkan sebagai Agent, dijemput ke kumpulan apabila layak, mendapat orientasi dan akses yang diperlukan, lalu dibimbing sehingga jualan pertama yang disahkan. Ini simulasi pembelajaran, bukan jaminan hasil atau urutan wajib semua syarikat.",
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
        "text": "Betul, kalau dah rasa berat dengan bajet, kita kena tengok betul-betul dulu.\n\nPuan lebih risau bayaran tiap-tiap bulan atau tempoh komitmen keseluruhan?",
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
        "text": "Kalau kedua-duanya merisaukan, saya tak mahu puan buat keputusan yang membebankan. Kita semak jumlah kos penuh dan kemampuan dulu.\n\nPuan nak saya bantu susun perkara yang perlu dibandingkan, atau lebih selesa tangguh dahulu?",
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
        "text": "Boleh, ambil masa dulu ya. 😊\n\nKalau ada bahagian yang masih tak jelas, saya boleh bantu. Puan nak semak tentang produk, harga atau syarat dulu?",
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
        "text": "Ya, bajet keluarga memang kena diutamakan. Saya boleh hantar ringkasan kos dan tempoh yang sudah disahkan supaya senang puan tengok.\n\nPuan nak saya kongsikan sekarang, atau kita berhenti dulu di sini?",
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
        "text": "Betul puan, kalau melibatkan komitmen bulanan memang elok bincang berdua.\n\nBiasanya suami puan nak tahu bahagian mana dulu—jumlah kos, waranti atau pemasangan?",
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
        "text": "Oh, dua perkara tu saya boleh bantu semak berdasarkan terma yang sah. Saya susun tempoh bayaran dan saluran servis sekali supaya puan senang bincang dengan suami.\n\nNak saya kongsikan ringkasan bila dah siap nanti?",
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
        "text": "Memang wajar banding dulu, puan. Cuma kita kena pastikan yang dibandingkan tu setara—kapasiti, fungsi, waranti, pemasangan dan jumlah kos, bukan harga yang nampak di depan sahaja.\n\nModel yang puan tengok tu spesifikasinya sama ke?",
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
        "text": "Oh, yang satu bayar tunai dan satu lagi bayaran bulanan ya. Kalau macam tu kita kena banding jumlah keseluruhan sekali, supaya puan nampak perbezaan sebenar.\n\nPuan nak kita tengok kos penuh dulu atau fungsi kedua-dua model?",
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
        "text": "Betul, tempoh tu kena fikir betul-betul. Kalau nak berhenti awal, saya kena semak klausa rasminya dulu supaya tak tersalah bagi maklumat.\n\nPuan lebih risau tempoh komitmen atau caj penamatan awal?",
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
        "text": "Boleh, puan. Saya semak bayaran bulanan, tempoh dan jumlah keseluruhan berdasarkan dokumen rasmi, kemudian saya ringkaskan.\n\nKalau saya hantar semuanya sekali, senang untuk puan bandingkan ya?",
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
        "text": "Kalau perlu tambahan paip atau kerja lain, itu memang kena semak ikut keadaan rumah dulu. Saya tak mahu terus janji semua percuma.\n\nPuan rasa lokasi pemasangan tu memerlukan tambahan paip atau pendawaian?",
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
        "text": "Untuk kerosakan, saya semak dulu waranti dengan saluran servis rasmi model tersebut. Biar jelas siapa yang urus dan apa yang dilindungi.\n\nPuan nak saya kongsikan juga cara buat aduan nanti?",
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
        "text": "Assalamualaikum. Saya sambung sekejap tentang pilihan produk yang kita bincang hari tu. 😊\n\nKalau masih nak bandingkan, saya boleh bantu. Atau buat masa ni belum sesuai untuk teruskan?",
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
        "text": "Baik, terima kasih sebab maklumkan. Tak apa, kita berhenti dulu di sini. Kalau nak sambung semula nanti, boleh mesej saya bila sesuai ya. 😊",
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
        "text": "Normal kalau belum pernah buat sales rasa macam tu. Tak perlu hafal semua benda sebelum mula, tetapi kita kena tahu cara semak maklumat bila tak pasti.\n\nAmir paling risau nak faham produk atau nak mula bercakap dengan orang?",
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
        "text": "Tak semestinya, Amir. Cara dapatkan prospek bergantung pada bisnes dan aktiviti yang sesuai dengan masa kita.\n\nKalau nak mula, Amir lebih selesa guna WhatsApp, posting ringkas atau berjumpa orang?",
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
        "text": "Kalau kerja shift, saya faham masa memang tak menentu. Kita tak perlu paksa jadual macam orang lain.\n\nDalam seminggu, Amir rasa ada masa yang betul-betul realistik untuk cuba satu aktiviti kecil?",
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
        "text": "Kalau satu jam hari Ahad, kita mula dengan itu dulu. Boleh pilih satu produk dan sediakan satu mesej pengenalan.\n\nAmir nak cuba cara tu, atau sekarang lebih sesuai fokus kerja dulu?",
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
        "text": "Assalamualaikum, Amir! Apa khabar? 😊\n\nSaya nak check sikit macam mana perjalanan Amir sejak join team. Setakat ni yang paling susah bahagian mana—produk, cari prospek atau masa?",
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
        "text": "Oh, kalau bahan terlalu banyak memang boleh jadi blur. Tak payah hadap semuanya sekali gus.\n\nKalau kita pilih satu perkara minggu ni, Amir lebih selesa faham satu produk atau cuba satu posting dulu?",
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
        "text": "Betul, memang ada orang yang tak balas. Itu normal, tapi kita tak perlu paksa sesiapa. Mula-mula ni kita belajar cara membuka perbualan sahaja.\n\nAda kenalan yang Amir selesa untuk tegur tanpa rasa macam tengah hard sell?",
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
        "text": "Okay, kalau kerja shift kita susun ikut masa Amir, bukan ikut jadual orang lain.\n\nDalam seminggu Amir rasa boleh luang berapa minit, dan hari apa paling mudah?",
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
        "text": "Boleh, malam Ahad kita cuba satu langkah kecil dulu. Saya boleh kongsikan contoh ayat dan satu bahan produk yang sudah disahkan.\n\nAmir nak saya semak draf mesej tu sebelum hantar?",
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
        "text": "Boleh kita semak dulu, puan. Sebab proses untuk tangguh atau tarik balik permohonan bergantung pada status sekarang. Saya tak mahu janji sesuatu yang belum disahkan.\n\nDekat portal, permohonan puan masih diproses atau dah diluluskan?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Masih diproses. Saya belum pasti dengan komitmen bulanan.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Terima kasih sebab berterus terang, puan. Kalau komitmen tu belum sesuai, kita tak perlu paksa teruskan.\n\nSaya semak saluran rasmi untuk permintaan tangguh atau tarik balik, kalau dibenarkan pada tahap ini. Puan nak saya kongsikan cara semak dengan pihak yang uruskan?",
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
