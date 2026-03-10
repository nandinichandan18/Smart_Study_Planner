document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("username").value.trim();

    if (name === "") {
        alert("Enter username");
        return;
    }

    localStorage.setItem("studyUser", name);

    window.location.href = "dashboard.html";
});