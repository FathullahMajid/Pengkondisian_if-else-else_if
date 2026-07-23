let umur: number = 20;
let punyaKTP = true;
if (umur >= 17) {if (punyaKTP) {console.log("Boleh buat SIM");}}

let usia: number = 15;
if (usia >= 17) {if (punyaKTP) {console.log("Boleh buat SIM A");}}

let username = "admin";
let password = "12345";

if (username === "admin") {
    if (password === "12345") {
            console.log("Login berhasil");
    } else {
        console.log("Password salah");
    }
} else {
    console.log("Username salah");
}

let namaID: string = "Fathullah Majid";
let sandi: string = "Majid0214#";

if (namaID === "Fathullah Majid") {
    if (sandi === "Majid0214*") {
            console.log("Login berhasil");
    } else {
        console.log("Sandi salah");
    }
} else {console.log("NamaID salah");
}

let berat: number = 65;
console.log(berat >= 80 ? "Obesitas" : "Ideal");

let nilai: number = 66;
console.log(nilai >= 75 ? "Lulus" : "Remidi");

let umurPapi: number = 8;
let statusPapi = umur >= 60 ? "Gen Boomer" : "Gen Tradisional";
console.log(statusPapi);

let islam = true;
let kristen = false;
console.log(kristen ? "Sudah login" : "Silahkan login");

let umurOlive: number = 14;
let punyaSIM = true;
console.log(umurOlive >= 17 && punyaSIM ?
   "Boleh naik motor" : "Belum boleh naik motor");

let dana: number = 500000;
let hasil = dana >= 300000 ? "Bisa membeli" : "Dana tidak cukup";
console.log(hasil);
