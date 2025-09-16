function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

// Ensure user is logged in
document.addEventListener("DOMContentLoaded", function () {
    if (!localStorage.getItem("token")) {
        window.location.href = "login.html";
    }
});
