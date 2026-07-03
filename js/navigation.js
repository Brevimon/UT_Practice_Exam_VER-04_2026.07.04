/*==================================================
    UT PRACTICE EXAM VER-03
    NAVIGATION.JS
==================================================*/

//==============================================
// SOAL BERIKUTNYA
//==============================================

function nextQuestion(){

    if(currentQuestion >= totalQuestion - 1){

        return;

    }

    currentQuestion++;

    loadQuestion();

    updateNavigation();

}
//==============================================
// SOAL SEBELUMNYA
//==============================================

function prevQuestion(){

    if(currentQuestion <= 0){

        return;

    }

    currentQuestion--;

    loadQuestion();

    updateNavigation();

}

//==============================================
// UPDATE BUTTON
//==============================================

function updateNavigation(){

    btnPrev.disabled =
        (currentQuestion === 0);

    if(currentQuestion === totalQuestion - 1){

        btnNext.textContent =
            "Selesai";

    }else{

        btnNext.textContent =
            "Berikutnya ▶";

    }

}

//==============================================
// BUTTON PREVIOUS
//==============================================

btnPrev.onclick = function(){

    prevQuestion();

};

//==============================================
// BUTTON NEXT
//==============================================

btnNext.onclick = function(){

    if(currentQuestion < totalQuestion - 1){

        nextQuestion();

        return;

    }

    finishExam();

};

