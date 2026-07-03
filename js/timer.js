/*==================================================
    UT PRACTICE EXAM VER-03
    TIMER.JS
==================================================*/

//==============================================
// ELEMENT
//==============================================

const timer =
document.getElementById("timer");

//==============================================
// VARIABLE
//==============================================



//==============================================
// FORMAT WAKTU
//==============================================

function formatTime(totalDetik){

    const jam =
    Math.floor(totalDetik / 3600);

    const menit =
    Math.floor((totalDetik % 3600) / 60);

    const detik =
    totalDetik % 60;

    return (

        String(jam).padStart(2,"0") +

        ":" +

        String(menit).padStart(2,"0") +

        ":" +

        String(detik).padStart(2,"0")

    );

}

//==============================================
// TAMPILKAN TIMER
//==============================================

function updateTimer(){

    timer.textContent =
    formatTime(examTime);

}

//==============================================
// START TIMER
//==============================================

function startTimer(){

    clearInterval(timerInterval);

    updateTimer();

    timerInterval = setInterval(function(){

        examTime--;

        updateTimer();

        if(examTime <= 0){

            clearInterval(timerInterval);

            finishExam();

        }

    },1000);

}

//==============================================
// STOP TIMER
//==============================================

function stopTimer(){

    clearInterval(timerInterval);

}

