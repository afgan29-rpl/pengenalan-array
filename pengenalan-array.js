// =====================================
// 1. PENGENALAN ARRAY
// =====================================

const daftarSiswa = ["Andi", "Budi", "Citra", "Dewi"];

console.log(daftarSiswa);

// =====================================
// 2. MEMBUAT ARRAY
// =====================================

// Array kosong
const daftarTugas = [];

// Array berisi nilai
const nilaiUjian = [85, 90, 78, 88];

// Array mata pelajaran
const mataPelajaran = [
    "Pemrograman Web",
    "Basis Data",
    "Pemrograman Berorientasi Objek"
];

// =====================================
// 3. MENGAKSES ELEMEN ARRAY
// =====================================

console.log(daftarSiswa[0]);
console.log(daftarSiswa[1]);

// Mengakses elemen terakhir
const indeksTerakhir = daftarSiswa.length - 1;
console.log(daftarSiswa[indeksTerakhir]);

// =====================================
// 4. MENGUBAH ELEMEN ARRAY
// =====================================

daftarSiswa[1] = "Bayu";
console.log(daftarSiswa);

nilaiUjian[1] = 85;
console.log(nilaiUjian);

// =====================================
// 5. PROPERTI LENGTH
// =====================================

console.log("Jumlah siswa:", daftarSiswa.length);

// =====================================
// 6. MENAMBAH DAN MENGHAPUS ELEMEN
// =====================================

// push() menambah elemen di akhir
daftarSiswa.push("Eko");
console.log(daftarSiswa);

// pop() menghapus elemen terakhir
daftarSiswa.pop();
console.log(daftarSiswa);

// unshift() menambah elemen di awal
daftarSiswa.unshift("Farah");
console.log(daftarSiswa);

// shift() menghapus elemen pertama
daftarSiswa.shift();
console.log(daftarSiswa);

// =====================================
// 7. SLICE DAN SPLICE
// =====================================

const namaSiswa = ["Andi", "Budi", "Citra", "Dewi", "Eko"];

// slice() mengambil sebagian Array
const siswaBaru = namaSiswa.slice(0, 3);
console.log(siswaBaru);

// splice() menghapus elemen
namaSiswa.splice(1, 2);
console.log(namaSiswa);

// =====================================
// 8. MENCARI DATA DALAM ARRAY
// =====================================

const daftarMenu = ["Beranda", "Profil", "Kontak"];

// indexOf() mencari indeks
console.log(daftarMenu.indexOf("Profil"));

// includes() memeriksa data
console.log(daftarMenu.includes("Profil"));

// =====================================
// 9. MENGOLAH ARRAY DENGAN PERULANGAN
// =====================================

const daftarNama = ["Andi", "Budi", "Citra"];

// Menggunakan for
for (let indeks = 0; indeks < daftarNama.length; indeks++) {
    console.log(daftarNama[indeks]);
}

// Menggunakan for...of
for (const nama of daftarNama) {
    console.log(nama);
}

// Menjumlahkan nilai
const daftarNilai = [80, 85, 90, 75];
let totalNilai = 0;

for (const nilai of daftarNilai) {
    totalNilai += nilai;
}

console.log("Total nilai:", totalNilai);

// Menghitung rata-rata
const rataRata = totalNilai / daftarNilai.length;
console.log("Rata-rata:", rataRata);

// Mencari nilai tertinggi
let nilaiTertinggi = daftarNilai[0];

for (const nilai of daftarNilai) {
    if (nilai > nilaiTertinggi) {
        nilaiTertinggi = nilai;
    }
}

console.log("Nilai tertinggi:", nilaiTertinggi);

// =====================================
// 10. ARRAY KOSONG DAN VALIDASI DATA
// =====================================

const daftarAntrean = [];

if (daftarAntrean.length === 0) {
    console.log("Belum ada siswa dalam antrean.");
}

// Validasi nilai
const nilai = 85;

if (typeof nilai === "number" &&
    !Number.isNaN(nilai) &&
    nilai >= 0 && nilai <= 100) {
    console.log("Nilai valid.");
} else {
    console.log("Nilai tidak valid.");
}

// =====================================
// 11. MENYALIN DAN MENGGABUNGKAN ARRAY
// =====================================

const daftarAsli = ["Andi", "Budi"];

// Menyalin menggunakan spread operator
const daftarSalinan = [...daftarAsli];

daftarSalinan.push("Citra");

console.log("Array asli:", daftarAsli);
console.log("Array salinan:", daftarSalinan);

// Menggabungkan Array
const kelompokA = ["Andi", "Budi"];
const kelompokB = ["Citra", "Dewi"];

const semuaSiswa = [...kelompokA, ...kelompokB];

console.log(semuaSiswa);

// =====================================
// 12. DESTRUCTURING ARRAY
// =====================================

const juara = ["Andi", "Budi", "Citra"];

const [juaraPertama, juaraKedua] = juara;

console.log("Juara pertama:", juaraPertama);
console.log("Juara kedua:", juaraKedua);

// =====================================
// 13. ARRAY DUA DIMENSI
// =====================================

const tabelNilai = [
    ["Andi", 80, 85],
    ["Budi", 75, 90],
    ["Citra", 88, 92]
];

// Mengakses data
console.log(tabelNilai[0][0]);
console.log(tabelNilai[1][2]);

// Mengubah data
tabelNilai[1][1] = 82;

// Menampilkan menggunakan perulangan bersarang
for (let baris = 0; baris < tabelNilai.length; baris++) {
    for (let kolom = 0; kolom < tabelNilai[baris].length; kolom++) {
        console.log(tabelNilai[baris][kolom]);
    }
}

// =====================================
// 14. MUTATING DAN NON-MUTATING
// =====================================

// Mutating: mengubah Array asli
const dataSiswa = ["Andi", "Budi"];
dataSiswa.push("Citra");

console.log(dataSiswa);

// Non-mutating: tidak mengubah Array asli
const dataAsli = ["Andi", "Budi", "Citra"];
const dataPotongan = dataAsli.slice(0, 2);

console.log(dataAsli);
console.log(dataPotongan);

// =====================================
// 15. BEST PRACTICE ARRAY
// =====================================

const daftarPeserta = ["Andi", "Budi", "Citra"];

if (daftarPeserta.length > 0) {
    for (const peserta of daftarPeserta) {
        console.log("Nama peserta:", peserta);
    }
} else {
    console.log("Data peserta masih kosong.");
}