//==================================================
// UT PRACTICE EXAM VER-03
// DASHBOARD.JS
//==================================================

//==================================
// ELEMENT
//==================================

const namaUser =
document.getElementById("namaUser");

const roleUser =
document.getElementById("roleUser");

//==================================
// LOAD DASHBOARD
//==================================

function loadDashboard(){

    try{

        console.log("loadDashboard mulai");

        console.log("namaUser :", namaUser);

        console.log("roleUser :", roleUser);

        console.log("currentUser :", currentUser);

        namaUser.textContent =
        currentUser.nama;

        roleUser.textContent =
        currentUser.role;

        console.log("loadDashboard selesai");

    }catch(error){

        console.error(error);

    }

}
//==================================
// BUTTON MATA KULIAH
//==================================

const btnAlgoritma =
document.getElementById("btnAlgoritma");

const btnAgama =
document.getElementById("btnAgama");

const btnPPKn =
document.getElementById("btnPPKn");

const btnMatematika =
document.getElementById("btnMatematika");

const btnIndonesia =
document.getElementById("btnIndonesia");

const btnInggris =
document.getElementById("btnInggris");

const btnLogout =
document.getElementById("btnLogout");

//==================================
// PILIH MATA KULIAH
//==================================

function pilihMapel(nama, soal){

    if(!soal || soal.length === 0){

        showPopup(
            "Soal untuk mata kuliah <b>" +
            nama +
            "</b> belum tersedia."
        );

        return;

    }

    currentSubject = nama;

    questionList = soal;

    totalQuestion = soal.length;

    loadMode();

    showPage(modePage);

}

//==================================
// BUTTON MAPEL
//==================================

btnAlgoritma.onclick = function(){

    pilihMapel(
        "Algoritma dan Pemrograman",
        algoritma
    );

};

btnAgama.onclick = function(){

    pilihMapel(
        "Pendidikan Agama",
        agama
    );

};

btnPPKn.onclick = function(){

    pilihMapel(
        "Pendidikan Pancasila",
        ppkn
    );

};

btnMatematika.onclick = function(){

    pilihMapel(
        "Matematika",
        matematika
    );

};

btnIndonesia.onclick = function(){

    pilihMapel(
        "Bahasa Indonesia",
        indonesia
    );

};

btnInggris.onclick = function(){

    pilihMapel(
        "Bahasa Inggris",
        inggris
    );

};

//==================================
// LOGOUT
//==================================

btnLogout.onclick = function(){

    currentUser = null;

    showPage(loginPage);

};