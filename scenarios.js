/* Sales Kick-Start — Ammar Conversation Architecture (ACA-3).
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
    "subtitle": "Satu kronologi daripada calon bertanya hingga Agent menyelesaikan jualan pertamanya.",
    "category": "Perjalanan A–Z",
    "statusNote": "Pendaftaran, orientasi, pengenalan diri dan takrif jualan yang diiktiraf mungkin berbeza mengikut perniagaan. Sahkan prosedur semasa.",
    "outcome": "Bimbing Agent berdasarkan keadaan sebenar: sokong langkah kecil, semak status, tangani bantahan dan pastikan pelanggan dilayani dengan amanah.",
    "turns": [
      {
        "who": "action",
        "text": "Situasi: Seorang calon menghubungi Leader selepas melihat perkongsian peluang ejen, tetapi belum memperkenalkan diri. Satu perbualan yang sama diteruskan daripada perkenalan hingga Agent menyelesaikan jualan pertamanya.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Assalamualaikum, saya berminat nak tahu lebih lanjut tentang peluang menjadi ejen bersama team. Kalau saya baru nak cuba, boleh ke?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam! Boleh sangat 😊\n\nSebelum tu, boleh saya tahu nama? Senang saya nak panggil nanti.",
        "stage": "approach",
        "note": "Calon belum beritahu namanya. Sambut minat dulu dan minta nama, bukan terus melompat kepada pengalaman jualan."
      },
      {
        "who": "prospect",
        "text": "Nama saya Amir.",
        "stage": "rapport"
      },
      {
        "who": "agent",
        "text": "Okay Amir, salam kenal! 😊\n\nOh ya, Amir jumpa perkongsian peluang ni dekat mana?",
        "stage": "rapport",
        "note": "Nama sudah diketahui. Tanya sumber lead hanya jika calon belum menyebutnya."
      },
      {
        "who": "prospect",
        "text": "Saya nampak dekat Threads.",
        "stage": "rapport"
      },
      {
        "who": "agent",
        "text": "Oh, daripada Threads rupanya. 😊\n\nAmir sekarang tengah cari pendapatan tambahan atau memang nak cuba bina kerjaya dalam bidang sales?",
        "stage": "discovery",
        "note": "Selepas nama dan sumber lead diketahui, fahami tujuan sebenar calon. Jangan tanya semula maklumat yang sudah ada."
      },
      {
        "who": "prospect",
        "text": "Sambilan dulu. Saya bekerja siang, tak pernah buat jualan.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Oh, sambilan dulu ya. Kalau Amir kerja siang, kita kena tengok apa yang realistik dengan masa Amir.\n\nAntara belajar produk, cari masa dan bercakap dengan pelanggan, yang mana Amir rasa paling mencabar?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Bercakap dengan orang. Saya takut bila orang tanya macam-macam, saya tak boleh jawab.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Normal kalau mula-mula rasa macam tu, Amir. Kita semua pernah ada perkara yang tak tahu nak jawab. Tak perlu hafal semuanya; yang penting tahu semak maklumat yang betul.\n\nAmir rasa lebih selesa mula berurusan melalui WhatsApp dulu atau jumpa orang secara bersemuka?",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "WhatsApp dulu. Tapi kerja ni sebenarnya macam mana? Ada penerangan rasmi?",
        "stage": "presentation"
      },
      {
        "who": "agent",
        "text": "Okay, kalau melalui WhatsApp, kerja kita banyak kepada memperkenalkan produk, menjawab pertanyaan dan bantu pelanggan faham proses pembelian. Pendapatan pula ikut jualan yang layak, bukan gaji tetap yang dijamin.\n\nSaya kongsikan penerangan rasmi di sini: [LINK PENERANGAN]. Amir nak saya cerita tugas harian dulu atau cara komisen dikira?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Tugas harian dulu. Kalau sesuai saya nak daftar.",
        "stage": "presentation"
      },
      {
        "who": "agent",
        "text": "Okay Amir. Sebenarnya kerja ni lebih kepada memperkenalkan produk, melayan pertanyaan pelanggan dan membantu mereka sepanjang proses pembelian.\n\nContohnya, bila ada orang berminat, kita bantu dia faham produk, harga, komitmen dan proses permohonan. Kalau dia belum bersedia, kita buat follow-up bila sesuai.\n\nCuma Amir tak perlu risau kalau belum ada pengalaman. Kita boleh mula dengan satu produk dulu, kemudian belajar daripada pertanyaan pelanggan.\n\nSetakat penerangan ni, Amir rasa bahagian mana yang paling mencabar untuk Amir?",
        "stage": "closing",
        "note": "Calon minta gambaran kerja harian; jawab dengan contoh sebelum bertanya perkara yang membantunya menilai kesesuaian."
      },
      {
        "who": "prospect",
        "text": "Part bercakap dengan pelanggan tu paling risau, tapi kalau ada bimbingan saya nak cuba daftar.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Boleh Amir. Kita semak syarat penyertaan dulu, kemudian permohonan dibuat sendiri melalui portal rasmi syarikat. Dokumen sensitif tak perlu hantar kepada saya dalam WhatsApp.\n\nAmir ada e-mel aktif untuk urusan pendaftaran?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Ada. Nanti saya daftar guna e-mel sendiri.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Okay, ini pautan pendaftaran rasmi: [LINK PENDAFTARAN]. Amir ikut arahan yang dihantar ke e-mel sendiri ya. Kata laluan dengan kod pengesahan jangan kongsi dengan sesiapa.\n\nDah selesai isi nanti, update saya supaya kita boleh semak langkah seterusnya.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Dah isi dan submit. Sekarang saya dah jadi ejen ke?",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Belum lagi, Amir. Hantar borang tak semestinya bermaksud dah diluluskan. Kita kena tunggu keputusan rasmi dulu.\n\nSekarang dekat portal tu tertera status apa?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Status sedang diproses. Saya tak dapat ID lagi.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Oh, kalau masih “sedang diproses”, memang kita belum boleh anggap ID atau akses sudah tersedia.\n\nAmir semak juga e-mel, mana tahu ada arahan tambahan. Bila status berubah nanti, beritahu saya ya. Kalau dah lulus tapi ID masih tak masuk, kita semak dengan saluran bantuan rasmi.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Kemudian status rasmi menunjukkan Amir diluluskan. Leader menyemak maklumat itu sebelum meneruskan urusan onboarding.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, Amir! Tahniah, dah rasmi jadi sebahagian daripada team kita. 🎉\n\nOkay, lepas ni kita mula satu-satu. Tak perlu fikir nak kena pandai semua benda terus.\n\nFirst sekali, Amir dah boleh login portal ejen ke belum? Kalau dah, kita boleh teruskan dengan langkah pertama.",
        "stage": "onboarding",
        "note": "Raikan kelulusan secara ikhlas dan yakinkan ejen baharu, kemudian bantu dengan satu langkah jelas."
      },
      {
        "who": "prospect",
        "text": "Dah boleh masuk. Saya kena buat apa sekarang? Ada sesi penerangan dulu ke?",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Bagus, akses dah okay. Tentang sesi pengenalan tu, kita ikut apa yang memang disediakan atau diwajibkan oleh syarikat; setiap bisnes mungkin berbeza.\n\nSambil tu, kita boleh mula belajar satu produk dulu. Amir nak saya bantu pilih produk atau semak jadual sesi penerangan dahulu?",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Kalau ada sesi saya ikut. Tapi saya malu nak buat posting umumkan diri jadi ejen.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Tak apa Amir, bukan semua orang terus selesa buat posting terbuka. Tak perlu paksa diri ikut cara orang lain.\n\nKalau nak mula perlahan-lahan, kita boleh mesej beberapa kenalan yang memang selesa berbual. Amir okay cuba cara tu dulu?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Mesej kenalan dahulu. Saya rasa lebih yakin kalau fokus satu produk.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Okay, satu produk dulu. Kita tengok yang Amir dah biasa guna, kemudian semak harga, syarat dan bahan rasmi supaya tak tersalah explain.\n\nAntara produk yang ada, mana satu Amir paling kenal?",
        "stage": "coaching"
      },
      {
        "who": "prospect",
        "text": "Penghawa dingin. Rumah saya pun pakai. Saya ada gambar bahan dari team.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Bagus, mula dengan sesuatu yang Amir sendiri faham. Cuma pastikan gambar daripada team tu masih sah, termasuk harga atau promosi kalau ada.\n\nKita boleh guna [GAMBAR] atau [VIDEO] sebagai pengenalan. Amir nak saya bantu susun ayat WhatsApp yang ringkas?",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Boleh. Saya dah cuba hantar pada kawan saya. Dia balas, “Berapa harga sebulan?”",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Haa, dah ada orang bertanya! 😊 Bila kawan Amir tanya harga, jawab terus berdasarkan pelan yang disahkan, sekali dengan tempoh dan jumlah keseluruhan. Lepas tu barulah kita faham keperluan dia.\n\nKawan Amir nak pasang aircond tu untuk ruang apa?",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Dia kata untuk bilik tidur. Lepas saya bagi anggaran pelan, dia kata kontrak lama sangat.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Okay, sekarang kita dah jumpa bantahan yang sebenar: bukan dia tak suka produk, tapi dia risau tempoh kontrak.\n\nJangan cuba kecilkan kerisauan tu. Kita semak terma penamatan awal dan komitmen penuh. Amir ada dokumen rasmi untuk pelan yang dia tanya?",
        "stage": "objection",
        "note": "Kenal pasti punca bantahan yang spesifik. Tujuannya membantu ejen faham, bukan memberi skrip pujuk kosong."
      },
      {
        "who": "prospect",
        "text": "Saya dah semak dokumen dan hantar ringkasan. Dia kata nak bincang dengan pasangan dulu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Bagus Amir, sekurang-kurangnya dia dah dapat maklumat yang jelas. Kalau dia nak bincang dengan pasangan, kita bagi ruang dulu.\n\nAmir boleh tanya kalau mereka perlukan ringkasan untuk bincang dan bila masa yang selesa untuk kita follow-up. Dah sempat tanya?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Saya tanya elok-elok. Dia kata boleh follow-up esok petang.",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Okay, esok petang kita ikut masa yang dia sendiri setuju. Jangan hantar promosi bertalu-talu. Cukup satu mesej yang sambung perbualan semalam.\n\nAmir nak kita semak ayat follow-up dulu sebelum hantar?",
        "stage": "followup"
      },
      {
        "who": "prospect",
        "text": "Esok saya follow-up. Dia balas yang dia dan pasangan dah faham syarat, nak teruskan permohonan.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, Amir. Itu perkembangan yang bagus! Cuma kita jangan terus anggap jualan dah selesai.\n\nPastikan pelanggan jelas semula model, harga, tempoh dan terma, kemudian barulah guna saluran permohonan rasmi. Dia dah bersedia terima pautannya?",
        "stage": "closing"
      },
      {
        "who": "prospect",
        "text": "Ya. Saya dah beri [LINK PERMOHONAN]. Dia isi sendiri dan sekarang status sedang disemak.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Okay Amir. Bagus sebab pelanggan isi permohonan sendiri. Untuk keselamatan, jangan minta kata laluan atau kod pengesahan dia dalam chat.\n\nSekarang kita pantau status melalui sistem rasmi. Ada keluar apa-apa notis yang perlukan tindakan tambahan?",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Tak ada notis. Beberapa hari kemudian status lulus, pelanggan dah tandatangan perjanjian.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, dah sampai satu lagi peringkat. 😊 Sekarang kita pastikan urusan penyerahan atau pemasangan ikut proses syarikat.\n\nPelanggan dah dapat jadual daripada pihak yang uruskan ke?",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Sudah, dan pemasangan pun selesai semalam. Saya dah dapat first sale ke?",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Bagus Amir, perjalanan ni dah jauh. Tapi untuk sahkan betul-betul “first sale”, kita kena tengok status transaksi dalam rekod rasmi dulu, bukan berdasarkan WhatsApp semata-mata.\n\nAmir boleh semak status umum dalam portal? Tak perlu kongsi data peribadi pelanggan.",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Saya semak tadi, status jualan telah disahkan dalam rekod rasmi.",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, tahniah Amir! 🎉 Jualan pertama dah disahkan dalam rekod.\n\nSekarang jangan lupa pelanggan pula. Pastikan dia tahu saluran servis kalau perlukan bantuan nanti.\n\nDaripada pengalaman tadi, Amir rasa part mana paling mencabar?",
        "stage": "coaching",
        "note": "Raikan pencapaian yang sudah disahkan, kemudian bantu ejen menilai pengalaman untuk jualan seterusnya."
      },
      {
        "who": "prospect",
        "text": "Menjawab bantahan kontrak. Tapi saya dah lebih faham sekarang.",
        "stage": "coaching"
      },
      {
        "who": "agent",
        "text": "Haa, yang penting sekarang Amir dah ada pengalaman sendiri. Bantahan kontrak tu memang perlukan fakta, bukan ayat pujuk semata-mata.\n\nMinggu ni Amir nak kita praktis dua lagi situasi bantahan atau semak prospek seterusnya dulu?",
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
