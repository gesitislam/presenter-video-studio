# Video Concept Rules — Presenter Video Studio

Dokumen ini adalah pedoman utama untuk merancang video informasi/edukasi di repository ini. Gunakan aturan ini sebagai acuan setiap kali membuat konsep, naskah, storyboard, arahan visual, atau implementasi video baru.

## 1. Konsep inti

Presenter Video Studio memproduksi video explainer: seorang presenter karakter 3D menjelaskan suatu topik, sementara visual pendukung berupa motion graphics bergaya Vox-style membantu penonton memahami informasi yang sedang dibahas.

Video harus terasa seperti explainer dokumenter modern yang informatif, menarik, mudah diikuti, dan memiliki storytelling visual. Motion graphics bukan dekorasi acak; setiap elemen harus mendukung narasi.

## 2. Presenter: gunakan aset karakter milik pengguna

Ada dua pilihan aset presenter yang sudah dibuat pengguna:

- Presenter pria dewasa.
- Presenter anak perempuan kecil.

Aturannya:
- Untuk setiap video, gunakan **tepat satu** presenter, sesuai pilihan pengguna.
- Jika pengguna meminta presenter pria dewasa, gunakan aset pria dewasa.
- Jika pengguna meminta presenter anak perempuan kecil, gunakan aset anak perempuan kecil.
- Jangan menampilkan kedua presenter sekaligus kecuali pengguna secara khusus memintanya.
- Gunakan model/aset yang sudah tersedia di repository. Jangan mengganti, mendesain ulang, atau membuat karakter pengganti dari screenshot/video referensi.
- Arah visual karakter adalah animasi 3D Pixar-style sesuai aset pengguna. Pertahankan identitas, bentuk, pakaian, proporsi, dan ciri khas aset aslinya.
- Presenter berperan sebagai pembawa narasi dan tokoh utama yang menjelaskan topik kepada penonton.

## 3. Peran screenshot/video referensi

Screenshot yang disimpan di `references/videos/` hanya berfungsi sebagai **inspirasi konsep penyajian video explainer**.

Gunakan referensi untuk memahami gagasan umum bahwa:
- Ada seorang presenter yang sedang menjelaskan suatu informasi.
- Presenter tampil bersama visual informasi yang relevan.
- Komposisi layar dapat memadukan presenter dan motion graphics.
- Penyajian informasi dibuat dinamis dan mudah dipahami.

Jangan menyalin karakter dari referensi. Jangan menganggap model karakter, gaya voxel/pixel, atau identitas visual karakter di screenshot sebagai aset yang harus digunakan. Karakter presenter tetap harus berasal dari aset 3D Pixar-style milik pengguna.

Referensi boleh memberi inspirasi tata letak, ritme visual, dan cara menyampaikan informasi, tetapi hasil akhir harus memiliki identitas visual proyek sendiri.

## 4. Motion graphics pendukung: Vox-style

Visual informasi menggunakan pendekatan Vox-style explainer/editorial motion graphics. Terapkan sesuai kebutuhan topik, misalnya:
- Peta, globe, rute, dan visualisasi lokasi.
- Diagram, grafik, statistik, dan infografis.
- Timeline dan urutan peristiwa.
- Tipografi dinamis, angka besar, label, callout, dan judul.
- Ilustrasi konseptual, potongan objek (cutaway), serta visualisasi proses.
- Foto, arsip, atau footage pendukung jika relevan dan tersedia.
- Transisi, masking, zoom, pan, parallax, dan animasi elemen yang membantu alur cerita.

Prinsip penting:
- Visual harus menggambarkan hal yang sedang diucapkan presenter pada saat itu.
- Pilih bentuk visual berdasarkan isi informasi, bukan memakai satu template yang sama untuk semua topik.
- Informasi penting harus mudah dibaca dan memiliki hierarki visual yang jelas.
- Hindari visual yang ramai, dekorasi berlebihan, atau animasi yang tidak menambah pemahaman.
- Data, peta, angka, kutipan, dan klaim faktual harus diteliti dan ditampilkan secara akurat.

## 5. Komposisi dan penempatan presenter

- Posisi presenter **tidak harus selalu di tengah**.
- Pindahkan presenter ke kiri, kanan, tengah, atau sudut layar sesuai kebutuhan estetika dan konteks scene.
- Sisakan ruang yang cukup untuk peta, grafik, teks, diagram, atau ilustrasi yang sedang dijelaskan.
- Gunakan variasi ukuran dan framing presenter bila sesuai: medium shot, close-up, atau full-body.
- Presenter dapat tetap terlihat saat grafis muncul, atau sementara diperkecil/digeser ketika informasi membutuhkan ruang lebih besar.
- Jaga keterbacaan dan keseimbangan komposisi; jangan menutupi informasi penting dengan karakter.
- Variasi posisi harus terasa disengaja dan mendukung storytelling, bukan berpindah secara acak.

## 6. Format dan karakter penyampaian

Default produksi:
- Rasio video: vertikal 9:16, kecuali pengguna meminta format lain.
- Jenis: video informasi, edukasi, atau explainer.
- Bahasa: ikuti bahasa yang diminta pengguna; untuk proyek berbahasa Indonesia, gunakan bahasa Indonesia yang alami.
- Gaya narasi default: edukasi santai — ramah, jelas, mengalir, dan menarik, bukan seperti membaca berita formal atau buku pelajaran.
- Durasi: tentukan berdasarkan kebutuhan topik dan permintaan pengguna. Jangan memaksakan durasi tertentu jika pengguna sudah memberikan target lain.

Naskah voice-over harus:
- Memiliki hook yang menarik di awal.
- Menyampaikan satu alur cerita yang logis.
- Menjelaskan istilah teknis dengan bahasa sederhana.
- Menggunakan transisi antargagasan yang natural.
- Menutup dengan kesimpulan atau pemikiran yang melekat.
- Memiliki estimasi durasi yang masuk akal untuk kecepatan TTS.
- Menghindari klaim berlebihan dan angka tanpa sumber yang dapat dipercaya.

## 7. Workflow produksi yang disarankan

Ikuti urutan kerja berikut, kecuali pengguna meminta urutan berbeda:

1. **Pilih topik dan sudut pandang** — tentukan pertanyaan utama, alasan topik menarik, dan hal yang ingin dipahami penonton.
2. **Riset dan verifikasi** — kumpulkan fakta, angka, konteks, serta sumber tepercaya. Bedakan fakta, interpretasi, dan dugaan.
3. **Susun naskah voice-over** — tulis narasi lengkap sesuai durasi dan gaya penyampaian. Jika pengguna meminta teks siap TTS, berikan teks bersih tanpa label scene, arahan visual, atau catatan yang tidak boleh dibacakan.
4. **Siapkan audio TTS** — pengguna dapat menghasilkan audio di Google AI Studio. Jika audio belum dapat dibagikan, lanjutkan pekerjaan berdasarkan naskah dan estimasi durasi; jangan menganggap audio sudah diperiksa.
5. **Buat storyboard berdasarkan narasi** — pecah audio/naskah menjadi scene dan beat visual. Setiap scene harus memiliki hubungan jelas dengan kalimat yang sedang disampaikan.
6. **Rancang motion graphics** — tentukan peta, diagram, teks, ilustrasi, footage, transisi, dan gerakan kamera/elemen.
7. **Tempatkan dan animasikan presenter** — pilih framing dan posisi yang bervariasi sesuai konteks, tanpa mengubah identitas aset.
8. **Produksi dan sinkronisasi** — cocokkan timing visual dengan voice-over, jeda, penekanan kata, dan perubahan gagasan.
9. **Quality check** — periksa akurasi informasi, ejaan, keterbacaan teks, konsistensi karakter, ritme, komposisi, sinkronisasi audio, dan format akhir.

## 8. Prinsip storyboard

Setiap scene/storyboard sebaiknya mencantumkan:
- Rentang waktu atau durasi scene.
- Potongan narasi/kalimat yang sedang dibawakan.
- Posisi, ukuran, dan aksi presenter.
- Visual utama yang muncul.
- Teks di layar (jika diperlukan).
- Gerakan/animasi dan transisi.
- Catatan audio atau efek suara (jika relevan).

Jangan membuat storyboard hanya berupa daftar gambar. Storyboard harus menjelaskan bagaimana visual bergerak dan bagaimana visual tersebut membantu penonton memahami narasi.

## 9. Aturan konsistensi yang tidak boleh dilanggar

1. **Satu video = satu presenter pilihan pengguna**, kecuali diminta lain.
2. **Karakter presenter selalu memakai aset milik pengguna**, bukan karakter dari referensi.
3. **Presenter bergaya 3D Pixar-style sesuai aset yang tersedia.**
4. **Visual penjelasan menggunakan motion graphics Vox-style** dan harus relevan dengan topik/narasi.
5. **Posisi presenter dinamis**, tidak wajib selalu di tengah.
6. **Screenshot/video referensi adalah inspirasi konsep**, bukan sumber untuk menyalin karakter atau identitas visual.
7. **Narasi dan visual harus sinkron**; jangan menampilkan grafis yang tidak berhubungan dengan pembahasan.
8. **Utamakan kejelasan, akurasi, storytelling, dan keterbacaan** daripada efek visual semata.

## 10. Contoh penerapan pada video pertama

Topik pertama yang dipilih: **“Internet Dunia Ternyata Bergantung pada Kabel di Dasar Laut.”**

- Presenter: pria dewasa, menggunakan aset 3D Pixar-style milik pengguna.
- Durasi voice-over yang berhasil dibuat pengguna: sekitar 2 menit 29 detik.
- Gaya narasi: edukasi santai.
- Visual pendukung: globe dan peta rute kabel bawah laut, animasi serat optik dan pulsa cahaya, kapal pemasang/perbaikan kabel, ilustrasi penyebab kerusakan, serta infografis yang relevan.
- Komposisi: presenter berpindah posisi sesuai kebutuhan scene agar visual tidak monoton dan informasi tetap terbaca.

Contoh ini merupakan proyek pertama, bukan batasan untuk topik video berikutnya.

---

**Instruksi untuk pekerjaan selanjutnya:** sebelum membuat konsep atau storyboard baru, baca dan patuhi dokumen ini. Jika ada permintaan baru yang bertentangan dengan aturan default di sini, ikuti instruksi terbaru pengguna untuk pekerjaan tersebut.
