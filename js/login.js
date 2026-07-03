/*==================================================
    UT PRACTICE EXAM VER-03
    LOGIN.JS
==================================================*/

//==============================================
// ELEMENT
//==============================================

const usernameInput =
document.getElementById("username");

const passwordInput =
document.getElementById("password");

const btnLogin =
document.getElementById("btnLogin");

//==============================================
// LOGIN
//==============================================

btnLogin.onclick = function(){

    console.log("1. Tombol Login diklik");

    const username =
    usernameInput.value.trim();

    const password =
    passwordInput.value.trim();

    console.log("2. Input", username, password);

    if(username === "" || password === ""){

        alert("Username dan Password wajib diisi.");

        return;

    }

    const user = users.find(function(item){

        return item.username === username &&
               item.password === password;

    });

    console.log("3. User ditemukan :", user);

    if(!user){

        alert("Username atau Password salah.");

        return;

    }

    currentUser = user;

    console.log("4. currentUser :", currentUser);

    usernameInput.value = "";

    passwordInput.value = "";

    loadDashboard();

    console.log("5. Dashboard selesai");

    showPage(dashboardPage);

    console.log("6. Pindah halaman");

};