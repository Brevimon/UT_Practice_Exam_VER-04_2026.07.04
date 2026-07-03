/*==================================================
    UT PRACTICE EXAM VER-03
    EXAM.JS
==================================================*/

//==============================================
// RESET UJIAN
//==============================================

function resetExam(){

    currentQuestion = 0;

    userAnswer = [];

    jumlahBenar = 0;

    jumlahSalah = 0;

    score = 0;

    examFinished = false;

    stopTimer();

}

//==============================================
// MULAI UJIAN
//==============================================

function startExam(){

    resetExam();

    setExamTime();

    loadQuestion();

    showPage(ujianPage);

    if(currentMode != "belajar"){

        startTimer();

    }

}

btnMulai.onclick = function(){

    startExam();

};

//==============================================
// RESTART
//==============================================

function restartExam(){

    startExam();

}

//==============================================
// KEMBALI KE DASHBOARD
//==============================================

function backToDashboard(){

    resetExam();

    showPage(dashboardPage);

}
