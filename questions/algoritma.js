const algoritma = [

{
    question:"1. Algoritma adalah....",

    code:"",

    options:[
        "Program yang telah dikompilasi",
        "Urutan langkah-langkah logis untuk menyelesaikan suatu masalah",
        "Bahasa pemrograman",
        "Perangkat keras"
    ],

    answer:1,

    explanation:"Algoritma adalah urutan langkah-langkah logis untuk menyelesaikan suatu masalah."
},

{
    question:"2. Tujuan utama flowchart adalah....",

    code:"",

    options:[
        "Mengurangi ukuran program",
        "Menggambarkan alur penyelesaian masalah",
        "Menambah kecepatan komputer",
        "Menghapus data"
    ],

    answer:1,

    explanation:"Flowchart digunakan untuk menggambarkan alur penyelesaian masalah secara visual."
},

{
    question:"3. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 7;
int b = 5;

System.out.println(a + b);`,

    options:[
        "12",
        "35",
        "75",
        "2"
    ],

    answer:0,

    explanation:"Operator + digunakan untuk penjumlahan sehingga 7 + 5 = 12."
},

{
    question:"4. Operator % digunakan untuk....",

    code:"",

    options:[
        "Perkalian",
        "Sisa hasil bagi",
        "Penjumlahan",
        "Pembagian"
    ],

    answer:1,

    explanation:"Operator % (modulus) digunakan untuk menghasilkan sisa hasil pembagian."
},

{
    question:"5. Tipe data untuk nilai true atau false adalah....",

    code:"",

    options:[
        "int",
        "boolean",
        "String",
        "char"
    ],

    answer:1,

    explanation:"Tipe data boolean hanya memiliki dua nilai yaitu true dan false."
},

{
    question:"6. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`for(int i=1;i<=4;i++){
    System.out.println(i);
}`,

    options:[
        "1 2 3 4",
        "0 1 2 3",
        "1 2 3",
        "4 3 2 1"
    ],

    answer:0,

    explanation:"Perulangan dimulai dari 1 sampai 4 sehingga menghasilkan 1, 2, 3, dan 4."
},

{
    question:"7. Tipe data yang digunakan untuk menyimpan teks adalah....",

    code:"",

    options:[
        "int",
        "String",
        "boolean",
        "char"
    ],

    answer:1,

    explanation:"String digunakan untuk menyimpan kumpulan karakter atau teks."
},

{
    question:"8. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int x = 9;
int y = 2;

System.out.println(x / y);`,

    options:[
        "4",
        "4.5",
        "5",
        "18"
    ],

    answer:0,

    explanation:"Karena x dan y bertipe int, pembagian menggunakan integer division sehingga hasilnya 4."
},

{
    question:"9. Array digunakan untuk....",

    code:"",

    options:[
        "Menyimpan satu data",
        "Menyimpan banyak data bertipe sama",
        "Menghapus data",
        "Melakukan perulangan"
    ],

    answer:1,

    explanation:"Array digunakan untuk menyimpan banyak data yang memiliki tipe data yang sama."
},

{
    question:"10. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int[] angka = {5,10,15,20};

System.out.println(angka[2]);`,

    options:[
        "5",
        "10",
        "15",
        "20"
    ],

    answer:2,

    explanation:"Indeks array dimulai dari 0 sehingga angka[2] bernilai 15."
},

{
    question:"11. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 10;
int b = 4;

System.out.println(a % b);`,

    options:[
        "2",
        "4",
        "6",
        "40"
    ],

    answer:0,

    explanation:"Operator % menghasilkan sisa pembagian. 10 % 4 = 2."
},

{
    question:"12. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 5;

if(a > 3)
    System.out.println("Lulus");
else
    System.out.println("Tidak");`,

    options:[
        "Lulus",
        "Tidak",
        "5",
        "Error"
    ],

    answer:0,

    explanation:"Karena nilai a lebih besar dari 3, maka kondisi if bernilai true sehingga mencetak 'Lulus'."
},

{
    question:"13. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`for(int i=0;i<3;i++){
    System.out.print(i+" ");
}`,

    options:[
        "0 1 2",
        "1 2 3",
        "0 1 2 3",
        "3 2 1"
    ],

    answer:0,

    explanation:"Perulangan dimulai dari 0 dan berhenti sebelum 3 sehingga menghasilkan 0 1 2."
},

{
    question:"14. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int[] nilai = {80,85,90};

System.out.println(nilai.length);`,

    options:[
        "2",
        "3",
        "80",
        "90"
    ],

    answer:1,

    explanation:"Array memiliki tiga elemen sehingga nilai length adalah 3."
},

{
    question:"15. Operator && digunakan untuk....",

    code:"",

    options:[
        "OR",
        "AND",
        "NOT",
        "Modulus"
    ],

    answer:1,

    explanation:"Operator && merupakan operator logika AND."
},

{
    question:"16. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 3;

while(a < 6){
    System.out.print(a+" ");
    a++;
}`,

    options:[
        "3 4 5",
        "3 4 5 6",
        "4 5 6",
        "6"
    ],

    answer:0,

    explanation:"Perulangan berlangsung selama a < 6 sehingga menghasilkan 3 4 5."
},

{
    question:"17. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`String nama = "Bree";

System.out.println(nama);`,

    options:[
        "nama",
        "Bree",
        "\"Bree\"",
        "Error"
    ],

    answer:1,

    explanation:"Variabel nama berisi teks 'Bree' sehingga itulah yang ditampilkan."
},

{
    question:"18. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 2;

switch(a){

case 1:
System.out.println("Satu");
break;

case 2:
System.out.println("Dua");
break;

default:
System.out.println("Lain");
}`,

    options:[
        "Satu",
        "Dua",
        "Lain",
        "Error"
    ],

    answer:1,

    explanation:"Nilai a adalah 2 sehingga program menjalankan case 2."
},

{
    question:"19. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`char huruf='A';

System.out.println(huruf);`,

    options:[
        "65",
        "A",
        "'A'",
        "Error"
    ],

    answer:1,

    explanation:"Variabel bertipe char berisi karakter A sehingga yang dicetak adalah A."
},

{
    question:"20. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int x = 8;
int y = 2;

System.out.println(x * y);`,

    options:[
        "4",
        "10",
        "16",
        "82"
    ],

    answer:2,

    explanation:"Operator * digunakan untuk perkalian sehingga 8 × 2 = 16."
},

{
    question:"21. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 12;
int b = 4;

System.out.println(a / b);`,

    options:[
        "3",
        "4",
        "48",
        "2"
    ],

    answer:0,

    explanation:"Operator / digunakan untuk pembagian sehingga 12 / 4 = 3."
},

{
    question:"22. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int nilai = 75;

if(nilai >= 75)
    System.out.println("Lulus");
else
    System.out.println("Tidak Lulus");`,

    options:[
        "Lulus",
        "Tidak Lulus",
        "75",
        "Error"
    ],

    answer:0,

    explanation:"Karena nilai 75 memenuhi syarat >= 75 maka program mencetak 'Lulus'."
},

{
    question:"23. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`for(int i=2;i<=6;i+=2){
    System.out.print(i+" ");
}`,

    options:[
        "2 4 6",
        "2 4",
        "4 6",
        "2 3 4 5 6"
    ],

    answer:0,

    explanation:"Nilai i bertambah 2 setiap perulangan sehingga menghasilkan 2 4 6."
},

{
    question:"24. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int[] data={10,20,30,40};

System.out.println(data[1]);`,

    options:[
        "10",
        "20",
        "30",
        "40"
    ],

    answer:1,

    explanation:"Array dimulai dari indeks 0 sehingga data[1] bernilai 20."
},

{
    question:"25. Operator || digunakan untuk....",

    code:"",

    options:[
        "AND",
        "OR",
        "NOT",
        "Sisa hasil bagi"
    ],

    answer:1,

    explanation:"Operator || merupakan operator logika OR."
},

{
    question:"26. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int i = 1;

while(i<=3){
    System.out.print(i+" ");
    i++;
}`,

    options:[
        "1 2 3",
        "0 1 2",
        "1 2 3 4",
        "3 2 1"
    ],

    answer:0,

    explanation:"Perulangan while berjalan selama i <= 3 sehingga menghasilkan 1 2 3."
},

{
    question:"27. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`String kota="Jayapura";

System.out.println(kota.length());`,

    options:[
        "8",
        "9",
        "7",
        "Error"
    ],

    answer:1,

    explanation:"Kata 'Jayapura' terdiri dari 9 karakter."
},

{
    question:"28. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int angka=3;

switch(angka){

case 1:
System.out.println("Satu");
break;

case 2:
System.out.println("Dua");
break;

default:
System.out.println("Lainnya");
}`,

    options:[
        "Satu",
        "Dua",
        "Lainnya",
        "Error"
    ],

    answer:2,

    explanation:"Karena tidak ada case 3 maka program menjalankan bagian default."
},

{
    question:"29. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`boolean status=true;

System.out.println(status);`,

    options:[
        "true",
        "false",
        "1",
        "Error"
    ],

    answer:0,

    explanation:"Variabel boolean berisi true sehingga yang dicetak adalah true."
},

{
    question:"30. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int hasil=0;

for(int i=1;i<=5;i++){
    hasil+=i;
}

System.out.println(hasil);`,

    options:[
        "10",
        "15",
        "20",
        "5"
    ],

    answer:1,

    explanation:"Nilai hasil = 1+2+3+4+5 = 15."
},

{
    question:"31. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 15;
int b = 5;

System.out.println(a / b + 2);`,

    options:[
        "3",
        "5",
        "17",
        "75"
    ],

    answer:1,

    explanation:"15 / 5 = 3, kemudian ditambah 2 sehingga hasil akhirnya 5."
},

{
    question:"32. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int nilai = 60;

if(nilai >= 75)
    System.out.println("A");
else
    System.out.println("B");`,

    options:[
        "A",
        "B",
        "60",
        "Error"
    ],

    answer:1,

    explanation:"Karena nilai 60 lebih kecil dari 75 maka bagian else dijalankan."
},

{
    question:"33. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`for(int i=5;i>=1;i--){
    System.out.print(i+" ");
}`,

    options:[
        "1 2 3 4 5",
        "5 4 3 2 1",
        "5 4 3",
        "0 1 2 3 4"
    ],

    answer:1,

    explanation:"Perulangan dimulai dari 5 dan terus berkurang sampai 1."
},

{
    question:"34. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int[] angka={7,8,9};

System.out.println(angka[0]);`,

    options:[
        "7",
        "8",
        "9",
        "0"
    ],

    answer:0,

    explanation:"Elemen pertama array berada pada indeks ke-0."
},

{
    question:"35. Operator != digunakan untuk....",

    code:"",

    options:[
        "Sama dengan",
        "Tidak sama dengan",
        "Lebih besar",
        "Lebih kecil"
    ],

    answer:1,

    explanation:"Operator != digunakan untuk membandingkan apakah dua nilai tidak sama."
},

{
    question:"36. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int i=2;

while(i<=8){
    System.out.print(i+" ");
    i+=2;
}`,

    options:[
        "2 4 6 8",
        "2 4 6",
        "4 6 8",
        "8"
    ],

    answer:0,

    explanation:"Nilai i bertambah 2 setiap perulangan sehingga menghasilkan 2 4 6 8."
},

{
    question:"37. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`String teks="Java";

System.out.println(teks.toUpperCase());`,

    options:[
        "java",
        "JAVA",
        "Java",
        "Error"
    ],

    answer:1,

    explanation:"Method toUpperCase() mengubah seluruh huruf menjadi huruf kapital."
},

{
    question:"38. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int hari=5;

switch(hari){

case 1:
System.out.println("Senin");
break;

case 5:
System.out.println("Jumat");
break;

default:
System.out.println("Libur");
}`,

    options:[
        "Senin",
        "Jumat",
        "Libur",
        "Error"
    ],

    answer:1,

    explanation:"Nilai variabel hari adalah 5 sehingga program menjalankan case 5."
},

{
    question:"39. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`boolean a=true;
boolean b=false;

System.out.println(a && b);`,

    options:[
        "true",
        "false",
        "1",
        "Error"
    ],

    answer:1,

    explanation:"Operator AND (&&) hanya menghasilkan true jika kedua nilai bernilai true."
},

{
    question:"40. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int hasil=1;

for(int i=1;i<=3;i++){
    hasil*=i;
}

System.out.println(hasil);`,

    options:[
        "3",
        "6",
        "9",
        "12"
    ],

    answer:1,

    explanation:"Perhitungan: 1 × 1 × 2 × 3 = 6."
},

{
    question:"41. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int a = 20;
int b = 5;

System.out.println(a - b);`,

    options:[
        "15",
        "25",
        "100",
        "4"
    ],

    answer:0,

    explanation:"Operator - digunakan untuk pengurangan sehingga 20 - 5 = 15."
},

{
    question:"42. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int nilai = 90;

if(nilai >= 85)
    System.out.println("A");
else
    System.out.println("B");`,

    options:[
        "A",
        "B",
        "90",
        "Error"
    ],

    answer:0,

    explanation:"Karena nilai 90 memenuhi syarat >= 85 maka program mencetak 'A'."
},

{
    question:"43. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`for(int i=1;i<=5;i++){
    if(i%2==0)
        System.out.print(i+" ");
}`,

    options:[
        "1 2 3 4 5",
        "2 4",
        "1 3 5",
        "2 3 4"
    ],

    answer:1,

    explanation:"Hanya bilangan genap yang dicetak yaitu 2 dan 4."
},

{
    question:"44. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int[] data={5,10,15,20};

for(int i=0;i<data.length;i++){
    System.out.print(data[i]+" ");
}`,

    options:[
        "5 10 15 20",
        "5 10 15",
        "10 15 20",
        "Error"
    ],

    answer:0,

    explanation:"Perulangan mengakses seluruh elemen array sehingga semua elemen dicetak."
},

{
    question:"45. Tipe data yang digunakan untuk menyimpan bilangan pecahan adalah....",

    code:"",

    options:[
        "int",
        "boolean",
        "double",
        "char"
    ],

    answer:2,

    explanation:"Tipe data double digunakan untuk menyimpan bilangan desimal atau pecahan."
},

{
    question:"46. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int i=5;

while(i>2){
    System.out.print(i+" ");
    i--;
}`,

    options:[
        "5 4 3",
        "5 4 3 2",
        "4 3 2",
        "5"
    ],

    answer:0,

    explanation:"Perulangan berlangsung selama i > 2 sehingga menghasilkan 5 4 3."
},

{
    question:"47. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`String nama="Universitas Terbuka";

System.out.println(nama.substring(0,12));`,

    options:[
        "Universitas",
        "Terbuka",
        "Universitas Terbuka",
        "Error"
    ],

    answer:0,

    explanation:"substring(0,12) mengambil karakter dari indeks 0 sampai sebelum indeks 12 sehingga menghasilkan 'Universitas'."
},

{
    question:"48. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int angka=2;

switch(angka){

case 1:
System.out.println("Satu");
break;

case 2:
System.out.println("Dua");
break;

case 3:
System.out.println("Tiga");
break;
}`,

    options:[
        "Satu",
        "Dua",
        "Tiga",
        "Error"
    ],

    answer:1,

    explanation:"Nilai angka adalah 2 sehingga program menjalankan case 2."
},

{
    question:"49. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`boolean a=true;
boolean b=true;

System.out.println(a || b);`,

    options:[
        "true",
        "false",
        "1",
        "Error"
    ],

    answer:0,

    explanation:"Operator OR (||) menghasilkan true apabila salah satu atau kedua operand bernilai true."
},

{
    question:"50. Perhatikan program berikut. Output yang dihasilkan adalah....",

    code:`int jumlah=0;

for(int i=2;i<=8;i+=2){
    jumlah+=i;
}

System.out.println(jumlah);`,

    options:[
        "18",
        "20",
        "22",
        "24"
    ],

    answer:1,

    explanation:"Perhitungan: 2 + 4 + 6 + 8 = 20."
}

];