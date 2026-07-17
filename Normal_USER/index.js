function bookAppointment() {
    const email = sessionStorage.getItem('email');
    const password = sessionStorage.getItem('password');

    if (!email || !password) {
        window.location.href = 'login.html';
        return;
    }
    else {
        window.location.href = 'select-specialization.html';
    }
}

function moveToWhere() {
    alert("Redirecting to login page...");
    const email = sessionStorage.getItem('email');
    const password = sessionStorage.getItem('password');

    if (!email || !password) {
        window.location.href = 'adminLogin.html';
        return;
    }
    else {
        window.location.href = 'admin-dashboard.html';
    }
}
