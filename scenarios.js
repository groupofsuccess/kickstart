/* RG Kick-Start — Perjalanan contoh, ditulis khusus untuk latihan praktikal.
 * Semua watak dan perbualan ialah simulasi; bukan janji hasil, polisi atau SOP rasmi.
 * Setiap tindakan boleh dilihat tanpa kuiz. */
window.KS_EXAMPLES = [
  {
    id:'bl-recruit',role:'BL',title:'Rekrut BA pertama',subtitle:'Daripada mesej Threads kepada permohonan dan onboarding',
    outcome:'Contoh tamat apabila BA diluluskan dan memahami tindakan pertama. Kelulusan adalah andaian dalam simulasi.',
    turns:[
      {who:'prospect',text:'Salam, boleh saya tahu peluang yang ada?'},
      {who:'agent',text:'Waalaikumussalam. 😊 Saya Business Leader di Singer – Group of Success (GOS). Kami membuka peluang menjadi ejen Singer dengan pendapatan berdasarkan jualan. Boleh saya tahu nama saudara?',note:'Sambut pertanyaan dan dapatkan nama; belum perlu beri semua pautan.'},
      {who:'prospect',text:'Saya Hakim. Tak pernah buat sales. Boleh join ke?'},
      {who:'agent',text:'Boleh mula belajar walaupun belum ada pengalaman. 😊 Saya akan bantu dengan panduan dan bahan pemasaran. Peluang ini tetap memerlukan usaha mendapatkan pelanggan. Untuk penerangan ringkas boleh lihat: https://bit.ly/singerbusiness',note:'Tetapkan jangkaan realistik; jangan janjikan pendapatan mudah.'},
      {who:'prospect',text:'Produk apa yang ejen jual sebenarnya?'},
      {who:'agent',text:'Antara produk yang boleh dipromosikan ialah kelengkapan rumah Singer. Boleh tengok gambaran produk melalui katalog di sini: https://bit.ly/singercatalogue. Jika ada produk yang saudara mahu faham lebih lanjut, saya boleh bantu jelaskan.',note:'Jangan menyembunyikan katalog semata-mata untuk memaksa pendaftaran.'},
      {who:'prospect',text:'Komisen dapat terus ke? Berapa banyak?'},
      {who:'agent',text:'Komisen adalah berdasarkan jualan yang memenuhi syarat skim semasa. Ada komisen asas dan insentif tertentu mengikut pencapaian. Saya boleh tunjukkan contoh pengiraan, tetapi jumlah sebenar bergantung pada jualan serta kelayakan.',note:'Terangkan struktur tanpa menjamin pendapatan.'},
      {who:'prospect',text:'Okay saya berminat. Macam mana daftar?'},
      {who:'agent',text:'Baik, saya boleh bantu menghantar jemputan permohonan rasmi Singer. 😊 Jika saudara setuju, boleh kongsikan nama penuh, nombor telefon dan e-mel aktif untuk tujuan jemputan?',note:'Minta persetujuan dengan tujuan data yang jelas.'},
      {who:'prospect',text:'Baik. Saya akan bagi butiran tersebut secara peribadi.'},
      {who:'action',text:'BL: Masukkan butiran yang dibenarkan ke Agent Invitations dalam ACAS. Semak ejaan dan e-mel sebelum klik Send Invitation. Jangan simpan dokumen sensitif dalam Kick-Start.'},
      {who:'agent',text:'Jemputan pendaftaran telah saya hantarkan. Sila semak e-mel saudara, termasuk folder Spam. Ikut pautan tersebut untuk sahkan e-mel dan lengkapkan permohonan serta dokumen yang diperlukan. Permohonan masih tertakluk pada kelulusan pentadbir.',note:'Jangan kata “sudah jadi ejen” sebelum diluluskan.'},
      {who:'prospect',text:'Saya dah submit. Lepas ni apa pula?'},
      {who:'agent',text:'Terima kasih. 😊 Kita tunggu keputusan rasmi dahulu. Jika ada dokumen tambahan atau perkara perlu dibetulkan, saya bantu terangkan langkah yang dimaklumkan oleh sistem.',note:'Bezakan status dihantar daripada diluluskan.'},
      {who:'action',text:'Dalam simulasi ini, pentadbir ACAS telah meluluskan permohonan. BL perlu menyemak status sebenar sebelum menghantar mesej seterusnya.'},
      {who:'agent',text:'Alhamdulillah, permohonan saudara telah diluluskan. Tahniah! 😊 Selepas ini saya bantu saudara kenal produk, bahan jualan dan langkah mendapatkan prospek pertama. Kita mulakan satu perkara pada satu masa. Pernah berkongsi produk dengan kenalan sebelum ini?',note:'Sambut BA baharu secara peribadi dan mulakan bimbingan.'},
      {who:'prospect',text:'Belum pernah. Tapi saya nak cuba.'},
      {who:'agent',text:'Bagus. Kita mulakan dengan satu produk yang saudara mudah faham, sediakan satu posting ringkas dan lihat respon pertama. Jika ada orang bertanya, salin mesej itu ke Kick-Start untuk kita susun jawapan yang sesuai. Saya akan bantu semak langkah permohonan jika ada pelanggan berminat.',note:'Aktivasi BA: tindakan pertama kecil, bukan latihan panjang.'}
    ]
  },
  {
    id:'ba-firstsale',role:'BA',title:'Jualan aircond pertama',subtitle:'Pertanyaan → keperluan → bantahan → permohonan → selepas jualan',
    outcome:'Contoh pelanggan meneruskan permohonan; keputusan dan pemasangan hanya mengikut pengesahan rasmi.',
    turns:[
      {who:'prospect',text:'Salam, aircond Singer ni berapa sebulan?'},
      {who:'agent',text:'Waalaikumussalam. 😊 Singer ada beberapa pilihan kapasiti. Boleh saya tahu aircond itu untuk bilik tidur atau ruang lain? Saya bantu lihat model yang sesuai dahulu.',note:'Kenal pasti keperluan sebelum beri satu harga yang mungkin tidak relevan.'},
      {who:'prospect',text:'Bilik tidur kecil. Bajet bawah RM100 sebulan.'},
      {who:'agent',text:'Baik. Untuk bilik tidur kecil, model 1.0 HP mungkin boleh dipertimbangkan tertakluk pada keadaan ruang. Saya boleh semak maklumat harga dan tempoh pakej yang masih berkuat kuasa. Encik/Cik lebih pentingkan jimat elektrik atau penyejukan cepat?',note:'Cadangan awal tidak boleh menggantikan penilaian kesesuaian kapasiti.'},
      {who:'prospect',text:'Jimat elektrik. Tapi kalau kontrak lama saya risau.'},
      {who:'agent',text:'Saya faham. Komitmen bulanan memang perlu dinilai bersama jumlah keseluruhan dan tempoh perjanjian. Saya akan terangkan terma pakej rasmi supaya Encik/Cik dapat pertimbangkan dengan jelas, bukan tengok bayaran bulanannya sahaja.',note:'Jangan sembunyikan komitmen keseluruhan.'},
      {who:'prospect',text:'Pemasangan percuma semua sekali ke?'},
      {who:'agent',text:'Untuk pemasangan standard ada komponen yang termasuk dalam pakej, tetapi kerja tambahan bergantung pada keadaan rumah dan boleh dikenakan caj. Saya boleh semak senarai rasmi supaya Encik/Cik tahu apa yang termasuk sebelum meneruskan.',note:'Elakkan dakwaan pemasangan percuma tanpa batas.'},
      {who:'prospect',text:'Kalau rosak sebelum habis bayar macam mana?'},
      {who:'agent',text:'Soalan yang penting. Saya boleh bantu semak syarat waranti serta saluran servis yang terpakai untuk model dan pakej pilihan. Saya tak mahu tersalah beri jaminan tentang perkara yang tidak dilindungi.',note:'Jangan mereka-reka skop waranti.'},
      {who:'prospect',text:'Okay, saya nak cuba mohon.'},
      {who:'agent',text:'Baik, saya bantu terangkan proses permohonan rasmi. Sebelum itu, saya akan pastikan model, bayaran, tempoh dan syarat yang berkaitan telah dijelaskan. Untuk maklumat dan dokumen, kita gunakan saluran permohonan Singer yang dibenarkan sahaja.',note:'Tidak meminta IC, bank atau dokumen dalam chat Kick-Start.'},
      {who:'action',text:'BA: Sahkan harga dan terma semasa, kemudian urus permohonan melalui saluran rasmi Singer. Jangan maklumkan “lulus” sehingga menerima pengesahan.'},
      {who:'prospect',text:'Saya dah hantar dokumen. Lulus ke belum?'},
      {who:'agent',text:'Terima kasih, Encik/Cik. Saya akan semak status permohonan melalui saluran rasmi dahulu. Bila ada pengesahan, saya maklumkan langkah seterusnya ya.',note:'Maklumkan status sebenar, bukan andaian.'},
      {who:'action',text:'Dalam simulasi, status rasmi mengesahkan permohonan diterima dan dijadualkan untuk pemasangan. Semak status serta tarikh sebenar sebelum meneruskan.'},
      {who:'agent',text:'Permohonan telah disahkan dalam sistem, dan proses pemasangan akan diurus mengikut jadual yang dimaklumkan. Saya bantu semak butiran dan sebarang keperluan di lokasi supaya Encik/Cik bersedia.',note:'Bantuan selepas jualan adalah sebahagian daripada pengalaman pelanggan.'},
      {who:'prospect',text:'Aircond dah siap pasang. Terima kasih!'},
      {who:'agent',text:'Alhamdulillah, sama-sama. 😊 Semoga selesa digunakan. Jika ada pertanyaan tentang penggunaan atau servis, boleh hubungi saluran sokongan rasmi atau maklumkan kepada saya untuk saya bantu rujuk.',note:'Teruskan khidmat pelanggan tanpa menuntut referral atau ulasan.'}
    ]
  },
  {
    id:'bl-reactivate',role:'BL',title:'BA semakin menyepi',subtitle:'Bimbingan berhemah apabila ejen tidak aktif',
    outcome:'Matlamatnya mengenal pasti halangan sebenar dan langkah yang dipersetujui, bukan memaksa ejen mencapai sasaran.',
    turns:[
      {who:'action',text:'Situasi: BA berdaftar dua minggu lalu tetapi belum berkongsi aktiviti. BL belum tahu sama ada ejen menghadapi masalah, tidak berminat atau sibuk.'},
      {who:'agent',text:'Assalamualaikum. 😊 Saya nak bertanya khabar dan tengok bagaimana perkembangan saudara selepas menyertai pasukan. Ada apa-apa perkara yang membuatkan saudara susah nak mula? Kalau ada, kita cuba selesaikan satu demi satu.',note:'Elakkan terus melabel BA malas atau tidak komited.'},
      {who:'prospect',text:'Waalaikumussalam. Saya sebenarnya blur nak mula dari mana. Banyak sangat bahan.'},
      {who:'agent',text:'Terima kasih sebab terus terang. Kita tak perlu buka semua bahan serentak. Saya cadangkan saudara pilih satu produk yang mudah difahami dahulu. Saya bantu sediakan satu contoh mesej pembukaan, kemudian saudara cuba bila sudah bersedia.',note:'Kurangkan beban, bukannya menambah tugasan latihan.'},
      {who:'prospect',text:'Takut orang tak reply pula.'},
      {who:'agent',text:'Itu biasa bila baru bermula. Matlamat awal bukan terus dapat closing, tetapi belajar membuka perbualan yang sopan dan relevan. Kalau ada orang balas, kita boleh susun respons bersama melalui Kick-Start.',note:'Bina keyakinan melalui tindakan kecil yang boleh dicapai.'},
      {who:'prospect',text:'Saya kerja shift. Masa pun tak menentu.'},
      {who:'agent',text:'Faham. Jadi kita ikut kemampuan masa saudara. Tak perlu janji posting setiap hari. Apa kata pilih satu tempoh yang selesa minggu ini untuk cuba satu langkah kecil? Kalau sekarang belum sesuai pun tidak mengapa.',note:'Hormati situasi BA dan elakkan tekanan yang tidak realistik.'},
      {who:'prospect',text:'Malam Ahad saya boleh cuba.'},
      {who:'agent',text:'Baik, kita cuba malam Ahad. Saya akan kongsi satu contoh pendek dan pautan produk yang relevan. Selepas itu kita semak bersama apa respons yang diterima, tanpa perlu tergesa-gesa.',note:'Tetapkan susulan yang dipersetujui, bukan memantau setiap masa.'},
      {who:'action',text:'BL: Catat masa susulan yang dipersetujui. Jika BA tetap tidak aktif, tanyakan semula kesediaannya dengan sopan dan hormati keputusan untuk berehat atau berhenti.'}
    ]
  }
];

// v10: extensive practical journeys based on curated examples and explicit SOP gaps.
window.KS_EXAMPLES.unshift(
  {
    id:'bl-from-recruitment-to-sale',role:'BL',title:'BL: Daftar BA hingga jualan pertama',
    subtitle:'Satu perjalanan lengkap • Recruitment → ACAS → BOP/declaration → onboarding → prospek → permohonan → status jualan',
    outcome:'Simulasi kerja end-to-end. BOP dan declaration bukan disahkan sebagai langkah wajib Singer. Peringkat first sale hanya dianggap selesai selepas status rasmi Singer disahkan; tiada hasil dijamin.',
    statusNote:'BOP, declaration, kaedah eskalasi dan takrif rasmi “first sale” masih perlu SOP Singer. Petunjuk Fast Approval hanyalah perintis Dis 2026–Feb 2027.',
    turns:[
      {who:'action',text:'LANGKAH 1 — BL menerima pertanyaan recruitment daripada Threads/WhatsApp. Berikan gambaran peluang secara telus, bukan menjanjikan pendapatan.'},
      {who:'prospect',text:'Salam. Saya nampak posting pasal Singer. Boleh join walaupun belum pernah buat sales?'},
      {who:'agent',text:'Waalaikumussalam. 😊 Boleh belajar walaupun belum berpengalaman. Di Singer, ejen mempromosikan produk kelengkapan rumah, dan pendapatan bergantung pada jualan yang memenuhi syarat. Saya akan bantu langkah awal. Saudara lebih berminat buat secara sambilan atau mahu tahu dulu bagaimana ia berfungsi?',note:'Tanya keperluan dan letak jangkaan yang realistik.'},
      {who:'prospect',text:'Sambilan dulu. Ada penerangan ringkas?'},
      {who:'agent',text:'Boleh. Ini penerangan peluang Singer: https://bit.ly/singerbusiness. Boleh juga lihat katalog di https://bit.ly/singercatalogue. Selepas baca, kalau ada bahagian yang kurang jelas, kita bincang satu demi satu.',note:'Maklumat asas tidak patut digantung pada syarat mendaftar.'},
      {who:'prospect',text:'Saya berminat nak mohon. Apa yang perlu saya bagi?'},
      {who:'agent',text:'Baik. Jika saudara setuju menerima jemputan permohonan rasmi, saya perlukan nama penuh, nombor telefon dan e-mel aktif untuk dimasukkan melalui ACAS. Selepas menerima jemputan, saudara sendiri melengkapkan pengesahan dan permohonan.',note:'Hanya minta data melalui saluran yang sesuai dan dengan persetujuan.'},
      {who:'action',text:'LANGKAH 2 — BL semak maklumat yang calon serahkan secara peribadi dan hantar jemputan melalui ACAS. Jangan letak nombor IC, dokumen bank atau OTP ke dalam Kick-Start.'},
      {who:'prospect',text:'Saya dah dapat e-mel dan dah submit. Maksudnya saya dah jadi ejen?'},
      {who:'agent',text:'Bagus, terima kasih kerana lengkapkan permohonan. 😊 Status “sudah hantar” belum bermaksud diluluskan. Kita tunggu pengesahan rasmi pentadbir. Jika sistem minta pembetulan, saya bantu semak arahannya.',note:'Bezakan submission dan approval.'},
      {who:'prospect',text:'Kalau tak dapat Agent ID macam mana?'},
      {who:'agent',text:'Kita semak status permohonan terlebih dahulu, kemudian pastikan e-mel yang digunakan betul dan lihat folder Spam. Jika sistem sudah menunjukkan kelulusan tetapi ID/akses masih belum ada, kita rujuk saluran sokongan yang ditetapkan. Jangan kongsi kata laluan atau OTP dengan sesiapa.',note:'Penyelesaian masalah asas; laluan eskalasi Singer khusus masih perlu disahkan.'},
      {who:'action',text:'LANGKAH 3 — Dalam SIMULASI, kelulusan disahkan secara rasmi. BL semak status sebenar terlebih dahulu. Jika belum diluluskan, kekal pada langkah pemantauan.'},
      {who:'agent',text:'Alhamdulillah, permohonan saudara sudah diluluskan dalam sistem. Tahniah! 🌱 Sekarang saya bantu saudara mulakan aktiviti sebagai ejen. Kita fokus satu perkara pada satu masa supaya tidak serabut.'},
      {who:'prospect',text:'Kena pergi BOP dulu ke? Lepas tu declare macam mana?'},
      {who:'agent',text:'BOP biasanya merujuk sesi pengenalan peluang perniagaan, manakala declaration ialah memperkenalkan diri sebagai ejen kepada kenalan. Tetapi saya akan sahkan dahulu arahan Singer semasa—saya tak mahu kata ia wajib atau susunannya tetap tanpa pengesahan. Sementara itu, kita boleh semak akses, kenali produk dan sediakan bahan pengenalan yang betul.',note:'Konsep ini berasal daripada amalan kumpulan LG; bukan SOP Singer yang telah dibuktikan.'},
      {who:'action',text:'LANGKAH 4 — BL semak arahan BOP/declaration semasa dengan pengurusan Singer. Jangan menguatkuasakan urutan khusus sebelum ada SOP sah. Semak juga akses sistem dan bahan rasmi.'},
      {who:'prospect',text:'Okay. Tapi saya tak tahu produk mana nak mula.'},
      {who:'agent',text:'Tak perlu hafal semua produk sekali gus. Kita pilih satu kategori dahulu berdasarkan minat saudara. Fahamkan manfaat asas, bayaran dan tempoh yang disahkan, kemudian kita sediakan satu posting yang jujur. Kalau prospek bertanya, bawa mesej itu ke Kick-Start dan kita jawab bersama.',note:'Bimbingan tindakan kecil daripada latihan Rich Group dan panduan onboarding.'},
      {who:'action',text:'LANGKAH 5 — BA buat declaration hanya apabila status ejen dan bahan pemasaran telah disahkan. BL boleh semak satu posting; elakkan dakwaan promosi atau komisen yang belum sah.'},
      {who:'prospect',text:'Dah posting. Ada orang WhatsApp tanya aircond RM berapa sebulan. Saya jawab apa?'},
      {who:'agent',text:'Bagus, itu prospek pertama saudara. 😊 Jawab dahulu perkara yang ditanya menggunakan harga Singer yang masih sah. Kemudian tanya satu perkara penting seperti saiz bilik atau ruang, supaya cadangan kapasiti tidak tersasar. Jangan terus meminta dokumen.',note:'Gunakan Balas Sekarang untuk respons tepat dan semak harga melalui knowledge base semasa.'},
      {who:'action',text:'LANGKAH 6 — BL semak respons WhatsApp BA. Pastikan harga, tempoh, caj pemasangan tambahan dan istilah ETO sesuai dengan dokumen terkini. Jangan paksa closing.'},
      {who:'prospect',text:'Customer kata dia nak proceed! Dah kira first sale ke?'},
      {who:'agent',text:'Alhamdulillah, itu perkembangan yang baik. Kita masih perlu bantu pelanggan melalui permohonan rasmi. Minat pelanggan atau permohonan yang baru dimasukkan belum semestinya jualan disahkan. Kita ikut proses Singer, tunggu status kelulusan, perjanjian dan pemasangan yang berkenaan.',note:'Jangan samakan prospek setuju, key-in, kelulusan, pemasangan dan pengiktirafan jualan.'},
      {who:'action',text:'LANGKAH 7 — BA mengurus permohonan pelanggan melalui saluran rasmi dan dokumen yang diminta secara selamat. Untuk produk S, Fast Approval perintis Dis 2026–Feb 2027 mempunyai proses khusus; sahkan tempoh program semasa. Jika ditolak/tertangguh, semak status rasmi dan alasan yang dibenarkan.'},
      {who:'prospect',text:'Permohonan pelanggan dah diluluskan. Pemasangan pun dah siap. Bila boleh tanda first sale saya?'},
      {who:'agent',text:'Tahniah atas usaha pertama ini! 🎉 Kita semak rekod transaksi dalam sistem Singer dan pastikan status yang diiktiraf bagi jualan ejen sudah dipenuhi. Saya tak mahu silap anggap pemasangan sahaja sebagai syarat komisen. Bila status rasmi disahkan, barulah kita rekod pencapaian jualan pertama saudara.',note:'Takrif first sale dan kelayakan komisen memerlukan SOP/sistem Singer yang disahkan.'},
      {who:'action',text:'LANGKAH 8 — BL sahkan status jualan pertama melalui portal/rekod rasmi Singer, semak susulan servis pelanggan dan bantu BA menilai pelajaran daripada proses ini. Jika status belum jelas, tandakan “menunggu pengesahan”, bukan “selesai”.'}
    ]
  },
  {
    id:'ba-first-sale-challenges',role:'BA',title:'BA: Prospek, permohonan & halangan',
    subtitle:'Jalan cerita alternatif • Bertanya harga → membandingkan → permohonan → tertangguh → susulan',
    outcome:'Simulasi tidak menganggap permohonan sebagai jualan berjaya. Pelanggan boleh memilih untuk tidak meneruskan; respons perlu menghormati keputusan itu.',
    statusNote:'Harga/promosi dan tatacara Fast Approval mungkin berubah. Sahkan knowledge base terkini sebelum mesej dihantar.',
    turns:[
      {who:'prospect',text:'Saya nak aircond tapi bajet tak besar. Ada RM80 sebulan ke?'},
      {who:'agent',text:'Ada pilihan dalam katalog Singer yang boleh kita semak mengikut harga semasa. Boleh saya tahu aircond itu untuk bilik berapa besar, dan berapa bajet bulanan yang paling selesa untuk Encik/Cik?',note:'Jangan menganggap harga daripada promosi lama masih tersedia.'},
      {who:'prospect',text:'Bilik kecil. Saya nak banding dengan brand lain dulu.'},
      {who:'agent',text:'Boleh sangat. 😊 Untuk buat perbandingan yang adil, kita boleh tengok kapasiti, penggunaan tenaga, servis, kos pemasangan dan jumlah keseluruhan bayaran—bukan ansuran bulanan sahaja. Apa perkara yang paling penting bagi Encik/Cik?',note:'Bantu pelanggan membuat keputusan bermaklumat.'},
      {who:'prospect',text:'Kalau pemasangan percuma, maknanya tak perlu bayar apa-apa lagi?'},
      {who:'agent',text:'Pemasangan standard mungkin termasuk dalam pakej mengikut model, tetapi kerja tambahan di lokasi boleh dikenakan caj. Saya boleh semak senarai terkini dan cadangkan pemeriksaan keperluan pemasangan dahulu supaya tidak ada kejutan kos.',note:'Jangan tutup kemungkinan caj tambahan.'},
      {who:'prospect',text:'Okey saya nak cuba. Kalau ada rekod kredit, confirm tak lulus kan?'},
      {who:'agent',text:'Saya tak boleh menjanjikan keputusan hanya daripada satu maklumat kredit. Kelayakan dinilai oleh pihak yang berkenaan. Saya bantu semak kategori produk dan syarat permohonan yang masih berkuat kuasa sebelum kita tentukan langkah seterusnya.',note:'Fast Approval perintis untuk produk S mempunyai tempoh dan syarat; jangan cakap semua pemohon pasti lulus.'},
      {who:'action',text:'BA: Gunakan saluran rasmi Singer untuk permohonan. Terangkan syarat privasi; jangan terima OTP, kata laluan atau dokumen bank melalui Kick-Start. Jelaskan status permohonan selepas semakan dalam sistem.'},
      {who:'prospect',text:'Dah hantar. Kenapa masih pending?'},
      {who:'agent',text:'Terima kasih kerana maklumkan. Saya akan semak status rasmi permohonan dan sama ada ada maklumat atau dokumen tambahan yang diminta. Saya tak mahu beri tarikh kelulusan yang tidak disahkan. Saya maklumkan langkah seterusnya selepas mendapat status sebenar ya.',note:'Tiada janji masa semakan yang tidak disahkan.'},
      {who:'action',text:'Jika permohonan diluluskan, teruskan perjanjian/pemasangan mengikut prosedur rasmi yang sah. Jika ditolak atau pelanggan menarik diri, hormati keputusan dan tutup perbualan dengan baik.'},
      {who:'prospect',text:'Saya nak tangguh dulu. Boleh?'},
      {who:'agent',text:'Boleh, tentu sekali. Terima kasih kerana berterus terang. 😊 Saya hormati keputusan Encik/Cik. Kalau mahu sambung semula kemudian, boleh hubungi saya bila-bila masa. Saya tidak akan mendesak.',note:'Kejayaan komunikasi tidak semestinya bermaksud jualan berlaku.'}
    ]
  }
);
Object.freeze(window.KS_EXAMPLES);
