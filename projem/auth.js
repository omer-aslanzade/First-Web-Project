// Pəncərəni aç/bağla
function openModal() {
    document.getElementById("auth-modal").style.display = "block";
}

function closeModal() {
    document.getElementById("auth-modal").style.display = "none";
}
// Giriş və Qeydiyyat formaları arasında keçid 
window.kecidEt = function(mod) {
    const loginSec = document.getElementById('login-section');
    const regSec = document.getElementById('reg-section');

    if(mod=== 'reg') {
        loginSec.style.display = 'none';
        regSec.style.display = 'block';
    } else {
        loginSec.style.display = 'block';
        regSec.style.display = 'none';
    }
}

