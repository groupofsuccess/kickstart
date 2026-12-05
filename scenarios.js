/* Sales Kick-Start — contoh latihan berdasarkan prinsip yang ditapis.
 * Bukan SOP mana-mana syarikat. Label peringkat disemak secara manual
 * agar pengguna belajar melalui aliran perbualan, bukan kuiz.
 * Pautan {{PAUTAN_KATALOG}} / {{PAUTAN_PENERANGAN}} adalah medan isi sendiri.
 */
window.KS_EXAMPLES = [
  {
    "id": "bl-from-recruitment-to-sale",
    "role": "BL",
    "title": "Leader: Daftar Agent hingga jualan pertama",
    "category": "Perjalanan A–Z",
    "subtitle": "Daripada calon bertanya, pendaftaran dan orientasi hingga Agent mengurus prospek serta menyemak status jualan pertamanya.",
    "outcome": "Contoh latihan menyeluruh. Tindakan sebenar sentiasa bergantung pada syarat syarikat dan keputusan pelanggan; tiada jualan atau kelulusan dijamin.",
    "statusNote": "Syarat pendaftaran, sesi pengenalan, semakan kelulusan, proses jualan dan takrif jualan pertama berbeza mengikut syarikat. Sahkan semuanya melalui sumber rasmi yang terkini.",
    "turns": [
      {
        "who": "action",
        "text": "Situasi: seorang calon menghubungi Leader selepas melihat perkongsian peluang perniagaan. Mulakan dengan memahami minatnya, bukan terus meminta dokumen.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Salam. Saya nampak posting tentang peluang ejen. Boleh sertai walaupun belum pernah buat jualan?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam. 😊 Boleh belajar walaupun masih baharu. Tugas ejen ialah membantu pelanggan memilih produk, dan pendapatan bergantung pada jualan yang memenuhi syarat. Saudara bercadang nak mula secara sambilan atau sepenuh masa?",
        "note": "Tanya keperluan dan letak jangkaan yang realistik.",
        "stage": "rapport"
      },
      {
        "who": "prospect",
        "text": "Sambilan dulu. Ada penerangan ringkas?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Boleh. Saya boleh kongsikan penerangan ringkas di sini: {{PAUTAN_PENERANGAN}}. Untuk saya bantu dengan lebih tepat, saudara lebih mahu tahu tentang produk, tugasan harian atau bagaimana pendapatan dikira?",
        "note": "Maklumat asas tidak patut digantung pada syarat mendaftar.",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Saya nak cuba mohon. Apa langkah pertama?",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Baik. Langkah pertama ialah semak syarat penyertaan dan kaedah pendaftaran rasmi syarikat. Jika saudara bersetuju, saya boleh bantu terangkan maklumat yang diperlukan melalui saluran selamat. Saudara sudah ada e-mel aktif untuk urusan pendaftaran?",
        "note": "Hanya minta data melalui saluran yang sesuai dan dengan persetujuan.",
        "stage": "registration"
      },
      {
        "who": "action",
        "text": "Leader: berikan penerangan tentang kaedah pendaftaran rasmi, dapatkan persetujuan calon dan gunakan portal yang ditetapkan syarikat. Jangan merekod nombor kad pengenalan, dokumen kewangan atau kod pengesahan di Kick-Start.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Saya dah isi borang dan hantar. Maknanya dah jadi ejen?",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Terima kasih kerana maklumkan. 😊 Borang yang dihantar belum semestinya diluluskan. Kita perlu tunggu status rasmi. Boleh saudara semak sama ada ada e-mel pengesahan atau arahan tambahan yang diterima?",
        "note": "Bezakan submission dan approval.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Kalau saya tak dapat ID ejen atau tak boleh log masuk?",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Kita semak status kelulusan, e-mel yang digunakan dan arahan pengaktifan dahulu. Jika sudah diluluskan tetapi akses masih gagal, kita laporkan melalui saluran bantuan rasmi. Jangan kongsikan kata laluan atau kod pengesahan. Boleh saudara ringkaskan mesej ralat yang muncul tanpa menyertakan data peribadi?",
        "note": "Penyelesaian masalah asas; laluan eskalasi khusus syarikat masih perlu disahkan.",
        "stage": "onboarding"
      },
      {
        "who": "action",
        "text": "Dalam simulasi ini, status ejen telah disahkan diluluskan. Dalam situasi sebenar, Leader mesti menyemak pengesahan melalui sistem syarikat sebelum meneruskan bimbingan.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, status saudara sudah diluluskan. Tahniah! 🌱 Sekarang kita mulakan dengan memastikan akses dan bahan asas tersedia. Dah boleh masuk portal ejen, atau ada bahagian yang masih tersekat?",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Saya kena hadir sesi penerangan dulu? Lepas tu perlu umumkan saya ejen?",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Sesetengah pasukan ada sesi pengenalan perniagaan dan aktiviti memperkenalkan diri sebagai ejen. Namun, susunan serta kewajibannya bergantung pada syarikat. Saya akan semak arahan semasa dahulu. Sementara itu, saudara lebih selesa mulakan dengan memahami produk atau menyiapkan pengenalan diri?",
        "note": "Konsep ini berasal daripada amalan kumpulan LG; bukan prosedur rasmi syarikat yang telah dibuktikan.",
        "stage": "onboarding"
      },
      {
        "who": "action",
        "text": "Leader: semak syarat orientasi, pengenalan diri dan akses dalam prosedur semasa syarikat. Jangan menyatakan sesuatu aktiviti wajib hanya kerana pernah diamalkan di syarikat lain.",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Saya belum kenal semua produk. Tak tahu nak mula yang mana.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Tak perlu hafal semuanya. Kita pilih satu kategori yang mudah saudara fahami, kemudian belajar kegunaan, kos penuh dan syarat yang sudah disahkan. Produk apa yang paling dekat dengan pengalaman saudara di rumah?",
        "note": "Bimbingan tindakan kecil daripada latihan Rich Group dan panduan bimbingan awal.",
        "stage": "onboarding"
      },
      {
        "who": "action",
        "text": "Leader: semak bersama Agent satu bahan pengenalan yang jujur dan jelas. Masukkan pautan rasmi secara manual jika perlu. Mulakan aktiviti hanya selepas status serta kebenaran penggunaan bahan disahkan.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Saya dah buat posting. Ada orang tanya harga produk. Saya patut jawab apa?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Itu perkembangan yang baik. 😊 Jawab dahulu soalan pelanggan menggunakan harga serta terma semasa yang disahkan. Selepas itu, tanya kegunaan atau saiz ruang supaya kita tidak mencadangkan model yang tersalah. Pelanggan itu cari untuk kegunaan apa?",
        "note": "Gunakan Balas Sekarang untuk respons tepat dan semak harga melalui knowledge base semasa.",
        "stage": "presentation"
      },
      {
        "who": "action",
        "text": "Leader: semak mesej Agent, pastikan tiada harga atau promosi lama, dan bantu Agent menyusun satu soalan susulan yang sesuai. Jangan minta dokumen pelanggan sebelum perlu.",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Pelanggan kata dia berminat nak teruskan. Itu dah dikira jualan pertama?",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, itu perkembangan yang baik. Tetapi minat pelanggan belum semestinya jualan disahkan. Kita perlu ikut proses permohonan serta menunggu status rasmi. Adakah pelanggan sudah faham bayaran, tempoh dan syarat, serta bersetuju meneruskan permohonan?",
        "note": "Jangan samakan prospek setuju, merekod permohonan, kelulusan, pemasangan dan pengiktirafan jualan.",
        "stage": "closing"
      },
      {
        "who": "action",
        "text": "Agent: urus permohonan melalui saluran rasmi syarikat. Dokumen dan pengesahan mesti melalui kaedah selamat yang dibenarkan. Jika status tertangguh, semak sebab rasmi; jangan menjanjikan kelulusan.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Permohonan dah diluluskan dan urusan penyerahan produk selesai. Bila boleh rekod jualan pertama?",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Tahniah atas usaha pertama itu! 🎉 Kita semak status transaksi dan takrif jualan yang diiktiraf oleh syarikat dahulu. Saya tak mahu tersalah anggap permohonan atau penyerahan produk sebagai kelayakan komisen. Boleh saudara semak status yang tertera dalam portal ejen?",
        "note": "Takrif jualan pertama dan kelayakan komisen memerlukan prosedur rasmi/sistem syarikat yang disahkan.",
        "stage": "aftersales"
      },
      {
        "who": "action",
        "text": "Leader: sahkan pengiktirafan jualan pertama melalui rekod rasmi, bantu Agent memahami susulan pelanggan dan bincangkan satu perkara yang dipelajari untuk jualan berikutnya.",
        "stage": "aftersales"
      }
    ]
  },
  {
    "id": "ba-first-sale-challenges",
    "role": "BA",
    "title": "Agent: Prospek, permohonan & halangan",
    "category": "Perjalanan A–Z",
    "subtitle": "Ikuti pelanggan yang bertanya harga, membandingkan pilihan, memohon, menghadapi kelewatan dan akhirnya membuat keputusan sendiri.",
    "outcome": "Simulasi tidak menganggap permohonan sebagai jualan berjaya. Pelanggan boleh memilih untuk tidak meneruskan; respons perlu menghormati keputusan itu.",
    "statusNote": "Maklumat harga, kontrak dan proses permohonan dalam latihan ini bersifat umum. Sahkan sumber rasmi perniagaan sebelum menghantar sebarang janji.",
    "turns": [
      {
        "who": "prospect",
        "text": "Saya nak tengok pilihan penghawa dingin, tapi bajet bulanan saya terhad.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Boleh, saya bantu semak pilihan yang sesuai berdasarkan senarai produk semasa. Boleh saya tahu keluasan bilik dan anggaran bajet bulanan yang paling selesa?",
        "note": "Jangan menganggap harga daripada promosi lama masih tersedia.",
        "stage": "discovery"
      },
      {
        "who": "prospect",
        "text": "Bilik kecil. Tapi saya nak banding dengan jenama lain dahulu.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Boleh, itu memang langkah yang baik. 😊 Kita boleh bandingkan kapasiti, ciri, waranti, kos pemasangan dan jumlah keseluruhan bayaran. Antara semua itu, yang paling penting bagi saudara yang mana?",
        "note": "Bantu pelanggan membuat keputusan bermaklumat.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Kalau katanya pemasangan standard termasuk, adakah memang tiada caj lain?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Skop pemasangan standard bergantung pada pelan dan keadaan lokasi. Kerja atau bahan tambahan mungkin ada caj, jadi saya tak mahu menjanjikan semuanya percuma. Saudara tahu tak sama ada lokasi itu memerlukan paip atau pendawaian tambahan?",
        "note": "Jangan tutup kemungkinan caj tambahan.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Kalau saya ada rekod kredit, memang tak boleh mohon ya?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Keputusan permohonan perlu dinilai mengikut syarat semasa pihak berkenaan. Saya tak boleh janjikan lulus atau terus tolak berdasarkan satu maklumat. Mahu saya semak dahulu kaedah permohonan yang tersedia bagi pelan yang saudara lihat?",
        "note": "semakan kelulusan khas perintis untuk produk S mempunyai tempoh dan syarat; jangan cakap semua pemohon pasti lulus.",
        "stage": "objection"
      },
      {
        "who": "action",
        "text": "Agent: beri maklumat permohonan rasmi dan perlindungan data, jangan meminta kata laluan, kod pengesahan atau dokumen bank melalui Kick-Start. Gunakan saluran permohonan rasmi sahaja.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Dah isi. Kenapa status masih belum selesai?",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Terima kasih maklumkan. Saya akan semak status rasmi dan sama ada ada maklumat tambahan yang diminta. Ada sebarang notis atau arahan dalam portal yang saudara boleh ringkaskan tanpa berkongsi maklumat peribadi?",
        "note": "Tiada janji masa semakan yang tidak disahkan.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Jika permohonan diluluskan, ikut urusan perjanjian dan pemasangan atau penghantaran yang sah. Jika tidak diluluskan atau ditarik balik, terangkan pilihan yang tersedia tanpa tekanan.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Saya rasa nak tangguh dulu. Boleh?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Boleh, tentu sekali. Terima kasih kerana berterus terang. Saya hormati keputusan saudara. Jika mahu menilai semula nanti, saudara boleh hubungi saya pada bila-bila masa. 😊",
        "note": "Kejayaan komunikasi tidak semestinya bermaksud jualan berlaku.",
        "stage": "followup"
      }
    ]
  },
  {
    "id": "bl-recruit",
    "role": "BL",
    "title": "Rekrut Agent pertama",
    "category": "Perjalanan A–Z",
    "subtitle": "Daripada pertanyaan calon kepada permohonan dan permulaan aktiviti sebagai Agent.",
    "outcome": "Contoh tamat apabila Agent diluluskan dan memahami tindakan pertama. Kelulusan adalah andaian dalam simulasi.",
    "turns": [
      {
        "who": "prospect",
        "text": "Salam, boleh saya tahu peluang yang ada?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam. 😊 Saya membantu calon yang berminat menjadi ejen untuk memahami peluang dan proses penyertaan. Saudara sedang mencari pendapatan sampingan atau mahu menilai peluang dahulu?",
        "note": "Sambut pertanyaan dan dapatkan nama; belum perlu beri semua pautan.",
        "stage": "rapport"
      },
      {
        "who": "prospect",
        "text": "Saya Hakim. Tak pernah buat sales. Boleh join ke?",
        "stage": "rapport"
      },
      {
        "who": "agent",
        "text": "Tak mengapa jika belum berpengalaman. Kita boleh mulakan dengan memahami produk, cara berkomunikasi dan sokongan pasukan. Untuk saya cadangkan langkah yang sesuai, bahagian mana paling saudara risau?",
        "note": "Tetapkan jangkaan realistik; jangan janjikan pendapatan mudah.",
        "stage": "rapport"
      },
      {
        "who": "prospect",
        "text": "Produk apa yang ejen jual sebenarnya?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Ejen mempromosikan produk yang ditawarkan oleh syarikat masing-masing. Saya boleh kongsikan katalog rasmi di sini: {{PAUTAN_KATALOG}}. Saudara berminat untuk mengenali kategori produk yang mana dahulu?",
        "note": "Jangan menyembunyikan katalog semata-mata untuk memaksa pendaftaran.",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Komisen dapat terus ke? Berapa banyak?",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Komisen tertakluk pada skim dan syarat rasmi, serta hasil jualan yang diiktiraf. Kita boleh lihat contoh pengiraan sebenar selepas semak skim semasa. Saudara mahu mula dengan cara komisen dikira atau tugas harian ejen?",
        "note": "Terangkan struktur tanpa menjamin pendapatan.",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Okay saya berminat. Macam mana daftar?",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Baik. Saya boleh bantu terangkan kaedah pendaftaran rasmi dan data yang diperlukan. Selepas saudara semak syarat penyertaan, saudara selesa teruskan permohonan melalui saluran rasmi?",
        "note": "Minta persetujuan dengan tujuan data yang jelas.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Baik. Saya akan bagi butiran tersebut secara peribadi.",
        "stage": "registration"
      },
      {
        "who": "action",
        "text": "Leader: semak arahan pendaftaran syarikat, dapatkan persetujuan calon dan hantar jemputan melalui portal rasmi jika berkenaan. Jangan mengumpul dokumen sensitif dalam chat aplikasi ini.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Jemputan pendaftaran sudah dihantar melalui saluran rasmi. Sila semak e-mel serta folder Spam, kemudian ikuti arahan untuk pengesahan dan permohonan. Boleh maklumkan apabila saudara selesai supaya saya bantu langkah seterusnya?",
        "note": "Jangan kata “sudah jadi ejen” sebelum diluluskan.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Saya dah submit. Lepas ni apa pula?",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Terima kasih. 😊 Kita tunggu keputusan rasmi dahulu. Kalau ada arahan pembetulan atau dokumen tambahan, saya bantu jelaskan prosesnya. Boleh maklumkan status yang dipaparkan oleh sistem?",
        "note": "Bezakan status dihantar daripada diluluskan.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Dalam simulasi ini, pentadbir syarikat meluluskan permohonan. Semak status sebenar sebelum mengucapkan tahniah sebagai ejen berdaftar.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, permohonan saudara sudah diluluskan! 😊 Kita mulakan dengan satu produk dan aktiviti pertama. Saudara pernah mengurus pertanyaan pelanggan sebelum ini?",
        "note": "Sambut Agent baharu secara peribadi dan mulakan bimbingan.",
        "stage": "onboarding"
      },
      {
        "who": "prospect",
        "text": "Belum pernah. Tapi saya nak cuba.",
        "stage": "onboarding"
      },
      {
        "who": "agent",
        "text": "Bagus. Kita pilih satu kategori produk untuk difahami dan sediakan satu pengenalan ringkas. Mahu cuba dengan produk yang saudara gunakan sendiri di rumah?",
        "note": "Aktivasi Agent: tindakan pertama kecil, bukan latihan panjang.",
        "stage": "coaching"
      }
    ]
  },
  {
    "id": "ba-firstsale",
    "role": "BA",
    "title": "Jualan aircond pertama",
    "category": "Perjalanan A–Z",
    "subtitle": "Daripada pertanyaan pelanggan hingga susulan selepas urusan produk diselesaikan.",
    "outcome": "Contoh pelanggan meneruskan permohonan; keputusan dan pemasangan hanya mengikut pengesahan rasmi.",
    "turns": [
      {
        "who": "prospect",
        "text": "Salam, penghawa dingin yang ditawarkan ni berapa sebulan?",
        "stage": "approach"
      },
      {
        "who": "agent",
        "text": "Waalaikumussalam. 😊 Ada beberapa pilihan mengikut model dan pelan semasa. Boleh saya tahu penghawa dingin itu untuk bilik tidur atau ruang tamu?",
        "note": "Kenal pasti keperluan sebelum beri satu harga yang mungkin tidak relevan.",
        "stage": "approach"
      },
      {
        "who": "prospect",
        "text": "Bilik tidur kecil. Bajet bawah RM100 sebulan.",
        "stage": "discovery"
      },
      {
        "who": "agent",
        "text": "Baik. Untuk ruang kecil, ada model berkapasiti rendah yang boleh kita pertimbangkan, tetapi pilihan tepat bergantung pada keadaan ruang. Saudara lebih utamakan penjimatan tenaga atau kelajuan penyejukan?",
        "note": "Cadangan awal tidak boleh menggantikan penilaian kesesuaian kapasiti.",
        "stage": "presentation"
      },
      {
        "who": "prospect",
        "text": "Jimat elektrik. Tapi kalau kontrak lama saya risau.",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Saya faham. Komitmen bulanan perlu dilihat bersama jumlah kos dan tempoh penuh. Saya boleh jelaskan berdasarkan dokumen pelan semasa. Yang lebih merisaukan saudara ialah tempoh atau kemampuan bayar setiap bulan?",
        "note": "Jangan sembunyikan komitmen keseluruhan.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Pemasangan percuma semua sekali ke?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Pemasangan standard mungkin termasuk mengikut pelan, tetapi sesetengah kerja tambahan boleh melibatkan caj. Untuk elak salah faham, boleh saya tahu sama ada lokasi ada pendawaian dan tempat pemasangan yang sedia ada?",
        "note": "Elakkan dakwaan pemasangan percuma tanpa batas.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Kalau rosak sebelum habis bayar macam mana?",
        "stage": "objection"
      },
      {
        "who": "agent",
        "text": "Soalan penting. Waranti dan saluran servis bergantung pada produk serta syarat pelan semasa. Saya boleh semak sumber rasmi supaya maklumat tepat. Mahu saya terangkan perlindungan yang terpakai pada model pilihan saudara?",
        "note": "Jangan mereka-reka skop waranti.",
        "stage": "objection"
      },
      {
        "who": "prospect",
        "text": "Okay, saya nak cuba mohon.",
        "stage": "closing"
      },
      {
        "who": "agent",
        "text": "Baik, kita semak dahulu model, bayaran, tempoh, caj tambahan serta syarat utama. Jika semuanya jelas dan saudara bersetuju, kita boleh teruskan melalui portal permohonan rasmi. Ada apa-apa yang masih saudara ingin pastikan?",
        "note": "Tidak meminta IC, bank atau dokumen dalam chat Kick-Start.",
        "stage": "closing"
      },
      {
        "who": "action",
        "text": "Agent: pastikan produk, harga, terma, privasi dan persetujuan disahkan. Urus permohonan melalui saluran rasmi perniagaan; jangan berjanji bahawa permohonan pasti diluluskan.",
        "stage": "registration"
      },
      {
        "who": "prospect",
        "text": "Saya dah hantar dokumen. Lulus ke belum?",
        "stage": "followup"
      },
      {
        "who": "agent",
        "text": "Terima kasih maklumkan. Saya akan semak status melalui saluran rasmi dahulu. Sementara itu, adakah ada mesej dalam portal yang meminta tindakan lanjut?",
        "note": "Maklumkan status sebenar, bukan andaian.",
        "stage": "followup"
      },
      {
        "who": "action",
        "text": "Dalam simulasi ini, status permohonan dan jadual penghantaran atau pemasangan sudah disahkan secara rasmi. Jangan menganggap proses selesai tanpa pengesahan tersebut.",
        "stage": "registration"
      },
      {
        "who": "agent",
        "text": "Status permohonan sudah disahkan dan pihak berkenaan akan mengurus urusan seterusnya mengikut jadual rasmi. Ada hari atau masa yang saudara perlu elakkan untuk urusan penyerahan?",
        "note": "Bantuan selepas jualan adalah sebahagian daripada pengalaman pelanggan.",
        "stage": "aftersales"
      },
      {
        "who": "prospect",
        "text": "Aircond dah siap pasang. Terima kasih!",
        "stage": "aftersales"
      },
      {
        "who": "agent",
        "text": "Alhamdulillah, sama-sama! 😊 Jika ada persoalan tentang penggunaan atau servis, boleh hubungi saya melalui saluran yang sesuai. Semoga selesa menggunakannya.",
        "note": "Teruskan khidmat pelanggan tanpa menuntut referral atau ulasan.",
        "stage": "aftersales"
      }
    ]
  },
  {
    "id": "bl-reactivate",
    "role": "BL",
    "title": "Agent semakin menyepi",
    "category": "Perjalanan A–Z",
    "subtitle": "Bimbingan berhemah apabila ejen tidak aktif",
    "outcome": "Matlamatnya mengenal pasti halangan sebenar dan langkah yang dipersetujui, bukan memaksa ejen mencapai sasaran.",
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
    "id": "objection-price",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Bantahan: Harga terlalu mahal",
    "subtitle": "Belajar membezakan kekangan kewangan daripada keraguan tentang nilai sesuatu produk.",
    "outcome": "Matlamatnya membantu pelanggan menilai kemampuan sebenar, bukan memaksa mereka bersetuju.",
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
    ]
  },
  {
    "id": "objection-think",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Bantahan: Saya nak fikir dulu",
    "subtitle": "Belajar bertanya dengan sopan tanpa menganggap pelanggan mesti membeli hari ini.",
    "outcome": "Membantu pelanggan membuat keputusan bermaklumat, termasuk keputusan untuk tidak membeli.",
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
    ]
  },
  {
    "id": "objection-spouse",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Bantahan: Nak bincang dengan pasangan",
    "subtitle": "Belajar menghormati keputusan bersama dan memberi bahan yang mudah dibandingkan.",
    "outcome": "Persetujuan pasangan tidak patut dipintas dengan teknik tekanan atau janji yang tidak benar.",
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
    ]
  },
  {
    "id": "objection-compare",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Bantahan: Jenama lain lebih murah",
    "subtitle": "Belajar membuat perbandingan yang adil, bukan memburukkan pesaing.",
    "outcome": "Jangan menyatakan produk sendiri paling baik tanpa bukti atau mengaburkan kos keseluruhan.",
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
    ]
  },
  {
    "id": "objection-contract",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Bantahan: Kontrak terlalu panjang",
    "subtitle": "Belajar menjelaskan tempoh, jumlah bayaran dan syarat sebelum pelanggan bersetuju.",
    "outcome": "Pelanggan perlu memahami komitmen penuh sebelum meneruskan permohonan.",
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
    ]
  },
  {
    "id": "objection-installation",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Bantahan: Pemasangan dan servis",
    "subtitle": "Belajar membezakan pemasangan standard, caj tambahan serta perlindungan waranti.",
    "outcome": "Hanya janji apa yang tertulis dalam syarat model dan kontrak yang masih sah.",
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
    ]
  },
  {
    "id": "objection-ghosting",
    "role": "BA",
    "category": "Latih bantahan",
    "title": "Prospek senyap selepas bertanya",
    "subtitle": "Belajar membuat susulan yang memberi nilai tanpa menghantar mesej bertubi-tubi.",
    "outcome": "Tidak semua prospek perlu ditutup sebagai jualan. Hormati pelanggan yang memilih untuk tidak menjawab.",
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
    ]
  },
  {
    "id": "leader-objection-new",
    "role": "BL",
    "category": "Latih bantahan",
    "title": "Bantahan calon: Tiada pengalaman menjual",
    "subtitle": "Belajar menerangkan peluang secara realistik tanpa menjanjikan pendapatan.",
    "outcome": "Membantu calon menilai sama ada peranan ini sesuai untuk keadaan dan komitmennya.",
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
    ]
  },
  {
    "id": "leader-objection-time",
    "role": "BL",
    "category": "Latih bantahan",
    "title": "Bantahan Agent: Tak cukup masa",
    "subtitle": "Belajar mengenal pasti halangan sebenar dan menyusun langkah kecil yang dipersetujui.",
    "outcome": "Pengaktifan Agent ialah proses membimbing, bukan menguatkuasakan aktiviti yang tidak realistik.",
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
    ]
  }
];
Object.freeze(window.KS_EXAMPLES);
