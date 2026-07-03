/*==================================================
    UT PRACTICE EXAM VER-03
    QUESTION.JS
==================================================*/

//==============================================
// ELEMENT
//==============================================

const nomorSoal =
document.getElementById("nomorSoal");

const soal =
document.getElementById("soal");

const questionCode =
document.getElementById("questionCode");

const btnA =
document.getElementById("btnA");

const btnB =
document.getElementById("btnB");

const btnC =
document.getElementById("btnC");

const btnD =
document.getElementById("btnD");

const progressBar =
document.getElementById("progressBar");

const headerMapel =
document.getElementById("headerMapel");

const infoMode =
document.getElementById("infoMode");

const btnPrev =
document.getElementById("btnPrev");

const btnNext =
document.getElementById("btnNext");

const btnDashboard =
document.getElementById("btnDashboard");

//==============================================
// RESET BUTTON
//==============================================

function resetOption(){

    btnA.classList.remove(
        "selected",
        "correct",
        "wrong"
    );

    btnB.classList.remove(
        "selected",
        "correct",
        "wrong"
    );

    btnC.classList.remove(
        "selected",
        "correct",
        "wrong"
    );

    btnD.classList.remove(
        "selected",
        "correct",
        "wrong"
    );

}

//==============================================
// AMBIL BUTTON
//==============================================

function pilihButton(index){

    switch(index){

        case 0:
            return btnA;

        case 1:
            return btnB;

        case 2:
            return btnC;

        case 3:
            return btnD;

        default:
            return null;

    }

}

//==============================================
// LOAD QUESTION
//==============================================

function loadQuestion(){

    // =====================================
    // TOMBOL MENU UTAMA (KHUSUS GURU)
    // =====================================

    if(currentUser.role === "guru"){

        btnDashboard.style.display = "block";

    }else{

        btnDashboard.style.display = "none";

    }

    // =====================================
    // LOAD SOAL
    // =====================================

    const q = questionList[currentQuestion];

    nomorSoal.textContent =
        "Soal " +
        (currentQuestion + 1) +
        " / " +
        totalQuestion;

    soal.innerHTML =
        q.question;

    headerMapel.textContent =
        currentSubject;

    infoMode.textContent =
        currentMode.toUpperCase();

    if(q.code && q.code.trim() !== ""){

        questionCode.style.display = "block";

        questionCode.textContent =
            q.code;

    }else{

        questionCode.style.display = "none";

        questionCode.textContent = "";

    }

    btnA.textContent =
        "A. " + q.options[0];

    btnB.textContent =
        "B. " + q.options[1];

    btnC.textContent =
        "C. " + q.options[2];

    btnD.textContent =
        "D. " + q.options[3];

    resetOption();

    tampilkanPilihan();

    const persen =
        ((currentQuestion + 1) / totalQuestion) * 100;

    progressBar.style.width =
        persen + "%";

    updateNavigation();

}
//==============================================
// TAMPILKAN PILIHAN
//==============================================

function tampilkanPilihan(){

    if(userAnswer[currentQuestion] === undefined){

        return;

    }

    const pilihan =
        pilihButton(userAnswer[currentQuestion]);

    if(!pilihan){

        return;

    }

    pilihan.classList.add("selected");

    if(currentMode === "belajar"){

        const benar =
            pilihButton(
                questionList[currentQuestion].answer
            );

        benar.classList.add("correct");

        if(userAnswer[currentQuestion] !==
            questionList[currentQuestion].answer){

            pilihan.classList.remove("selected");

            pilihan.classList.add("wrong");

        }

    }

}

//==============================================
// PILIH JAWABAN
//==============================================

function pilihJawaban(index){

    simpanJawaban(index);

    switch(currentMode){

        case "belajar":

            modeBelajar(index);

            break;

        case "latihan":

            modeLatihan(index);

            break;

        case "ujian":

            modeUjian(index);

            break;

    }

}

//==============================================
// BUTTON A
//==============================================

btnA.onclick = function(){

    pilihJawaban(0);

};

//==============================================
// BUTTON B
//==============================================

btnB.onclick = function(){

    pilihJawaban(1);

};

//==============================================
// BUTTON C
//==============================================

btnC.onclick = function(){

    pilihJawaban(2);

};

//==============================================
// BUTTON D
//==============================================

btnD.onclick = function(){

    pilihJawaban(3);

};

// Catatan: nextQuestion(), prevQuestion(), updateNavigation(),
// dan binding tombol Prev/Next dipindahkan seluruhnya ke navigation.js
// agar tidak ada duplikasi fungsi/handler di dua file berbeda.

// =====================================
// MENU UTAMA (KHUSUS GURU)
// =====================================

btnDashboard.onclick = function(){

    if(currentUser.role !== "guru"){

        return;

    }

    currentQuestion = 0;

    userAnswer = [];

    changePage(ujianPage, dashboardPage);

};