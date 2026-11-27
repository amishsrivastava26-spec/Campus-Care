// This file handles student registration and login.

let registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let studentId = document.getElementById("studentId").value.trim();
        let department = document.getElementById("department").value;
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        for (let i = 0; i < users.length; i++) {
            if (users[i].email.toLowerCase() === email.toLowerCase()) {
                alert("This email is already registered.");
                return;
            }
        }

        let student = {
            name: name,
            email: email,
            studentId: studentId,
            department: department,
            password: password,
            role: "student"
        };

        users.push(student);
        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful. Please log in.");
        window.location.href = "login.html";
    });
}

let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;
        let users = JSON.parse(localStorage.getItem("users")) || [];
        let signedInStudent = null;

        for (let i = 0; i < users.length; i++) {
            if (users[i].email.toLowerCase() === email.toLowerCase() && users[i].password === password) {
                signedInStudent = users[i];
                break;
            }
        }

        if (signedInStudent === null) {
            alert("Email or password is incorrect. Please register first if you do not have an account.");
            return;
        }

        let currentUser = {
            name: signedInStudent.name,
            email: signedInStudent.email,
            role: signedInStudent.role
        };

        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        window.location.href = "student_dashboard.html";
    });
}
