//=========================================
// PETUNJUK
//=========================================

const petunjukMode =
document.getElementById("petunjukMode");

const infoMapel =
document.getElementById("infoMapel");

const jumlahSoal =
document.getElementById("jumlahSoal");

const waktuUjian =
document.getElementById("waktuUjian");

const btnMulai =
document.getElementById("btnMulai");

const btnKembaliMode =
document.getElementById("btnKembaliMode");

//=========================================
// LOAD PETUNJUK
//=========================================

function loadPetunjuk(){

    petunjukMode.innerHTML =
    currentMode.toUpperCase();

    infoMapel.innerHTML =
    currentSubject;

    jumlahSoal.innerHTML =
    totalQuestion;

    if(currentMode=="belajar"){

        waktuUjian.innerHTML =
        "Tidak dibatasi";

    }

    else if(currentMode=="latihan"){

        waktuUjian.innerHTML =
        "60 Menit";

    }

    else{

        waktuUjian.innerHTML =
        "120 Menit";

    }

}

// Catatan: btnMulai.onclick dipindahkan seluruhnya ke exam.js
// (lihat startExam()) agar tidak ada dua handler yang saling
// menimpa. setExamTime() tetap dipanggil dari sana.

//=========================================
// KEMBALI KE MODE
//=========================================

btnKembaliMode.onclick = function(){

    showPage(modePage);

}

//=========================================
// SET TIMER
//=========================================

function setExamTime(){

    if(currentMode=="belajar"){

        examTime = 0;

    }

    else if(currentMode=="latihan"){

        examTime = 60 * 60;

    }

    else{

        examTime = 120 * 60;

    }

}

