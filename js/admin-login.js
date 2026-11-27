// Demo login details for this front-end project.
let demoAdminEmail = "admin@campuscare.edu";
let demoAdminPassword = "CampusCareAdmin2026";

let adminLoginForm = document.getElementById("adminLoginForm");

adminLoginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("adminEmail").value.trim();
    let password = document.getElementById("adminPassword").value.trim();
    let message = document.getElementById("adminLoginMessage");

    if (email.toLowerCase() === demoAdminEmail && password === demoAdminPassword) {
        let adminUser = {
            name: "Administrator",
            email: demoAdminEmail,
            role: "admin"
        };

        localStorage.setItem("currentUser", JSON.stringify(adminUser));
        window.location.href = "admin_dashboard.html";
    } else {
        message.classList.remove("success");
        message.textContent = "Admin email or password is incorrect. Please try again.";
    }
});
