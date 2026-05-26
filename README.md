# 🍳 RecipeApp - Aplikasi React Native Pertama Saya

Aplikasi **RecipeApp** adalah aplikasi pencarian dan eksplorasi resep masakan universal yang dibangun menggunakan **React Native** dan **Expo (dengan Expo Router)**. Aplikasi ini dirancang untuk menyajikan antarmuka pengguna (UI) yang modern, intuitif, dan responsif dengan integrasi API data resep masakan dari [DummyJSON Recipes](https://dummyjson.com/recipes).

Projek ini dibuat sebagai langkah awal saya dalam mendalami pengembangan aplikasi mobile multiplatform (Android & iOS).

---

## 🚀 Fitur Utama

- **🏠 Home Screen (Rekomendasi Resep Harian)**
  - **Hero Recipe Banner:** Menampilkan resep utama secara acak setiap kali aplikasi dibuka dengan visual gradasi yang menarik.
  - **Random Recipes Carousel:** Menampilkan 10 resep pilihan acak secara horizontal untuk inspirasi memasak instan.
- **🔍 Browse Recipes & Filter Kategori (Tags)**
  - Menampilkan daftar lengkap resep masakan dalam tata letak grid 2 kolom yang rapi.
  - Filter resep berdasarkan kategori/tags secara horizontal (misal: *All, Dessert, Pasta, Pizza, dll.*) untuk memudahkan navigasi.
- **📄 Detail Resep Lengkap**
  - Halaman dinamis berdasarkan ID resep untuk menyajikan informasi mendalam.
  - Menampilkan metrik masakan: **Waktu Memasak (Cook Time)**, **Waktu Persiapan (Prep Time)**, **Porsi (Servings)**, **Tingkat Kesulitan (Difficulty)**, dan **Asal Negara Masakan (Cuisine)**.
  - Menampilkan daftar bahan-bahan masakan (*Ingredients*) dan langkah-langkah pembuatan (*Instructions*) berurutan secara terstruktur.
- **🌿 Desain Modern & Premium**
  - Menggunakan palet warna hijau yang segar (*Fresh Green Theme*), gradasi warna yang halus (`expo-linear-gradient`), serta bayangan (*shadow*) teks dan kartu untuk kesan visual yang premium.

---

## 🗺️ Alur & Arsitektur Aplikasi (Application Flow)

Aplikasi ini menggunakan **Expo Router v6** yang mengimplementasikan sistem navigasi berbasis file (*file-based routing*). Berikut adalah alur kerja navigasi dan data di dalam aplikasi:

```mermaid
graph TD
    A[app/_layout.tsx - Root Layout] --> B[app/tabs/_layout.tsx - Tab Navigation]
    B --> C[app/tabs/index.tsx - Home Tab]
    B --> D[app/tabs/recipe.tsx - Recipe Tab]
    C -->|Tekan Resep| E[app/recipe/id.tsx - Detail Screen]
    D -->|Tekan Resep| E
    D -->|Pilih Kategori/Tag| F[Fetch Resep berdasarkan Tag]
```

### Penjelasan Folder & File Penting:
1. **`app/_layout.tsx`**: Pintu masuk utama aplikasi. Membungkus seluruh halaman dengan `SafeAreaProvider` untuk mencegah konten terpotong oleh notch/poni layar handphone.
2. **`app/(tabs)/_layout.tsx`**: Mengatur tab navigasi bawah (Bottom Tabs) yang terdiri dari menu **Home** dan **Recipe** dengan ikon dari `@expo/vector-icons` (Ionicons).
3. **`app/(tabs)/index.tsx` (Home Screen)**:
   - Melakukan request ke DummyJSON API untuk mengambil resep utama acak (ID 1-30) menggunakan `axios`.
   - Mengambil 10 resep acak lainnya dengan menggunakan query parameter `limit=10` dan `skip=random` untuk memicu efek variasi resep yang dinamis.
4. **`app/(tabs)/recipe.tsx` (Recipe Screen)**:
   - Mengambil daftar semua tags masakan dari API dan merendernya dalam bentuk filter horizontal.
   - Mengambil 50 resep masakan saat halaman pertama kali dimuat. Ketika salah satu tag dipilih, halaman ini memicu request API khusus berdasarkan tag terpilih (`https://dummyjson.com/recipes/tag/{name}`).
5. **`app/recipe/[id].tsx` (Detail Screen)**:
   - Menggunakan dynamic routing `[id].tsx`. Membaca ID resep dari parameter URL menggunakan `useLocalSearchParams()`.
   - Mengambil data resep spesifik secara asinkron dari API dan merender semua rincian bahan serta instruksi memasaknya.
6. **`components/` (Reusable Components)**:
   - `Header.tsx`: Header kustom yang mendukung tombol kembali (*Back Button*) adaptif dan deteksi insets layar menggunakan `useSafeAreaInsets`.
   - `RecipeItem.tsx`: Komponen kartu resep yang dapat diklik untuk mengarahkan pengguna ke halaman detail.
   - `TagItem.tsx`: Komponen tombol badge filter kategori yang berubah warna saat berstatus aktif (*active state*).
7. **`constants/color.ts`**: Menyimpan token warna tema utama (Hijau) agar desain tetap konsisten di seluruh layar.

---

## 🛠️ Stack Teknologi

- **Core Framework:** React Native & Expo (TypeScript)
- **Navigation:** Expo Router (File-based Navigation)
- **HTTP Client:** Axios (untuk interaksi dengan DummyJSON API)
- **Styling:** Vanilla StyleSheet (React Native) & Expo Linear Gradient
- **Icons:** Expo Vector Icons (Ionicons)
- **Data Source:** [DummyJSON API](https://dummyjson.com)

---

## 🏁 Memulai Projek (Getting Started)

Ikuti langkah-langkah di bawah ini untuk menjalankan projek ini di perangkat lokal Anda:

### Prasyarat
- Pastikan Anda sudah menginstal **Node.js** (versi 18 atau lebih baru).
- Instal aplikasi **Expo Go** di Play Store (Android) atau App Store (iOS) jika ingin mengujinya langsung di handphone fisik.

### Langkah-langkah:
1. **Clone repositori ini:**
   ```bash
   git clone https://github.com/USERNAME/NAMA-REPOSITORI.git
   cd NAMA-REPOSITORI
   ```
   *(Ganti USERNAME dan NAMA-REPOSITORI sesuai dengan akun GitHub Anda)*

2. **Instal seluruh dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan server Expo:**
   ```bash
   npx expo start
   ```

4. **Menjalankan Aplikasi:**
   - **Di Smartphone Fisik:** Scan QR Code yang muncul di terminal menggunakan aplikasi **Expo Go** (untuk Android) atau menggunakan aplikasi Kamera bawaan (untuk iOS).
   - **Di Emulator Android:** Tekan tombol `a` di terminal.
   - **Di Simulator iOS:** Tekan tombol `i` di terminal.
   - **Di Web Browser:** Tekan tombol `w` di terminal.

---

## 💡 Rencana Pengembangan Selanjutnya (Future Roadmap)

Untuk membuat portofolio ini semakin menarik bagi perekrut kerja, berikut beberapa fitur yang berencana saya tambahkan selanjutnya:
- [ ] **Kolom Pencarian (Search Bar):** Fitur pencarian resep secara real-time berdasarkan input teks dari pengguna.
- [ ] **Sistem Favorit (Bookmark):** Fitur menyimpan resep masakan favorit menggunakan penyimpanan lokal (`@react-native-async-storage/async-storage`).
- [ ] **Mode Gelap (Dark Mode):** Dukungan tema gelap dinamis menggunakan `useColorScheme` dari React Native.
- [ ] **Bagikan Resep (Share Feature):** Mengizinkan pengguna membagikan tautan/resep ke aplikasi media sosial lain.
