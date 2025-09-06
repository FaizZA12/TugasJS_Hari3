// DAY 3 - LATIHAN JAVASCRIPT

// IF ELSE

// 1. Cek Waktu Shalat
function cekWaktuShalat(jam) {
    // parameter `jam` = angka dari 0–23 (format jam sehari penuh)
    if (jam >= 4 && jam <= 5) { 
    // Jika nilai variabel `jam` berada di antara 4 sampai 5 (termasuk 4 dan 5)
    // maka dianggap sebagai waktu Subuh
    console.log("Waktu Subuh"); 
} else if (jam >= 12 && jam <= 13) { 
    // Jika tidak memenuhi kondisi sebelumnya,
    // cek apakah jam di antara 12 dan 13 = waktu Dzuhur
    console.log("Waktu Dzuhur"); 
} else if (jam >= 15 && jam <= 16) { 
    // Jika jam di antara 15 dan 16 = waktu Ashar
    console.log("Waktu Ashar"); 
} else if (jam >= 18 && jam <= 19) { 
    // Jika jam di antara 18 dan 19 = waktu Maghrib
    console.log("Waktu Maghrib"); 
} else if (jam >= 19 && jam <= 20) { 
    // Jika jam di antara 19 dan 20 = waktu Isya
    // (catatan: 19–19.59 juga kena Maghrib di kondisi atas,
    // jadi kalau inputnya 19 hasilnya Maghrib, bukan Isya)
    console.log("Waktu Isya"); 
} else { 
    // Kalau semua kondisi di atas tidak terpenuhi
    // maka bukan waktu sholat wajib
    console.log("Bukan waktu shalat"); 
}
}
cekWaktuShalat(12); // tes → output: "Waktu Dzuhur"


// 2. Validasi Usia Santri Baru
function validasiUsia(usia) {
    // cuma usia 12–18 yang dianggap layak mondok
    if (usia >= 12 && usia <= 18) {
        console.log("Layak mondok");
    } else {
        console.log("Tidak layak mondok");
    }
}
validasiUsia(15);


// 3. Nilai Akhlak Santri
function nilaiAkhlak(nilai) {
    // cek apakah nilai >= 85
    if (nilai >= 85) {
        console.log("Akhlak mulia");
    } else {
        console.log("Perlu pembinaan");
    }
}
nilaiAkhlak(90);


// 4. Perlengkapan Shalat
function perlengkapanShalat(pakaiSarung, pakaiKopiah, bawaSajadah) {
    // Semua harus true → siap shalat
    if (pakaiSarung && pakaiKopiah && bawaSajadah) {
        console.log("Siap shalat");
    } else {
        // kalau ada yang false, tampilkan apa yang kurang
        if (pakaiSarung) console.log("Belum pakai sarung");
        if (pakaiKopiah) console.log("Belum pakai kopiah");
        if (bawaSajadah) console.log("Belum bawa sajadah");
    }
}
perlengkapanShalat(true, false, true);


// 5. Cek Izin Keluar Pondok
function cekIzin(alasan) {
    let alasanLower = alasan.toLowerCase(); // biar input tidak peka huruf besar/kecil
    if (alasanLower === "sakit" || alasanLower === "keluarga" || alasanLower === "prestasi") {
        console.log("Izin diterima");
    } else {
        console.log("Izin ditolak");
    }
}
cekIzin("Sakit");



// SWITCH

// 6. Jadwal Kegiatan Harian
function jadwalKegiatan(hari) {
    // switch dipakai untuk pilihan tetap (1–7)
    switch (hari) {
        case 1: console.log("Senin: Belajar Kitab Kuning"); 
        break;
        case 2: console.log("Selasa: Olahraga Santri"); 
        break;
        case 3: console.log("Rabu: Muhadhoroh"); 
        break;
        case 4: console.log("Kamis: Gotong Royong"); 
        break;
        case 5: console.log("Jumat: Shalat Jumat"); 
        break;
        case 6: console.log("Sabtu: Kajian Malam"); 
        break;
        case 7: console.log("Minggu: Libur Keluarga"); 
        break;
        default: console.log("Hari tidak valid");
    }
}
jadwalKegiatan(3);


// 7. Menu Kantin Santri
function menuKantin(pilihan) {
    switch (pilihan) {
        case 1: console.log("Nasi Goreng"); 
        break;
        case 2: console.log("Mie Rebus"); 
        break;
        case 3: console.log("Bakso"); 
        break;
        case 4: console.log("Teh Manis"); 
        break;
        case 5: console.log("Aqua Botol"); 
        break;
        default: console.log("Menu tidak ada");
    }
}
menuKantin(2);


// 8. Kode Kamar Asrama
function kodeKamar(kode) {
    let digit = kode.toString()[0]; // ambil digit pertama dari angka
    switch (digit) {
        case "1": console.log("Asrama A"); 
        break;
        case "2": console.log("Asrama B"); 
        break;
        case "3": console.log("Asrama C"); 
        break;
        default: console.log("Asrama tidak ditemukan");
    }
}
kodeKamar(234);


// 9. Tingkat Pelanggaran
function pelanggaran(kode) {
    switch (kode) {
        case 1: console.log("Nasihat");
         break;
        case 2: console.log("Hafalan Taubat"); 
        break;
        case 3: console.log("Kerja Sosial"); 
        break;
        case 4: console.log("Skors"); 
        break;
        default: console.log("Kode tidak valid");
    }
}
pelanggaran(2);


// 10. Jabatan Pengurus Pondok
function tugasPengurus(jabatan) {
    toLowerCase() //biar input tidak peka huruf besar/kecil
    switch (jabatan.toLowerCase()) {
        case "ketua": console.log("Mengatur semua kegiatan"); 
        break;
        case "sekretaris": console.log("Mencatat administrasi"); 
        break;
        case "bendahara": console.log("Mengatur keuangan"); 
        break;
        default: console.log("Jabatan tidak dikenali");
    }
}
tugasPengurus("Ketua");



// FOR LOOP


// 11. Daftar Santri Hadir
let santri = ["Ahmad", "Budi", "Citra"];
for (let i = 0; i < santri.length; i++) {
    // for loop untuk menampilkan semua nama
    console.log(santri[i]);
}


// 12. Total Hafalan Mingguan
let hafalan = [2, 3, 4, 5, 3, 2, 4];
let total = 0;
for (let i = 0; i < hafalan.length; i++) {
    total += hafalan[i]; // jumlahkan semua nilai
}
console.log("Total hafalan minggu ini:", total);


// 13. Tabel Jadwal Shalat
let jadwal = [
    { jam: "04:30", shalat: "Subuh" },
    { jam: "12:15", shalat: "Dzuhur" },
    { jam: "15:30", shalat: "Ashar" },
    { jam: "18:00", shalat: "Maghrib" },
    { jam: "19:15", shalat: "Isya" }
];
for (let i = 0; i < jadwal.length; i++) {
    // string template pakai backtick (`) biar lebih rapih
    console.log(`${jadwal[i].jam} - ${jadwal[i].shalat}`);
}


// 14. Motivasi Santri
function motivasi(N) {
    // tampilkan pesan sebanyak N kali
    for (let i = 0; i < N; i++) {
        console.log("Semangat Santri!");
    }
}
motivasi(3);


// 15. Pola Bintang Segitiga
function segitiga(N) {
    for (let i = 1; i <= N; i++) {
        // ".repeat(i)" mengulang karakter sesuai angka i
        console.log("*".repeat(i));
    }
}
segitiga(5);


// OPERATOR

// 16. Hitung Zakat
function hitungZakat(harta, nisab = 85000000) {
    // zakat wajib kalau harta >= nisab
    if (harta >= nisab) {
        console.log("Zakat:", harta * 0.025);
    } else {
        console.log("Belum wajib zakat");
    }
}
hitungZakat(100000000);


// 17. Validasi Login Santri
function login(username, password) {
    const user = "santri";
    const pass = "12345";
    // harus sama persis username dan password-nya
    if (username === user && password === pass) {
        console.log("Login berhasil");
    } else {
        console.log("Login gagal");
    }
}
login("santri", "12345");


// 18. Capaian Hafalan dan Akhlak
function kelulusan(hafalan, akhlak) {
    // syarat lulus = hafalan minimal 10 dan akhlak minimal 80
    if (hafalan >= 10 && akhlak >= 80) {
        console.log("Lulus");
    } else {
        console.log("Belum Lulus");
    }
}
kelulusan(12, 85);


// 19. Diskon Buku Kitab
function diskonBuku(usia, belanja) {
    // diskon 10% kalau usia < 18 ATAU belanja > 1 juta
    if (usia < 18 || belanja > 1000000) {
        console.log("Diskon 10%");
    } else {
        console.log("Tidak ada diskon");
    }
}
diskonBuku(17, 500000);


// 20. Validasi Password Kompleks
function validasiPassword(pass) {
    let panjang = pass.length >= 8;       // cek panjang minimal 8
    let adaKapital = /[A-Z]/.test(pass);  // cek ada huruf besar
    let adaKecil = /[a-z]/.test(pass);    // cek ada huruf kecil
    let adaAngka = /[0-9]/.test(pass);    // cek ada angka

    if (panjang && adaKapital && adaKecil && adaAngka) {
        console.log("Password valid");
    } else {
        console.log("Password tidak valid");
    }
}
validasiPassword("Abcd1234");



// FUNCTION SEDERHANA


// 21. Jadwal Kajian Rutin
function kajian(ustadz, hari) {
    console.log(`Ngaji bersama ${ustadz} setiap hari ${hari}`);
}
kajian("Ustadz Yusuf", "Jumat");


// 22. Hitung Luas dan Keliling Lapangan Pesantren
function lapangan(p, l) {
    let luas = p * l;              // rumus luas persegi panjang
    let keliling = 2 * (p + l);    // rumus keliling
    return { luas, keliling };     // hasil dikembalikan dalam bentuk object
}
console.log(lapangan(20, 10));


// 23. Konversi Tahun Hijriyah ke Masehi
function hijriyahKeMasehi(tahun) {
    return tahun + 622; // selisih tahun hijriyah dengan masehi
}
console.log(hijriyahKeMasehi(1446));


// 24. Hitung Total Hafalan
function totalHafalan(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]; // jumlahkan semua elemen array
    }
    return sum;
}
console.log(totalHafalan([2, 3, 4, 5]));


// 25. Balikkan Nama Santri
function balikNama(nama) {
    // split() → ubah string jadi array
    // reverse() → balik urutan array
    // join("") → gabungin lagi jadi string
    return nama.split("").reverse().join("");
}
console.log(balikNama("Ahmad"));
