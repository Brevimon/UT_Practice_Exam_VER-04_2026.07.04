//==================================================
// UT PRACTICE EXAM VER 3
// UTILS.JS
//==================================================

//=============================================
// TAMPILKAN HALAMAN
//=============================================

function tampilPage(page){

    page.style.display = "block";

}
//=============================================
// SEMBUNYIKAN HALAMAN
//=============================================

function hidePage(page){

    page.style.display = "none";

}

//=============================================
// GANTI HALAMAN
//=============================================

function changePage(fromPage,toPage){

    hidePage(fromPage);

    tampilPage(toPage);

}
// Catatan: formatTime() dipindahkan seluruhnya ke timer.js
// agar tidak ada duplikasi fungsi.

//=============================================
// ACAK ARRAY
//=============================================

function shuffleArray(array){

    for(

        let i=array.length-1;

        i>0;

        i--

    ){

        const j=Math.floor(

            Math.random()*(i+1)

        );

        [

            array[i],

            array[j]

        ]

        =

        [

            array[j],

            array[i]

        ];

    }

    return array;

}

// Catatan: resetExam() dipindahkan seluruhnya ke exam.js
// (fungsi ini dipakai saat mulai/mengulang ujian, sehingga
// questionList & totalQuestion sengaja TIDAK direset di sana
// karena masih dipakai untuk mapel yang sama).