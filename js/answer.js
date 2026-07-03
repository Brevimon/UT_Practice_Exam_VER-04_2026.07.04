/*==================================================
    UT PRACTICE EXAM VER-03
    ANSWER.JS
==================================================*/

//==============================================
// SIMPAN JAWABAN
//==============================================

function simpanJawaban(index){

    userAnswer[currentQuestion] = index;

}

//==============================================
// CEK BENAR
//==============================================

function jawabanBenar(){

    return questionList[currentQuestion].answer;

}

//==============================================
// CEK SUDAH DIJAWAB
//==============================================

function sudahDijawab(){

    return userAnswer[currentQuestion] !== undefined;

}

//==============================================
// AMBIL JAWABAN USER
//==============================================

function jawabanUser(){

    return userAnswer[currentQuestion];

}

//==============================================
// MODE BELAJAR
//==============================================

function modeBelajar(index){

    resetOption();

    const userButton =
        pilihButton(index);

    const correctButton =
        pilihButton(jawabanBenar());

    if(!userButton || !correctButton){

        return;

    }

    correctButton.classList.add("correct");

    if(index === jawabanBenar()){

        userButton.classList.add("correct");

    }else{

        userButton.classList.add("wrong");

    }

}

//==============================================
// MODE LATIHAN
//==============================================

function modeLatihan(index){

    resetOption();

    const tombol =
        pilihButton(index);

    if(!tombol){

        return;

    }

    tombol.classList.add("selected");

}

//==============================================
// MODE UJIAN
//==============================================

function modeUjian(index){

    resetOption();

    const tombol =
        pilihButton(index);

    if(!tombol){

        return;

    }

    tombol.classList.add("selected");

}

/*==============================================
    HITUNG HASIL
==============================================*/

function hitungHasil(){

    jumlahBenar = 0;

    jumlahSalah = 0;

    for(let i = 0; i < questionList.length; i++){

        if(userAnswer[i] === questionList[i].answer){

            jumlahBenar++;

        }else{

            jumlahSalah++;

        }

    }

    score = Math.round(

        (jumlahBenar / questionList.length) * 100

    );

}

/*==============================================
    CEK SEMUA SUDAH DIJAWAB
==============================================*/

function semuaSudahDijawab(){

    return userAnswer.length === questionList.length &&
           userAnswer.every(function(jawaban){

                return jawaban !== undefined;

           });

}