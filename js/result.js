/*==================================================
    UT PRACTICE EXAM VER-03
    RESULT.JS
==================================================*/

//==============================================
// ELEMENT
//==============================================

const hasilNama =
document.getElementById("hasilNama");

const hasilRole =
document.getElementById("hasilRole");

const hasilMapel =
document.getElementById("hasilMapel");

const hasilMode =
document.getElementById("hasilMode");

const nilaiAkhir =
document.getElementById("nilaiAkhir");

const jumlahBenarText =
document.getElementById("jumlahBenar");

const jumlahSalahText =
document.getElementById("jumlahSalah");

const nilaiPersen =
document.getElementById("nilaiPersen");

const btnReview =
document.getElementById("btnReview");

const btnUlang =
document.getElementById("btnUlang");

const btnDashboardHasil =
document.getElementById("btnDashboardHasil");

const btnLogout2 =
document.getElementById("btnLogout2");

//==============================================
// FINISH EXAM
//==============================================

function finishExam(){

    stopTimer();

    hitungHasil();

    hasilNama.textContent =
        currentUser.nama;

    hasilRole.textContent =
        currentUser.role;

    hasilMapel.textContent =
        currentSubject;

    hasilMode.textContent =
        currentMode.toUpperCase();

    nilaiAkhir.textContent =
        score;

    jumlahBenarText.textContent =
        jumlahBenar;

    jumlahSalahText.textContent =
        jumlahSalah;

    nilaiPersen.textContent =
        score + " %";

    showPage(hasilPage);

}

//==============================================
// ULANG UJIAN
//==============================================

btnUlang.onclick = function(){

    currentQuestion = 0;

    userAnswer = [];

    jumlahBenar = 0;

    jumlahSalah = 0;

    score = 0;

    showPage(modePage);

};

//==============================================
// DASHBOARD
//==============================================

btnDashboardHasil.onclick = function(){

    currentQuestion = 0;

    userAnswer = [];

    showPage(dashboardPage);

};

//==============================================
// LOGOUT
//==============================================

btnLogout2.onclick = function(){

    currentUser = null;

    currentQuestion = 0;

    userAnswer = [];

    showPage(loginPage);

};

//==============================================
// REVIEW
//==============================================

btnReview.onclick = function(){

    currentQuestion = 0;

    showPage(ujianPage);

    loadQuestion();

};

