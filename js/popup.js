//==================================================
// UT PRACTICE EXAM VER 3
// POPUP.JS
//==================================================

//=============================================
// ELEMENT
//=============================================

const popup =
document.getElementById("popup");

const popupText =
document.getElementById("popupText");

const popupOK =
document.getElementById("popupOK");

//=============================================
// TAMPILKAN POPUP
//=============================================

function showPopup(pesan){

    popupText.innerHTML = pesan;

    popup.style.display = "flex";

}

//=============================================
// TUTUP POPUP
//=============================================

function closePopup(){

    popup.style.display = "none";

}

//=============================================
// BUTTON OK
//=============================================

popupOK.addEventListener(

    "click",

    closePopup

);