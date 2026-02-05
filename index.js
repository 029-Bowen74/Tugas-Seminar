console.log("MENU APLIKASI");
console.log("1. Cek Predikat Nilai");
console.log("2. Lihat Daftar Siswa");
console.log("3. Keluar");

let pilihan = prompt("Masukkan pilihan (1-3):");

switch (pilihan) {

case "1":
    let nilai = prompt("Masukkan nilai siswa:");

    if (nilai >= 90) {
    alert("Predikat: A");
    } 
    else if (nilai >= 80) {
    alert("Predikat: B");
    } 
    else if (nilai >= 70) {
    alert("Predikat: C");
    } 
    else if (nilai >= 60) {
    alert("Predikat: D");
    } 
    else {
    alert("Predikat: E");
    }
    break;

case "2":
    let daftarSiswa = ["Fathir", "Dimad", "Ruth", "Owen", "Alex"];
    let hasil = "Daftar Siswa:\n";

    for (let i = 0; i < daftarSiswa.length; i++) {
    hasil = hasil + (i + 1) + ". " + daftarSiswa[i] + "\n";
    }

    alert(hasil);
    break;

case "3":
    alert("Terima kasih");
    break;

default:
    alert("Pilihan tidak valid");
}