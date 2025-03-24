document.addEventListener("DOMContentLoaded", function () {
    const storedUser = localStorage.getItem("username");
    if (storedUser) {
        document.getElementById("userDisplay").textContent = storedUser;
        document.getElementById("welcomeMessage").style.display = "block";
    } else {
        document.getElementById("loginPopup").style.display = "block";
    }
});

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if (username && password) {
        localStorage.setItem("username", username);
        document.getElementById("userDisplay").textContent = username;
        document.getElementById("loginPopup").style.display = "none";
        document.getElementById("welcomeMessage").style.display = "block";
    }
}

function logout() {
    localStorage.removeItem("username");
    document.getElementById("welcomeMessage").style.display = "none";
    document.getElementById("loginPopup").style.display = "block";
}
