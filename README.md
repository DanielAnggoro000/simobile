Panduan Instalasi
Sebelum mulai, pastikan pada perangkat anda sudah terinstal:
- Node.js (Versi LTS direkomendasikan)
- NPM (biasanya sudah terbundel bersama Node.js) atau Yarn
- Ionic CLI
Jalankan command-command di bawah di terminal pada direktori project.
1. Clone repository ini ke komputer Anda:
git clone https://github.com/DanielAnggoro000/simobile
2. Masuk ke direktori project:
cd path/simobile
3. Install dependensi
npm install (atau yarn install jika menggunakan Yarn)
4. Adding Camera Functionality
npm install @capacitor/core @capacitor/camera  --force
npm run build
npx cap sync
5. Install Dexie JS
npm install dexie --force
6. Setting Up PWA
ng add @angular/pwa@22.2.6 
OR
ng add @angular/pwa → this will download the latest version of angular PWA
- If Error Found (Skip if success)
If “ng” is not recognized, run : 
 npm install -g @angular/cli
If still error, run : 
ionic repair
then →ng add @angular/pwa@22.2.6
If service worker failed :
npm install @angular/service-worker --force
then → ng add @angular/pwa@22.2.6
Last step if still error :
npm install -- force 
ng add @angular/pwa@22.2.6
if error service worker go back to no.2
If problem still occur, try install using ng add @angular/pwa
If encounter “Main file (undefined) not found“, run : 
sudo ng add @angular/pwa --project app
notes “app” is the project name
you may check the angular.json under your project folder.  I.e: 
"projects": {
    "app": {
      "projectType": "application",
If still error, try run sudo ng add @angular/pwa@next --project app
@next is a distribution tag used to fetch the upcoming, pre-release version of a package before it officially becomes the mainstream "stable" version.
7. Leaflet Installation
npm install leaflet
npm install --save-dev @types/leaflet
@import "leaflet/dist/leaflet.css";





Cara Menjalankan Aplikasi
1. Mode Pengembangan (Browser/Web)
Untuk menjalankan aplikasi secara lokal di browser dengan live-reload:
ionic serve
2. Menjalankan di Perangkat Seluler (Android/iOS)
A. Membuka project pada lingkungan pengembangan native
Pastikan Anda telah menyiapkan lingkungan pengembangan native (seperti Android Studio untuk Android atau Xcode untuk iOS).
Android: ionic capacitor run android (akan membuka project di android studio)
iOS: ionic capacitor run ios (akan membuka project di Xcode)
B. Menjalankan langsung di perangkat/emulator
Android: ionic capacitor run android -l --external
iOS: ionic capacitor run ios -l --external

Fitur-fitur:
- Dashboard toko yang menampilkan jumlah isi daftar produk, total nominal transaksi hari ini, dan produk yang terlaris
- Menampilkan daftar produk toko Bu Marni dengan gambar produk dan kategorinya
- Tiap produk ada detail harga beli, harga jual, dan stok
- Menambahkan produk ke daftar produk
- Saat menambahkan produk dapat memilih 2 pilihan untuk gambar bisa dari kasi link gambar atau langsung akses kamera
- Menyediakan mode offline untuk melihat produk yang ada
- Ada halaman fallback jika applikasi dibuka namun tidak memiliki koneksi internet
- Sistem keranjang yang dapat diinsert-kan produk dari daftar produk, lalu keranjang tersebut bisa dikonfirmasi untuk masuk
  ke riwayat transaksi
- Riwayat transaksi yang telah dilakukan
- Dark Mode yang ditoggle
- Menampilkan cabang-cabang toko pada halaman locations
- Dapat diinstall melalui PWA pada pwa160424020.ubaya.fun

Untuk menjalankan backend API:
1. Buka folder API yang ada di repository ini
2. Import file sql yang ada di dalam folder tersebut
3. File-file selain sql diletakkan di sebuah folder yang bisa diakses melalui port localhost (contohnya htdocs jika menggunakan xampp)
4. Pada file setup.php, ubah kredensial database sesuai milik anda
5. Sesuaikan url-url pada method di product.ts dan transaksi.ts dengan url webservice anda

Untuk mengakses PWA ada di URL:
pwa160424201.ubaya.fun
