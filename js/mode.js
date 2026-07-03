//==================================
// MODE
//==================================

const namaPeserta =
document.getElementById("namaPeserta");

const namaMapel =
document.getElementById("namaMapel");

const btnMode =
document.getElementById("btnMode");

const btnKembaliDashboard =
document.getElementById("btnKembaliDashboard");

//==================================
// LOAD MODE
//==================================

function loadMode(){

    namaPeserta.innerHTML =
    currentUser.nama;

    namaMapel.innerHTML =
    currentSubject;

}

//==================================
// KEMBALI KE DASHBOARD
//==================================

btnKembaliDashboard.onclick=function(){

    showPage(dashboardPage);

}

//==================================
// LANJUT
//==================================

btnMode.onclick=function(){

    const modeDipilih =
    document.querySelector(
        'input[name="mode"]:checked'
    );

    if(modeDipilih==null){

        alert("Silakan pilih mode.");

        return;

    }

    currentMode =
    modeDipilih.value;

    loadPetunjuk();

    showPage(petunjukPage);

}

