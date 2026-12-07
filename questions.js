/*
  BANK SOAL — edit file ini untuk menambah/mengubah soal.
  Setiap soal:
    id          : unik (string)
    category    : label kelompok (opsional, tampil di review)
    question    : teks pertanyaan
    options     : [{ id, text }, ...]  (id unik dalam satu soal)
    answer      : id opsi yang benar
    explanation : pembahasan singkat (opsional; kosong = tidak ditampilkan)
*/
window.QUIZ_CONFIG = {
  title: "Uji Kompetensi Auditor Forensik",
  description: "Latihan 80 soal berdasarkan SKKNI Bidang Audit Forensik (Kepmenakertrans No. 46 Tahun 2009), mencakup 5 unit kompetensi.",
  perSession: 20,         // jumlah soal per sesi (maks. = jumlah soal di bank, 80)
  secondsPerQuestion: 60  // untuk estimasi waktu
};

window.QUESTIONS = [
 {
  "id": "k1-01",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Prinsip utama dalam menghitung kerugian keuangan negara adalah actual loss, yang berarti kerugian tersebut harus bersifat...",
  "options": [
   {
    "id": "a",
    "text": "Potensial dan dapat diperkirakan di masa depan"
   },
   {
    "id": "b",
    "text": "Nyata, pasti jumlahnya, dan telah terjadi akibat perbuatan melawan hukum"
   },
   {
    "id": "c",
    "text": "Subjektif berdasarkan taksiran penyidik"
   },
   {
    "id": "d",
    "text": "Kumulatif termasuk keuntungan yang diharapkan (opportunity cost)"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-02",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Dalam perkara pengadaan barang/jasa yang terdapat kemahalan harga (mark-up), rumus penghitungan kerugian keuangan negara yang tepat adalah...",
  "options": [
   {
    "id": "a",
    "text": "Harga HPS dikurangi harga kontrak"
   },
   {
    "id": "b",
    "text": "Harga realisasi pembayaran bersih (setelah pajak) dikurangi harga pasar wajar saat transaksi"
   },
   {
    "id": "c",
    "text": "Harga pasar saat audit dikurangi nilai kontrak"
   },
   {
    "id": "d",
    "text": "Nilai kontrak dikurangi biaya operasional penyedia"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-03",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Apabila terjadi pekerjaan konstruksi fiktif 100% namun rekanan telah menerima pembayaran penuh (setelah dipotong pajak yang disetor ke kas negara), maka nilai kerugian keuangan negaranya adalah...",
  "options": [
   {
    "id": "a",
    "text": "Sebesar nilai kontrak bruto termasuk PPN dan PPh"
   },
   {
    "id": "b",
    "text": "Sebesar nilai realisasi pembayaran bersih yang diterima rekanan (tidak termasuk pajak yang masuk ke kas negara)"
   },
   {
    "id": "c",
    "text": "Sebesar 50% dari nilai kontrak"
   },
   {
    "id": "d",
    "text": "Nihil karena kontrak telah ditandatangani"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-04",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Dalam kasus kekurangan volume pekerjaan fisik konstruksi, metode penghitungan kerugian yang digunakan auditor adalah...",
  "options": [
   {
    "id": "a",
    "text": "Metode perbandingan harga pasar"
   },
   {
    "id": "b",
    "text": "Metode selisih volume terpasang (hasil pemeriksaan fisik ahli) dengan volume yang dibayarkan dikalikan harga satuan kontrak"
   },
   {
    "id": "c",
    "text": "Metode rasio likuiditas perusahaan"
   },
   {
    "id": "d",
    "text": "Metode penyusutan aktiva tetap"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-05",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Bagaimana perlakuan pajak (PPN dan PPh) dalam penghitungan kerugian keuangan negara apabila pajak tersebut terbukti telah dipungut dan disetorkan ke kas negara?",
  "options": [
   {
    "id": "a",
    "text": "Tetap diperhitungkan sebagai bagian dari kerugian negara"
   },
   {
    "id": "b",
    "text": "Tidak diperhitungkan sebagai kerugian negara karena uangnya telah kembali ke kas negara"
   },
   {
    "id": "c",
    "text": "Dihitung setengahnya sebagai denda administrasi"
   },
   {
    "id": "d",
    "text": "Ditambahkan ke dalam nilai keuntungan tidak sah rekanan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-06",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Dalam tindak pidana suap murni (penyuapan dari pihak swasta kepada pejabat tanpa menggunakan dana APBN/APBD), simpulan penghitungan kerugian keuangan negaranya adalah...",
  "options": [
   {
    "id": "a",
    "text": "Sebesar nilai suap yang diterima"
   },
   {
    "id": "b",
    "text": "Sebesar dua kali lipat nilai suap"
   },
   {
    "id": "c",
    "text": "Tidak terdapat kerugian keuangan negara karena dana berasal dari pihak swasta"
   },
   {
    "id": "d",
    "text": "Sebesar gaji pejabat selama menjabat"
   }
  ],
  "answer": "c",
  "explanation": ""
 },
 {
  "id": "k1-07",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Untuk memastikan objek fisik yang dihitung kerugiannya memiliki spesifikasi teknis yang valid (seperti mutu beton atau ketebalan aspal), auditor forensik wajib melibatkan...",
  "options": [
   {
    "id": "a",
    "text": "Saksi ahli teknis/insinyur sipil yang kompeten dan independen"
   },
   {
    "id": "b",
    "text": "Bagian humas instansi terperiksa"
   },
   {
    "id": "c",
    "text": "Konsultan pajak perusahaan rekanan"
   },
   {
    "id": "d",
    "text": "Masyarakat sekitar lokasi proyek"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k1-08",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Unsur utama yang membedakan audit penghitungan kerugian keuangan negara dengan audit keuangan reguler adalah...",
  "options": [
   {
    "id": "a",
    "text": "Penggunaan uji petik (sampling) secara acak"
   },
   {
    "id": "b",
    "text": "Adanya keterkaitan kausalitas langsung antara penyimpangan (perbuatan melawan hukum) dengan timbulnya kerugian keuangan"
   },
   {
    "id": "c",
    "text": "Fokus pada kewajaran penyajian laporan keuangan secara keseluruhan"
   },
   {
    "id": "d",
    "text": "Tidak diperlukannya bukti dokumen asli"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-09",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Dalam kasus penyalahgunaan aset milik negara/BUMN yang disewakan secara tidak sah oleh oknum pejabat dan uang sewanya dinikmati pribadi, kerugian negara dihitung berdasarkan...",
  "options": [
   {
    "id": "a",
    "text": "Nilai perolehan aset tersebut saat dibeli"
   },
   {
    "id": "b",
    "text": "Nilai pendapatan sewa yang seharusnya diterima negara/BUMN namun tidak disetorkan ke kas"
   },
   {
    "id": "c",
    "text": "Nilai jual objek pajak (NJOP) aset"
   },
   {
    "id": "d",
    "text": "Biaya pemeliharaan aset selama masa sewa"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-10",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Apabila terjadi pemberian kredit fiktif pada bank BUMN menggunakan dokumen agunan palsu, maka nilai kerugian keuangan negaranya adalah...",
  "options": [
   {
    "id": "a",
    "text": "Sebesar plafon kredit yang dicairkan dikurangi angsuran pokok yang telah dibayar (jika ada)"
   },
   {
    "id": "b",
    "text": "Sebesar bunga kredit selama masa tenor"
   },
   {
    "id": "c",
    "text": "Sebesar nilai taksiran agunan palsu"
   },
   {
    "id": "d",
    "text": "Sebesar biaya administrasi pencairan kredit"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k1-11",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Metode Net Worth Method (Metode Kekayaan Bersih) dalam audit forensik umumnya digunakan untuk menghitung...",
  "options": [
   {
    "id": "a",
    "text": "Kekurangan volume pekerjaan jalan"
   },
   {
    "id": "b",
    "text": "Tambahan kekayaan atau penghasilan tidak sah yang tidak dapat dijelaskan sumbernya oleh pelaku"
   },
   {
    "id": "c",
    "text": "Selisih kurs mata uang asing dalam impor barang"
   },
   {
    "id": "d",
    "text": "Biaya penyusutan mesin pabrik"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-12",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Sebelum menetapkan simpulan nilai kerugian keuangan negara, auditor wajib melakukan konfirmasi atau klarifikasi terhadap bukti-bukti transaksi kepada pihak terkait yang dituangkan dalam...",
  "options": [
   {
    "id": "a",
    "text": "Surat Perintah Mulai Kerja (SPMK)"
   },
   {
    "id": "b",
    "text": "Berita Acara Klarifikasi (BAK) atau Berita Acara Permintaan Keterangan"
   },
   {
    "id": "c",
    "text": "Laporan Keuangan Triwulanan"
   },
   {
    "id": "d",
    "text": "Pakta Integritas"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-13",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Jika dalam satu proyek terdapat beberapa item pekerjaan yang mengalami kemahalan harga (mark-up) dan ada pula item yang harganya lebih murah (under-price) dari harga pasar, bagaimana perlakuan auditor dalam menghitung kerugian?",
  "options": [
   {
    "id": "a",
    "text": "Mengkompensasikan (offset) nilai under-price untuk mengurangi nilai mark-up"
   },
   {
    "id": "b",
    "text": "Menghitung kerugian hanya dari item yang mengalami mark-up tanpa dikompensasi dengan item yang under-price"
   },
   {
    "id": "c",
    "text": "Mengabaikan seluruh item karena dianggap seimbang"
   },
   {
    "id": "d",
    "text": "Mengambil nilai rata-rata dari seluruh item pekerjaan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-14",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Siapakah pihak yang berwenang mengajukan permintaan penghitungan kerugian keuangan negara dalam perkara tindak pidana korupsi pada tahap penyidikan?",
  "options": [
   {
    "id": "a",
    "text": "Terdakwa atau penasihat hukumnya"
   },
   {
    "id": "b",
    "text": "Penyidik (Kepolisian, Kejaksaan, atau KPK)"
   },
   {
    "id": "c",
    "text": "Saksi pelapor dari masyarakat"
   },
   {
    "id": "d",
    "text": "Rekanan penyedia barang/jasa"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-15",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Nilai kerugian keuangan negara dalam kasus pengeluaran fiktif (seperti perjalanan dinas fiktif atau honorarium fiktif) dihitung sebesar...",
  "options": [
   {
    "id": "a",
    "text": "Anggaran DIPA yang tersedia untuk kegiatan tersebut"
   },
   {
    "id": "b",
    "text": "Seluruh dana yang dicairkan dan dibayarkan untuk kegiatan/penerima fiktif tersebut"
   },
   {
    "id": "c",
    "text": "20% dari total anggaran perjalanan dinas"
   },
   {
    "id": "d",
    "text": "Selisih antara tiket pesawat kelas bisnis dan ekonomi"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k1-16",
  "category": "Kompetensi 1: Melakukan Penghitungan Kerugian Suatu Kasus/Perkara (AUD.FR02.018.01)",
  "question": "Syarat utama metode penghitungan kerugian keuangan negara yang dipilih oleh auditor forensik adalah...",
  "options": [
   {
    "id": "a",
    "text": "Harus menghasilkan angka terbesar agar memberikan efek jera"
   },
   {
    "id": "b",
    "text": "Metode tersebut harus lazim, logis, objektif, dan dapat diterima secara umum dalam profesi akuntansi dan auditing"
   },
   {
    "id": "c",
    "text": "Metode tersebut harus dirahasiakan dari majelis hakim"
   },
   {
    "id": "d",
    "text": "Metode tersebut ditentukan sepenuhnya oleh penyidik"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-01",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Kertas Kerja Audit (KKA) penghitungan kerugian keuangan berfungsi sebagai...",
  "options": [
   {
    "id": "a",
    "text": "Pengganti surat dakwaan jaksa penuntut umum"
   },
   {
    "id": "b",
    "text": "Jembatan penghubung antara bukti-bukti audit yang dikumpulkan dengan simpulan nilai kerugian dalam laporan hasil audit"
   },
   {
    "id": "c",
    "text": "Dokumen publikasi media massa"
   },
   {
    "id": "d",
    "text": "Catatan pribadi auditor yang boleh dimusnahkan setelah audit selesai"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-02",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Karakteristik self-contained dalam penyusunan KKA berarti...",
  "options": [
   {
    "id": "a",
    "text": "KKA disusun tanpa memerlukan bukti pendukung"
   },
   {
    "id": "b",
    "text": "KKA memuat informasi, sumber data, prosedur, dan simpulan secara utuh sehingga dapat dipahami tanpa penjelasan lisan penyusunnya"
   },
   {
    "id": "c",
    "text": "KKA hanya berisi angka akhir tanpa rincian perhitungan"
   },
   {
    "id": "d",
    "text": "KKA disimpan di komputer pribadi masing-masing anggota tim"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-03",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Pemberian indeks dan referensi silang (cross-referencing) pada KKA bertujuan untuk...",
  "options": [
   {
    "id": "a",
    "text": "Mempersulit pihak luar membaca dokumen audit"
   },
   {
    "id": "b",
    "text": "Memudahkan penelusuran keterkaitan antara ringkasan penghitungan utama dengan kertas kerja pendukung dan bukti fisiknya"
   },
   {
    "id": "c",
    "text": "Menggantikan tanda tangan pengendali teknis"
   },
   {
    "id": "d",
    "text": "Mengurangi jumlah halaman laporan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-04",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Informasi minimum yang wajib tercantum pada bagian kepala (header) setiap lembar KKA penghitungan kerugian adalah...",
  "options": [
   {
    "id": "a",
    "text": "Nama instansi/perkara, judul KKA, periode/tahun anggaran, nama/paraf penyusun dan pereviu, serta tanggal penyusunan"
   },
   {
    "id": "b",
    "text": "Riwayat pendidikan penyidik dan biodata tersangka"
   },
   {
    "id": "c",
    "text": "Tarif honorarium tim audit dan jadwal keberangkatan"
   },
   {
    "id": "d",
    "text": "Daftar pasal tuntutan pidana"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k2-05",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Simbol-simbol khusus yang digunakan auditor pada KKA untuk menunjukkan prosedur verifikasi yang telah dilakukan atas suatu angka atau dokumen (seperti mencocokkan ke rekening koran atau faktur asli) disebut...",
  "options": [
   {
    "id": "a",
    "text": "Footnotes"
   },
   {
    "id": "b",
    "text": "Tickmarks (tanda uji audit)"
   },
   {
    "id": "c",
    "text": "Disclaimer"
   },
   {
    "id": "d",
    "text": "Watermark"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-06",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Kertas kerja utama yang merangkum keseluruhan rekapitulasi nilai kerugian dari berbagai sub-kegiatan atau pos penyimpangan disebut...",
  "options": [
   {
    "id": "a",
    "text": "Kertas Kerja Pendukung (Supporting Schedule)"
   },
   {
    "id": "b",
    "text": "Kertas Kerja Utama (Top Schedule / Lead Schedule)"
   },
   {
    "id": "c",
    "text": "Berita Acara Pemeriksaan Fisik"
   },
   {
    "id": "d",
    "text": "Surat Tugas Audit"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-07",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Dalam menyusun KKA penghitungan kerugian, setiap dokumen fotokopi yang dijadikan bukti pendukung harus...",
  "options": [
   {
    "id": "a",
    "text": "Diterima begitu saja tanpa verifikasi"
   },
   {
    "id": "b",
    "text": "Dicocokkan dengan dokumen aslinya dan diberi keterangan/legalisasi sesuai aslinya oleh pejabat berwenang atau penyidik"
   },
   {
    "id": "c",
    "text": "Diubah formatnya menjadi tulisan tangan"
   },
   {
    "id": "d",
    "text": "Dilampirkan tanpa mencantumkan sumber perolehannya"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-08",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Tujuan dilakukannya reviu berjenjang atas KKA oleh Ketua Tim dan Pengendali Teknis adalah...",
  "options": [
   {
    "id": "a",
    "text": "Memastikan akurasi matematis, kecukupan bukti, dan kesesuaian simpulan dengan standar audit sebelum laporan diterbitkan"
   },
   {
    "id": "b",
    "text": "Mengubah fakta lapangan agar sesuai dengan keinginan terperiksa"
   },
   {
    "id": "c",
    "text": "Menghapus bukti-bukti yang memberatkan pihak tertentu"
   },
   {
    "id": "d",
    "text": "Memperpanjang masa penugasan audit"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k2-09",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Bagaimana cara mendokumentasikan catatan hasil reviu (review notes) dari Pengendali Teknis pada KKA?",
  "options": [
   {
    "id": "a",
    "text": "Cukup disampaikan secara lisan tanpa dicatat"
   },
   {
    "id": "b",
    "text": "Dicatat secara tertulis, ditindaklanjuti penyelesaiannya oleh tim audit, dan didokumentasikan sebagai bukti pengendalian mutu"
   },
   {
    "id": "c",
    "text": "Langsung dibuang setelah laporan dicetak"
   },
   {
    "id": "d",
    "text": "Ditulis pada dokumen bukti asli milik terperiksa"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-10",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Apabila terdapat bukti audit yang saling bertentangan (misalnya keterangan saksi berbeda dengan dokumen transaksi), bagaimana auditor mendokumentasikannya dalam KKA?",
  "options": [
   {
    "id": "a",
    "text": "Memilih salah satu dan menyembunyikan bukti lainnya"
   },
   {
    "id": "b",
    "text": "Mendokumentasikan kedua bukti tersebut, menganalisis tingkat keandalannya, dan menjelaskan alasan penetapan bukti yang dipakai sebagai dasar simpulan"
   },
   {
    "id": "c",
    "text": "Menghentikan penghitungan kerugian pada pos tersebut"
   },
   {
    "id": "d",
    "text": "Menyerahkan sepenuhnya kepada terperiksa untuk memilih"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-11",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Susunan pengelompokan berkas KKA yang berisi dokumen bersifat permanen atau dasar hukum penugasan (seperti surat permintaan audit, surat tugas, kontrak induk, dan aturan terkait) disebut...",
  "options": [
   {
    "id": "a",
    "text": "Current File (Berkas Berjalan)"
   },
   {
    "id": "b",
    "text": "Permanent File (Berkas Permanen)"
   },
   {
    "id": "c",
    "text": "Temporary File"
   },
   {
    "id": "d",
    "text": "Public File"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-12",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Untuk menjaga integritas data apabila Auditor Forensik dipanggil sebagai ahli di persidangan beberapa tahun kemudian, KKA wajib...",
  "options": [
   {
    "id": "a",
    "text": "Disimpan dan diarsipkan secara aman, sistematis, dan terlindungi dari akses tidak sah maupun kerusakan"
   },
   {
    "id": "b",
    "text": "Diserahkan seluruh aslinya kepada penasihat hukum terdakwa"
   },
   {
    "id": "c",
    "text": "Dihapus dari sistem setelah putusan pengadilan tingkat pertama"
   },
   {
    "id": "d",
    "text": "Dipublikasikan di situs web instansi"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k2-13",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Dalam KKA penghitungan kemahalan harga (mark-up), informasi sumber pembanding harga pasar wajar harus dicantumkan secara jelas, contohnya...",
  "options": [
   {
    "id": "a",
    "text": "Perkiraan lisan anggota tim audit"
   },
   {
    "id": "b",
    "text": "Katalog resmi pabrikan, survei harga distributor resmi pada periode transaksi, atau data transaksi pembanding yang identik"
   },
   {
    "id": "c",
    "text": "Harga penawaran dari rekanan yang kalah tender tanpa verifikasi"
   },
   {
    "id": "d",
    "text": "Angka indeks inflasi sepuluh tahun kemudian"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k2-14",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Mengapa KKA penghitungan kerugian negara harus bebas dari opini subjektif atau bahasa yang emosional/menghakimi?",
  "options": [
   {
    "id": "a",
    "text": "Karena KKA dapat menjadi objek pemeriksaan di pengadilan dan harus mencerminkan objektivitas serta independensi auditor"
   },
   {
    "id": "b",
    "text": "Karena akan dibaca oleh masyarakat umum"
   },
   {
    "id": "c",
    "text": "Karena standar akuntansi melarang penggunaan kalimat panjang"
   },
   {
    "id": "d",
    "text": "Karena penyidik tidak menyukai kalimat naratif"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k2-15",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Ketika menyusun KKA berbasis elektronik (spreadsheet), praktik pengendalian mutu yang wajib diterapkan adalah...",
  "options": [
   {
    "id": "a",
    "text": "Mengunci formula perhitungan, mendokumentasikan sumber input data, dan memverifikasi ulang rumus agar tidak terjadi kesalahan tautan sel"
   },
   {
    "id": "b",
    "text": "Memasukkan angka hasil akhir secara manual (hardcode) tanpa rumus"
   },
   {
    "id": "c",
    "text": "Menggunakan satu file tanpa cadangan (backup)"
   },
   {
    "id": "d",
    "text": "Mengizinkan semua pihak mengedit file secara bersamaan tanpa riwayat perubahan"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k2-16",
  "category": "Kompetensi 2: Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan (AUD.FR02.020.01)",
  "question": "Pada tahap akhir penyusunan KKA, seluruh prosedur audit yang tercantum dalam Program Kerja Audit (PKA) harus...",
  "options": [
   {
    "id": "a",
    "text": "Dibiarkan kosong jika tidak ditemukan kerugian"
   },
   {
    "id": "b",
    "text": "Direferensikan silang ke nomor indeks KKA yang membuktikan bahwa prosedur tersebut telah dilaksanakan"
   },
   {
    "id": "c",
    "text": "Dihapus dari berkas audit"
   },
   {
    "id": "d",
    "text": "Diganti dengan jadwal kegiatan harian"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-01",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Tujuan utama dilakukannya inventarisasi dan verifikasi atas aset yang telah disita adalah untuk memastikan hal-hal berikut, kecuali...",
  "options": [
   {
    "id": "a",
    "text": "Proses penyitaan telah sesuai dengan ketentuan hukum acara"
   },
   {
    "id": "b",
    "text": "Barang yang disita berkaitan dengan tindak pidana yang diperkarakan"
   },
   {
    "id": "c",
    "text": "Tidak terdapat aset yang seharusnya disita namun terlewat belum tersita"
   },
   {
    "id": "d",
    "text": "Aset sitaan dapat langsung dijual oleh auditor sebelum ada putusan pengadilan"
   }
  ],
  "answer": "d",
  "explanation": ""
 },
 {
  "id": "k3-02",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Kegiatan 'Melakukan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang bersama pihak terkait' termasuk dalam elemen kompetensi...",
  "options": [
   {
    "id": "a",
    "text": "Merencanakan inventarisasi dan verifikasi aset"
   },
   {
    "id": "b",
    "text": "Melaksanakan inventarisasi dan verifikasi aset"
   },
   {
    "id": "c",
    "text": "Melaporkan kegiatan inventarisasi dan verifikasi aset"
   },
   {
    "id": "d",
    "text": "Mengevaluasi pelaksanaan inventarisasi dan verifikasi aset"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-03",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Sebelum melakukan pengecekan fisik ke lokasi penyimpanan aset sitaan, auditor harus meneliti kelengkapan dokumen hukum penyitaan berupa...",
  "options": [
   {
    "id": "a",
    "text": "Surat Perintah Penyitaan, Penetapan Izin Penyitaan dari Ketua Pengadilan Negeri, dan Berita Acara Penyitaan"
   },
   {
    "id": "b",
    "text": "Akta pendirian perusahaan dan laporan pajak tahunan"
   },
   {
    "id": "c",
    "text": "Surat keterangan domisili dari kelurahan setempat"
   },
   {
    "id": "d",
    "text": "Daftar riwayat hidup pemilik aset"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k3-04",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Dalam melakukan verifikasi yuridis atas aset sitaan berupa tanah dan bangunan, instansi berwenang yang diajak berkoordinasi untuk mengecek keabsahan sertifikat dan status blokir adalah...",
  "options": [
   {
    "id": "a",
    "text": "Badan Pertanahan Nasional (BPN) / Kantor Pertanahan setempat"
   },
   {
    "id": "b",
    "text": "Direktorat Jenderal Bea dan Cukai"
   },
   {
    "id": "c",
    "text": "Kantor Pelayanan Perbendaharaan Negara (KPPN)"
   },
   {
    "id": "d",
    "text": "Otoritas Jasa Keuangan (OJK)"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k3-05",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Verifikasi fisik atas aset sitaan berupa kendaraan bermotor meliputi pemeriksaan kesesuaian dokumen (BPKB/STNK) dengan fisik kendaraan, terutama pada bagian...",
  "options": [
   {
    "id": "a",
    "text": "Warna cat jok dan aksesoris tambahan"
   },
   {
    "id": "b",
    "text": "Nomor rangka (chassis number), nomor mesin (engine number), merek/tipe, dan nomor polisi"
   },
   {
    "id": "c",
    "text": "Jarak tempuh pada odometer saja"
   },
   {
    "id": "d",
    "text": "Nama bengkel tempat servis terakhir"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-06",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Apabila aset yang disita berupa barang berharga seperti emas batangan atau perhiasan permata, langkah verifikasi yang wajib dilakukan auditor adalah...",
  "options": [
   {
    "id": "a",
    "text": "Menaksir kadar dan beratnya hanya dengan penglihatan mata"
   },
   {
    "id": "b",
    "text": "Melibatkan ahli/penilai resmi (seperti Pegadaian atau gemolog) untuk menguji keaslian, kadar, berat, serta mendokumentasikannya"
   },
   {
    "id": "c",
    "text": "Menyimpannya di laci meja kerja auditor tanpa segel"
   },
   {
    "id": "d",
    "text": "Menitipkannya kembali kepada keluarga tersangka"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-07",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Dokumentasi visual yang wajib diambil pada saat melaksanakan inventarisasi fisik aset sitaan di lapangan berfungsi untuk...",
  "options": [
   {
    "id": "a",
    "text": "Keperluan laporan keuangan tahunan instansi"
   },
   {
    "id": "b",
    "text": "Membuktikan keberadaan, kondisi fisik terkini, lokasi penyimpanan, serta identitas unik aset pada tanggal verifikasi"
   },
   {
    "id": "c",
    "text": "Bahan promosi pelelangan barang rampasan"
   },
   {
    "id": "d",
    "text": "Menggantikan Berita Acara Penyitaan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-08",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Jika dalam proses verifikasi ditemukan aset sitaan yang kondisinya rusak berat atau mengalami penurunan nilai secara cepat (mudah rusak/busuk), tindakan yang perlu direkomendasikan auditor dalam laporannya kepada penyidik adalah...",
  "options": [
   {
    "id": "a",
    "text": "Membiarkannya di gudang hingga perkara berkekuatan hukum tetap"
   },
   {
    "id": "b",
    "text": "Mengusulkan lelang benda sitaan sesuai ketentuan Pasal 45 KUHAP untuk mengamankan nilai ekonomisnya"
   },
   {
    "id": "c",
    "text": "Membuang aset tersebut dari daftar inventaris"
   },
   {
    "id": "d",
    "text": "Menyerahkannya kepada pihak ketiga untuk digunakan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-09",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Pihak yang wajib hadir dan menandatangani Berita Acara Inventarisasi dan Verifikasi Aset Sitaan di lapangan antara lain...",
  "options": [
   {
    "id": "a",
    "text": "Auditor pelaksana, penyidik/pejabat yang berwenang menguasai benda sitaan, dan saksi/pengelola tempat penyimpanan (seperti Rupbasan)"
   },
   {
    "id": "b",
    "text": "Hanya auditor pelaksana seorang diri"
   },
   {
    "id": "c",
    "text": "Penasihat hukum terdakwa dan wartawan"
   },
   {
    "id": "d",
    "text": "Pejabat pembuat komitmen (PPK) proyek"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k3-10",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Apa yang dimaksud dengan verifikasi status penguasaan atas aset yang telah disita?",
  "options": [
   {
    "id": "a",
    "text": "Mengecek siapa yang membayar pajak bumi dan bangunan tahun lalu"
   },
   {
    "id": "b",
    "text": "Memastikan di mana aset tersebut berada secara fisik saat ini, siapa yang ditunjuk menyimpannya (misalnya Rupbasan atau titip rawat), dan apakah masih utuh dalam penguasaan negara"
   },
   {
    "id": "c",
    "text": "Menentukan siapa ahli waris pemilik aset"
   },
   {
    "id": "d",
    "text": "Menghitung harga jual kembali aset tersebut"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-11",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Apabila saat inventarisasi ditemukan adanya hak tanggungan atau jaminan fidusia dari pihak ketiga (bank) yang melekat pada aset sitaan, auditor harus...",
  "options": [
   {
    "id": "a",
    "text": "Mencoret aset tersebut dari daftar sitaan"
   },
   {
    "id": "b",
    "text": "Mencatat status pembebanan hak tanggungan/fidusia beserta dokumen kredit terkait dalam kertas kerja verifikasi untuk dianalisis itikad baik pihak ketiga"
   },
   {
    "id": "c",
    "text": "Melunasi utang tersebut menggunakan anggaran audit"
   },
   {
    "id": "d",
    "text": "Mengabaikan klaim bank karena penyitaan lebih tinggi kedudukannya"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-12",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Untuk aset sitaan berupa rekening bank atau efek/saham, bentuk verifikasi yang dilakukan auditor adalah...",
  "options": [
   {
    "id": "a",
    "text": "Mencetak uang tunai dari rekening tersebut"
   },
   {
    "id": "b",
    "text": "Memverifikasi surat perintah pemblokiran, berita acara penyitaan rekening, serta mutasi dan saldo terakhir pada tanggal pemblokiran/verifikasi dari pihak bank/KSEI"
   },
   {
    "id": "c",
    "text": "Memindahkan saldo ke rekening pribadi penyidik"
   },
   {
    "id": "d",
    "text": "Menutup rekening secara permanen"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-13",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Tahap mengevaluasi pelaksanaan inventarisasi dan verifikasi aset sitaan dilakukan dengan cara...",
  "options": [
   {
    "id": "a",
    "text": "Membandingkan antara rencana/daftar objek yang diminta diverifikasi dengan realisasi hasil inventarisasi serta mengidentifikasi kendala yang belum terselesaikan"
   },
   {
    "id": "b",
    "text": "Menghitung ulang biaya perjalanan dinas tim"
   },
   {
    "id": "c",
    "text": "Menyusun surat dakwaan pidana"
   },
   {
    "id": "d",
    "text": "Melakukan penggeledahan ulang tanpa surat perintah"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k3-14",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Apabila ditemukan aset sitaan yang statusnya masih berupa Surat Keterangan Tanah (SKT) atau girik dan belum bersertifikat, langkah verifikasi yang tepat adalah...",
  "options": [
   {
    "id": "a",
    "text": "Menyatakan aset tersebut tidak sah dan mengembalikannya"
   },
   {
    "id": "b",
    "text": "Melakukan konfirmasi ke kantor desa/kelurahan dan kecamatan setempat mengenai riwayat tanah serta kepemilikannya"
   },
   {
    "id": "c",
    "text": "Langsung menerbitkan sertifikat hak milik baru"
   },
   {
    "id": "d",
    "text": "Mengabaikan aset tersebut dari laporan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k3-15",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Mengapa penilaian taksiran nilai aset (valuation) penting dicantumkan dalam hasil inventarisasi dan verifikasi aset sitaan?",
  "options": [
   {
    "id": "a",
    "text": "Untuk mengetahui potensi pemulihan kerugian keuangan negara (asset recovery) dibandingkan dengan total kerugian negara yang ditimbulkan"
   },
   {
    "id": "b",
    "text": "Untuk menentukan besaran denda tilang"
   },
   {
    "id": "c",
    "text": "Untuk menghitung pajak penghasilan auditor"
   },
   {
    "id": "d",
    "text": "Untuk syarat pengajuan kredit bank"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k3-16",
  "category": "Kompetensi 3: Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang (AUD.FR02.025.01)",
  "question": "Elemen akhir dari unit kompetensi inventarisasi dan verifikasi aset yang telah disita adalah...",
  "options": [
   {
    "id": "a",
    "text": "Merencanakan inventarisasi"
   },
   {
    "id": "b",
    "text": "Melaksanakan inventarisasi"
   },
   {
    "id": "c",
    "text": "Melaporkan kegiatan inventarisasi dan verifikasi aset sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "d",
    "text": "Mengevaluasi pelaksanaan inventarisasi"
   }
  ],
  "answer": "c",
  "explanation": ""
 },
 {
  "id": "k4-01",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Tujuan utama penyusunan Kertas Kerja Penelusuran Aset (Asset Tracing Working Papers) adalah...",
  "options": [
   {
    "id": "a",
    "text": "Menggantikan laporan keuangan perusahaan terperiksa"
   },
   {
    "id": "b",
    "text": "Mendokumentasikan secara sistematis sumber informasi, analisis aliran dana, keterkaitan pihak, dan bukti kepemilikan aset yang diduga berasal dari tindak pidana"
   },
   {
    "id": "c",
    "text": "Menentukan lamanya masa hukuman penjara tersangka"
   },
   {
    "id": "d",
    "text": "Mencatat jadwal sidang di pengadilan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-02",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Prinsip dasar dalam penelusuran aset yang menghubungkan antara tindak pidana asal (predicate crime) dengan aset yang diperoleh pelaku disebut...",
  "options": [
   {
    "id": "a",
    "text": "Follow the money (mengikuti jejak aliran uang)"
   },
   {
    "id": "b",
    "text": "Window dressing"
   },
   {
    "id": "c",
    "text": "Going concern"
   },
   {
    "id": "d",
    "text": "Materiality threshold"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k4-03",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Dalam kertas kerja penelusuran aset, pelaku sering menyembunyikan aset dengan mendaftarkannya atas nama kerabat, sopir, atau staf perusahaan. Pihak yang dipinjam namanya tersebut disebut...",
  "options": [
   {
    "id": "a",
    "text": "Whistleblower"
   },
   {
    "id": "b",
    "text": "Nominee (pihak yang dipinjam namanya)"
   },
   {
    "id": "c",
    "text": "Beneficial Owner (pemilik manfaat sebenarnya)"
   },
   {
    "id": "d",
    "text": "Underwriter"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-04",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Teknik visualisasi yang paling efektif digunakan auditor di dalam Kertas Kerja Penelusuran Aset untuk menggambarkan hubungan kepemilikan saham, transaksi keuangan, dan afiliasi keluarga/perusahaan adalah...",
  "options": [
   {
    "id": "a",
    "text": "Grafik batang (Bar Chart)"
   },
   {
    "id": "b",
    "text": "Bagan keterkaitan (Link Chart Analysis) dan bagan aliran dana (Flow Chart)"
   },
   {
    "id": "c",
    "text": "Diagram lingkaran (Pie Chart)"
   },
   {
    "id": "d",
    "text": "Kurva penawaran dan permintaan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-05",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Informasi yang dikumpulkan auditor melalui media sosial, berita daring, pengumuman lelang, dan direktori perusahaan publik dikategorikan sebagai sumber informasi...",
  "options": [
   {
    "id": "a",
    "text": "Closed Source Intelligence"
   },
   {
    "id": "b",
    "text": "Open Source Intelligence (OSINT)"
   },
   {
    "id": "c",
    "text": "Forensic Accounting Record"
   },
   {
    "id": "d",
    "text": "Classified State Secret"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-06",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Untuk membuktikan bahwa suatu aset properti milik nominee sebenarnya dibeli menggunakan uang hasil kejahatan pelaku utama, bukti kunci yang harus didokumentasikan dalam kertas kerja adalah...",
  "options": [
   {
    "id": "a",
    "text": "Foto rumah tampak depan saja"
   },
   {
    "id": "b",
    "text": "Bukti transfer/aliran dana dari rekening pelaku utama (atau perusahaan cangkang) kepada penjual properti atau rekening nominee pada periode pembelian"
   },
   {
    "id": "c",
    "text": "Kartu tanda penduduk nominee"
   },
   {
    "id": "d",
    "text": "Keterangan tetangga sekitar"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-07",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Sumber informasi resmi untuk menelusuri susunan pengurus, pemegang saham, dan perubahan akta perseroan terbatas dalam kertas kerja penelusuran aset adalah...",
  "options": [
   {
    "id": "a",
    "text": "Direktorat Jenderal Administrasi Hukum Umum (Ditjen AHU) Kementerian Hukum"
   },
   {
    "id": "b",
    "text": "Badan Pusat Statistik (BPS)"
   },
   {
    "id": "c",
    "text": "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)"
   },
   {
    "id": "d",
    "text": "Kementerian Lingkungan Hidup"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k4-08",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Apabila dalam penelusuran aset ditemukan indikasi pelaku mendirikan perusahaan cangkang (shell company) di luar negeri (offshore) untuk menampung hasil kejahatan, langkah yang didokumentasikan dalam kertas kerja adalah...",
  "options": [
   {
    "id": "a",
    "text": "Menghentikan penelusuran karena berada di luar wilayah Indonesia"
   },
   {
    "id": "b",
    "text": "Memetakan aliran dana lintas batas (cross-border) dan merekomendasikan permintaan informasi intelijen keuangan (PPATK) atau Mutual Legal Assistance (MLA)"
   },
   {
    "id": "c",
    "text": "Langsung melakukan penyitaan ke luar negeri tanpa koordinasi"
   },
   {
    "id": "d",
    "text": "Menghapus transaksi luar negeri dari hitungan kerugian"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-09",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Pada saat mereviu Kertas Kerja Penelusuran Aset, Pengendali Teknis harus memastikan bahwa setiap aset yang diidentifikasi telah memiliki pembuktian nexus, yaitu...",
  "options": [
   {
    "id": "a",
    "text": "Bukti bahwa aset tersebut dibeli sebelum pelaku lahir"
   },
   {
    "id": "b",
    "text": "Bukti keterkaitan antara aset tersebut dengan tindak pidana (baik sebagai hasil kejahatan, sarana kejahatan, maupun aset pengganti/setara)"
   },
   {
    "id": "c",
    "text": "Bukti bahwa aset tersebut bebas dari pajak"
   },
   {
    "id": "d",
    "text": "Bukti persetujuan dari keluarga pelaku"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-10",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Mengapa tanggal perolehan aset (acquisition date) sangat krusial untuk dicatat dan dianalisis dalam kertas kerja penelusuran aset?",
  "options": [
   {
    "id": "a",
    "text": "Untuk menentukan umur bangunan bagi keperluan penyusutan"
   },
   {
    "id": "b",
    "text": "Untuk membandingkan waktu perolehan aset dengan rentang waktu terjadinya tindak pidana (tempus delicti)"
   },
   {
    "id": "c",
    "text": "Untuk menghitung biaya balik nama sertifikat"
   },
   {
    "id": "d",
    "text": "Untuk mengetahui hari libur nasional saat transaksi"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-11",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Informasi intelijen keuangan yang diterima dari Pusat Pelaporan dan Analisis Transaksi Keuangan (PPATK) berupa Laporan Hasil Analisis (LHA) dalam kertas kerja penelusuran aset diperlakukan sebagai...",
  "options": [
   {
    "id": "a",
    "text": "Alat bukti surat yang berdiri sendiri tanpa perlu pendalaman"
   },
   {
    "id": "b",
    "text": "Informasi intelijen awal yang wajib diverifikasi dan didukung dengan bukti transaksi perbankan yang sah (rekening koran, slip transfer) agar dapat digunakan di persidangan"
   },
   {
    "id": "c",
    "text": "Dokumen yang boleh dilampirkan secara terbuka untuk umum"
   },
   {
    "id": "d",
    "text": "Pengganti berita acara pemeriksaan saksi"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-12",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Dalam menganalisis mutasi rekening bank pada kertas kerja penelusuran aset, teknik penelusuran transaksi keluar dari satu rekening ke berbagai rekening lapisan berikutnya untuk menyamarkan asal-usul dana disebut penelusuran tahap...",
  "options": [
   {
    "id": "a",
    "text": "Placement (penempatan)"
   },
   {
    "id": "b",
    "text": "Layering (pelapisan)"
   },
   {
    "id": "c",
    "text": "Integration (integrasi)"
   },
   {
    "id": "d",
    "text": "Liquidation (likuidasi)"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-13",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Apabila ditemukan aset milik pelaku yang telah dialihkan kepada pihak lain sesaat setelah kasus mulai diselidiki dengan harga jual jauh di bawah harga pasar, analisis yang dicatat dalam kertas kerja adalah...",
  "options": [
   {
    "id": "a",
    "text": "Transaksi bisnis wajar yang sah"
   },
   {
    "id": "b",
    "text": "Indikasi pengalihan aset secara tidak wajar (fraudulent conveyance) untuk menghindari penyitaan, sehingga tetap dapat ditelusuri untuk disita"
   },
   {
    "id": "c",
    "text": "Kerugian bisnis biasa milik pelaku"
   },
   {
    "id": "d",
    "text": "Pengurangan nilai kerugian negara"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-14",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Kriteria kelayakan suatu data aset dalam kertas kerja penelusuran aset agar siap direkomendasikan untuk tindakan penyitaan adalah...",
  "options": [
   {
    "id": "a",
    "text": "Jelas identitas asetnya (nomor sertifikat/nopol/rekening), jelas lokasi/keberadaannya, jelas penguasaannya, dan ada bukti aliran dananya"
   },
   {
    "id": "b",
    "text": "Hanya berupa rumor atau informasi anonim tanpa dokumen pendukung"
   },
   {
    "id": "c",
    "text": "Aset tersebut sudah musnah terbakar"
   },
   {
    "id": "d",
    "text": "Aset tersebut milik instansi pemerintah"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k4-15",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Bagaimana cara mengelola kerahasiaan Kertas Kerja Penelusuran Aset selama proses penugasan berlangsung?",
  "options": [
   {
    "id": "a",
    "text": "Menyimpannya dalam folder bersama yang dapat diakses seluruh pegawai kantor"
   },
   {
    "id": "b",
    "text": "Menerapkan pembatasan akses (need-to-know basis), enkripsi dokumen digital, dan penyimpanan fisik terkunci"
   },
   {
    "id": "c",
    "text": "Mengirimkannya melalui pesan instan tanpa perlindungan kata sandi"
   },
   {
    "id": "d",
    "text": "Mencetaknya dalam jumlah banyak untuk dibagikan"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k4-16",
  "category": "Kompetensi 4: Menyusun dan Mereviu Kertas Kerja Penelusuran Aset (AUD.FR02.026.01)",
  "question": "Fokus reviu kertas kerja penelusuran aset terkait profil kemampuan finansial pelaku (profiling) adalah membandingkan...",
  "options": [
   {
    "id": "a",
    "text": "Jumlah anggota keluarga pelaku dengan luas rumahnya"
   },
   {
    "id": "b",
    "text": "Total nilai akumulasi aset dan gaya hidup pelaku dengan total penghasilan sah yang dilaporkan (seperti LHKPN dan SPT Pajak)"
   },
   {
    "id": "c",
    "text": "Pendidikan formal pelaku dengan jabatan strukturalnya"
   },
   {
    "id": "d",
    "text": "Jumlah perjalanan dinas dengan anggaran instansi"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-01",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Laporan Penelusuran Aset disusun oleh auditor forensik dengan tujuan utama untuk...",
  "options": [
   {
    "id": "a",
    "text": "Memberikan opini wajar tanpa pengecualian atas laporan keuangan terperiksa"
   },
   {
    "id": "b",
    "text": "Menyajikan hasil identifikasi, pemetaan aliran dana, dan pembuktian keterkaitan aset pelaku guna mendukung tindakan pemblokiran, penyitaan, dan perampasan aset oleh pihak berwenang"
   },
   {
    "id": "c",
    "text": "Mengumumkan daftar kekayaan tersangka kepada masyarakat"
   },
   {
    "id": "d",
    "text": "Menggantikan putusan pengadilan mengenai perampasan barang bukti"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-02",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Karakteristik sifat penyajian dan distribusi Laporan Penelusuran Aset adalah...",
  "options": [
   {
    "id": "a",
    "text": "Terbuka untuk umum (public domain)"
   },
   {
    "id": "b",
    "text": "Sangat rahasia (strictly confidential) dan terbatas hanya kepada pihak yang berwenang meminta penugasan"
   },
   {
    "id": "c",
    "text": "Dapat dikutip oleh media massa sebelum penyitaan dilakukan"
   },
   {
    "id": "d",
    "text": "Wajib dikirimkan tembusannya kepada tersangka"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-03",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Mengapa kebocoran isi Laporan Penelusuran Aset sebelum tindakan hukum diambil sangat berbahaya bagi keberhasilan pemulihan aset?",
  "options": [
   {
    "id": "a",
    "text": "Dapat menurunkan nilai jual aset di pasar"
   },
   {
    "id": "b",
    "text": "Memberi kesempatan bagi pelaku untuk segera memindahkan, menjual, atau menyamarkan aset (asset flight) sebelum diblokir atau disita"
   },
   {
    "id": "c",
    "text": "Menyebabkan laporan harus dicetak ulang"
   },
   {
    "id": "d",
    "text": "Mengakibatkan sanksi administratif bagi auditor"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-04",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Komponen informasi spesifik yang wajib dicantumkan dalam daftar rincian aset pada Laporan Penelusuran Aset meliputi...",
  "options": [
   {
    "id": "a",
    "text": "Jenis aset, spesifikasi/identitas legal (nomor sertifikat/BPKB/rekening), pemilik terdaftar dan beneficial owner, lokasi aset, estimasi nilai, serta bukti keterkaitan dengan perkara"
   },
   {
    "id": "b",
    "text": "Warna kesukaan pemilik aset dan sejarah pembangunan gedung"
   },
   {
    "id": "c",
    "text": "Nama notaris yang menyusun akta pendirian instansi penyidik"
   },
   {
    "id": "d",
    "text": "Daftar peraturan kepegawaian ASN"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k5-05",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Dalam menyusun uraian aliran dana (flow of funds) di dalam Laporan Penelusuran Aset, penyajian yang paling efektif agar mudah dipahami oleh penyidik dan jaksa adalah...",
  "options": [
   {
    "id": "a",
    "text": "Menulis ribuan nomor transaksi dalam bentuk paragraf panjang tanpa tabel"
   },
   {
    "id": "b",
    "text": "Mengombinasikan narasi kronologis yang ringkas dengan tabel ringkasan transaksi dan bagan visual aliran dana (flow chart)"
   },
   {
    "id": "c",
    "text": "Hanya melampirkan tumpukan fotokopi rekening koran tanpa penjelasan"
   },
   {
    "id": "d",
    "text": "Menggunakan istilah teknis akuntansi yang rumit tanpa definisi"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-06",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Bagaimana cara auditor menyajikan perbedaan status antara aset yang telah terverifikasi bukti aliran dananya secara lengkap dengan aset yang baru berupa indikasi awal dalam Laporan Penelusuran Aset?",
  "options": [
   {
    "id": "a",
    "text": "Menggabungkan semuanya tanpa pembedaan agar terlihat banyak"
   },
   {
    "id": "b",
    "text": "Memisahkan klasifikasi aset ke dalam kategori yang jelas (misalnya: aset siap disita karena bukti lengkap vs. aset yang masih memerlukan pendalaman/konfirmasi lanjutan)"
   },
   {
    "id": "c",
    "text": "Menghilangkan aset yang masih berupa indikasi awal dari laporan"
   },
   {
    "id": "d",
    "text": "Menyerahkan kepada pembaca untuk menyimpulkan sendiri"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-07",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Bagian rekomendasi dalam Laporan Penelusuran Aset umumnya berisi saran tindakan konkret kepada pihak yang berwenang, seperti...",
  "options": [
   {
    "id": "a",
    "text": "Rekomendasi pemblokiran rekening/aset, pengajuan izin penyitaan ke pengadilan, atau permintaan data lanjutan kepada instansi terkait (BPN, bank, PPATK)"
   },
   {
    "id": "b",
    "text": "Rekomendasi mutasi jabatan pegawai di instansi terperiksa"
   },
   {
    "id": "c",
    "text": "Rekomendasi besaran tuntutan hukuman penjara bagi terdakwa"
   },
   {
    "id": "d",
    "text": "Rekomendasi perubahan standar akuntansi pemerintahan"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k5-08",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Untuk menjaga akuntabilitas dan kualitas pelaporan, sebelum Laporan Penelusuran Aset ditandatangani dan diserahkan kepada pihak peminta, laporan tersebut wajib melalui proses...",
  "options": [
   {
    "id": "a",
    "text": "Uji publik melalui seminar terbuka"
   },
   {
    "id": "b",
    "text": "Reviu berjenjang dan pembahasan internal (ekspose) untuk memastikan kelengkapan bukti dan ketepatan simpulan"
   },
   {
    "id": "c",
    "text": "Persetujuan tertulis dari pihak terperiksa"
   },
   {
    "id": "d",
    "text": "Pengesahan oleh kantor akuntan publik independen"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-09",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Dalam Laporan Penelusuran Aset, apabila ditemukan aset yang masih dalam status kredit/agunan pada lembaga perbankan yang beritikad baik, informasi yang harus disajikan adalah...",
  "options": [
   {
    "id": "a",
    "text": "Menyatakan aset tersebut bebas dari beban apa pun"
   },
   {
    "id": "b",
    "text": "Mengungkapkan status pembebanan hak tanggungan/fidusia, sisa kewajiban kredit, dan estimasi nilai bersih (net equity) aset tersebut"
   },
   {
    "id": "c",
    "text": "Mengabaikan hak bank karena tidak relevan"
   },
   {
    "id": "d",
    "text": "Merekomendasikan penghapusan utang pelaku di bank tersebut"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-10",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Ruang lingkup (scope) dan batasan penugasan (limitations) perlu dicantumkan dalam Laporan Penelusuran Aset dengan tujuan...",
  "options": [
   {
    "id": "a",
    "text": "Menghindari tanggung jawab profesional auditor"
   },
   {
    "id": "b",
    "text": "Menjelaskan batasan periode penelusuran, keterbatasan akses data (misalnya kerahasiaan bank atau yurisdiksi luar negeri), serta metodologi yang digunakan agar pengguna laporan memahami konteks hasil penelusuran"
   },
   {
    "id": "c",
    "text": "Memperpanjang halaman pendahuluan laporan"
   },
   {
    "id": "d",
    "text": "Mengkritik kinerja penyidik yang meminta audit"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-11",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Bahasa yang digunakan dalam penyusunan Laporan Penelusuran Aset harus memenuhi kaidah...",
  "options": [
   {
    "id": "a",
    "text": "Lugas, objektif, faktual, berbasis bukti, serta menghindari asumsi atau opini menghakimi (judgmental)"
   },
   {
    "id": "b",
    "text": "Puitis dan persuasif agar menarik perhatian pembaca"
   },
   {
    "id": "c",
    "text": "Penuh singkatan tidak baku yang hanya dipahami tim internal"
   },
   {
    "id": "d",
    "text": "Spekulatif berdasarkan dugaan semata"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k5-12",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Lampiran yang wajib disertakan untuk mendukung akuntabilitas Laporan Penelusuran Aset adalah...",
  "options": [
   {
    "id": "a",
    "text": "Seluruh catatan harian pribadi tim audit"
   },
   {
    "id": "b",
    "text": "Daftar ringkasan dokumen bukti pendukung (seperti salinan sertifikat, hasil penelusuran AHU/Samsat, matriks aliran dana, dan dokumentasi foto lokasi aset)"
   },
   {
    "id": "c",
    "text": "Peraturan perundang-undangan secara utuh dari halaman pertama hingga terakhir"
   },
   {
    "id": "d",
    "text": "Daftar hadir rapat koordinasi internal"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-13",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Apabila penelusuran aset dilakukan untuk keperluan pemulihan kerugian pada perkara tindak pidana pencucian uang (TPPU), laporan harus menonjolkan pembuktian unsur...",
  "options": [
   {
    "id": "a",
    "text": "Kelalaian administrasi bendahara"
   },
   {
    "id": "b",
    "text": "Upaya menyembunyikan atau menyamarkan asal-usul harta kekayaan yang diketahui atau patut diduga berasal dari tindak pidana (penempatan, pelapisan, dan integrasi)"
   },
   {
    "id": "c",
    "text": "Kekurangan volume pekerjaan konstruksi"
   },
   {
    "id": "d",
    "text": "Keterlambatan penyampaian laporan pajak"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-14",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Siapa yang berwenang menerima penyerahan asli Laporan Penelusuran Aset secara resmi melalui tanda terima dokumen rahasia?",
  "options": [
   {
    "id": "a",
    "text": "Pejabat pimpinan instansi peminta penugasan (seperti pimpinan penyidik/penuntut umum) atau pejabat yang ditunjuk secara resmi"
   },
   {
    "id": "b",
    "text": "Petugas keamanan gedung kantor"
   },
   {
    "id": "c",
    "text": "Penasihat hukum pihak terperiksa"
   },
   {
    "id": "d",
    "text": "Wartawan peliput hukum"
   }
  ],
  "answer": "a",
  "explanation": ""
 },
 {
  "id": "k5-15",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Jika setelah Laporan Penelusuran Aset diserahkan ditemukan data atau aset baru yang signifikan berdasarkan perkembangan penyidikan, mekanisme pelaporan yang tepat adalah...",
  "options": [
   {
    "id": "a",
    "text": "Mengubah isi laporan lama secara diam-diam tanpa pemberitahuan"
   },
   {
    "id": "b",
    "text": "Menerbitkan Laporan Penelusuran Aset Lanjutan / Tambahan (Suplemen) berdasarkan permintaan atau koordinasi resmi dengan pihak berwenang"
   },
   {
    "id": "c",
    "text": "Mengabaikan aset baru tersebut karena laporan sudah selesai"
   },
   {
    "id": "d",
    "text": "Menyampaikannya secara lisan tanpa dokumen tertulis"
   }
  ],
  "answer": "b",
  "explanation": ""
 },
 {
  "id": "k5-16",
  "category": "Kompetensi 5: Menyusun Laporan Penelusuran Aset (AUD.FR02.027.01)",
  "question": "Ukuran keberhasilan utama dari kualitas penyusunan Laporan Penelusuran Aset secara praktis adalah...",
  "options": [
   {
    "id": "a",
    "text": "Tebalnya jumlah halaman laporan yang dihasilkan"
   },
   {
    "id": "b",
    "text": "Tingkat akurasi dan kelengkapan bukti dalam laporan sehingga aset yang diidentifikasi dapat langsung diblokir, disita secara sah, dan dirampas untuk memulihkan kerugian negara"
   },
   {
    "id": "c",
    "text": "Banyaknya istilah asing yang digunakan dalam laporan"
   },
   {
    "id": "d",
    "text": "Cepatnya waktu penyusunan meskipun tanpa verifikasi lapangan"
   }
  ],
  "answer": "b",
  "explanation": ""
 }
];
