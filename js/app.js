//==================================================
// UT PRACTICE EXAM VER 3
// APP.JS
//==================================================

//=============================
// USER
//=============================

let currentUser = null;

//=============================
// MATA KULIAH
//=============================

let currentSubject = "";

//=============================
// MODE
//=============================

let currentMode = "";

// belajar
// latihan
// ujian

//=============================
// SOAL
//=============================

let questionList = [];

let currentQuestion = 0;

let totalQuestion = 0;

//=============================
// JAWABAN
//=============================

let userAnswer = [];

//=============================
// NILAI
//=============================

let score = 0;

let jumlahBenar = 0;

let jumlahSalah = 0;

//=============================
// TIMER
//=============================

let examTime = 120 * 60;

let timerInterval = null;

//=============================
// STATUS
//=============================

let examStarted = false;

let examFinished = false;

//==================================
// ELEMENT HTML
//==================================

// Splash
const splash =
document.getElementById("splash");

// Login
const loginPage =
document.getElementById("loginPage");

// Dashboard
const dashboardPage =
document.getElementById("dashboardPage");

// Mode
const modePage =
document.getElementById("modePage");

// Petunjuk
const petunjukPage =
document.getElementById("petunjukPage");

// CBT
const ujianPage =
document.getElementById("ujianPage");

// Hasil
const hasilPage =
document.getElementById("hasilPage");

//==================================
// UNIVERSAL FUNCTION
//==================================

function showPage(page){

    loginPage.style.display = "none";
    dashboardPage.style.display = "none";
    modePage.style.display = "none";
    petunjukPage.style.display = "none";
    ujianPage.style.display = "none";
    hasilPage.style.display = "none";

    page.style.display = "flex";

    console.log("Halaman tampil :", page.id);

}

//==================================
// SPLASH
//==================================

window.onload=function(){

    setTimeout(function(){

        splash.style.display="none";

        showPage(loginPage);

    },2000);

}

