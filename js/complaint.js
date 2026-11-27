// This file handles complaint submission and the student pages.

function getComplaints() {
    return JSON.parse(localStorage.getItem("complaints")) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

function addTextCell(row, text) {
    let cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);
}

function addStatusCell(row, status) {
    let cell = document.createElement("td");
    let statusDot = document.createElement("span");
    statusDot.className = "status-indicator";
    statusDot.setAttribute("aria-hidden", "true");

    if (status === "In Progress") {
        statusDot.classList.add("status-in-progress");
    } else if (status === "Resolved") {
        statusDot.classList.add("status-resolved");
    } else {
        statusDot.classList.add("status-pending");
    }

    cell.appendChild(statusDot);
    cell.appendChild(document.createTextNode(status));
    row.appendChild(cell);
}

function addResolutionFeedbackCell(row, complaint) {
    let cell = document.createElement("td");

    if (complaint.status !== "Resolved") {
        cell.textContent = "Available after resolution";
        row.appendChild(cell);
        return;
    }

    if (complaint.resolutionConfirmed === true) {
        cell.textContent = "Confirmed · Rating: " + complaint.rating + "/5";
        row.appendChild(cell);
        return;
    }

    if (complaint.resolutionConfirmed === false) {
        cell.textContent = "Follow-up requested";
        row.appendChild(cell);
        return;
    }

    let question = document.createElement("p");
    question.textContent = "Was this resolved?";
    cell.appendChild(question);

    let yesLabel = document.createElement("label");
    let yesRadio = document.createElement("input");
    yesRadio.type = "radio";
    yesRadio.name = "resolution-" + complaint.id;
    yesRadio.value = "yes";
    yesLabel.appendChild(yesRadio);
    yesLabel.appendChild(document.createTextNode(" Yes "));
    cell.appendChild(yesLabel);

    let noLabel = document.createElement("label");
    let noRadio = document.createElement("input");
    noRadio.type = "radio";
    noRadio.name = "resolution-" + complaint.id;
    noRadio.value = "no";
    noLabel.appendChild(noRadio);
    noLabel.appendChild(document.createTextNode(" No"));
    cell.appendChild(noLabel);

    let ratingArea = document.createElement("div");
    ratingArea.style.display = "none";

    let ratingLabel = document.createElement("label");
    ratingLabel.textContent = "Rating: ";
    let ratingSelect = document.createElement("select");
    ratingSelect.setAttribute("aria-label", "Rate the resolution from 1 to 5");

    let chooseRating = document.createElement("option");
    chooseRating.value = "";
    chooseRating.textContent = "Choose";
    ratingSelect.appendChild(chooseRating);

    for (let i = 1; i <= 5; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = i + " / 5";
        ratingSelect.appendChild(option);
    }

    ratingLabel.appendChild(ratingSelect);
    ratingArea.appendChild(ratingLabel);
    cell.appendChild(ratingArea);

    yesRadio.addEventListener("change", function () {
        ratingArea.style.display = "block";
    });

    noRadio.addEventListener("change", function () {
        ratingArea.style.display = "none";
    });

    let saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.textContent = "Save Feedback";
    saveButton.addEventListener("click", function () {
        if (!yesRadio.checked && !noRadio.checked) {
            alert("Please choose Yes or No.");
            return;
        }

        if (yesRadio.checked && ratingSelect.value === "") {
            alert("Please choose a rating from 1 to 5.");
            return;
        }

        let complaints = getComplaints();

        for (let i = 0; i < complaints.length; i++) {
            if (complaints[i].id === complaint.id) {
                complaints[i].resolutionConfirmed = yesRadio.checked;
                complaints[i].rating = yesRadio.checked ? Number(ratingSelect.value) : null;
                complaints[i].followUpRequested = noRadio.checked;
            }
        }

        localStorage.setItem("complaints", JSON.stringify(complaints));

        if (yesRadio.checked) {
            cell.textContent = "Thank you. Your rating was saved.";
        } else {
            cell.textContent = "Thanks. The admin has been asked to follow up.";
        }
    });

    cell.appendChild(saveButton);
    row.appendChild(cell);
}

function getStudentComplaints(complaints, currentUser) {
    if (currentUser === null) {
        return [];
    }

    let studentComplaints = [];

    for (let i = 0; i < complaints.length; i++) {
        if (complaints[i].studentEmail === currentUser.email) {
            studentComplaints.push(complaints[i]);
        }
    }

    return studentComplaints;
}

let complaintForm = document.getElementById("complaintForm");

if (complaintForm) {
    complaintForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let currentUser = getCurrentUser();

        if (currentUser === null) {
            alert("Please log in before submitting a complaint.");
            window.location.href = "login.html";
            return;
        }

        let complaints = getComplaints();
        let complaint = {
            id: "CC" + Date.now(),
            studentName: currentUser.name,
            studentEmail: currentUser.email,
            title: document.getElementById("title").value.trim(),
            category: document.getElementById("category").value,
            description: document.getElementById("description").value.trim(),
            location: document.getElementById("location").value.trim(),
            date: new Date().toLocaleDateString(),
            status: "Pending",
            expectedDate: ""
        };

        complaints.push(complaint);
        localStorage.setItem("complaints", JSON.stringify(complaints));

        alert("Your complaint was submitted.");
        window.location.href = "track_complaints.html";
    });
}

let trackTable = document.getElementById("trackComplaintTable");

if (trackTable) {
    let currentUser = getCurrentUser();
    let studentComplaints = getStudentComplaints(getComplaints(), currentUser);
    trackTable.innerHTML = "";

    if (currentUser === null) {
        let row = document.createElement("tr");
        let cell = document.createElement("td");
        cell.colSpan = 6;
        cell.textContent = "Please log in to view your complaints.";
        row.appendChild(cell);
        trackTable.appendChild(row);
    } else if (studentComplaints.length === 0) {
        let row = document.createElement("tr");
        let cell = document.createElement("td");
        cell.colSpan = 6;
        cell.textContent = "No complaints submitted yet.";
        row.appendChild(cell);
        trackTable.appendChild(row);
    } else {
        for (let i = 0; i < studentComplaints.length; i++) {
            let complaint = studentComplaints[i];
            let row = document.createElement("tr");
            addTextCell(row, complaint.id);
            addTextCell(row, complaint.title);
            addTextCell(row, complaint.category);
            addTextCell(row, complaint.date);
            addStatusCell(row, complaint.status);
            addTextCell(row, complaint.expectedDate || "Not set");
            trackTable.appendChild(row);
        }
    }
}

let dashboard = document.querySelector(".dashboard-container");

if (dashboard) {
    let currentUser = getCurrentUser();
    let studentComplaints = getStudentComplaints(getComplaints(), currentUser);
    let total = 0;
    let pending = 0;
    let inProgress = 0;
    let resolved = 0;

    for (let i = 0; i < studentComplaints.length; i++) {
        total++;

        if (studentComplaints[i].status === "Pending") {
            pending++;
        } else if (studentComplaints[i].status === "In Progress") {
            inProgress++;
        } else if (studentComplaints[i].status === "Resolved") {
            resolved++;
        }
    }

    document.getElementById("totalComplaints").textContent = total;
    document.getElementById("pendingComplaints").textContent = pending;
    document.getElementById("progressComplaints").textContent = inProgress;
    document.getElementById("resolvedComplaints").textContent = resolved;

    if (currentUser !== null) {
        document.querySelector(".welcome-section h1").textContent = "Welcome, " + currentUser.name + "!";
    }

    let recentTable = document.querySelector(".recent-section table");

    if (recentTable) {
        let oldRows = recentTable.querySelectorAll("tr");
        for (let i = oldRows.length - 1; i > 0; i--) {
            oldRows[i].remove();
        }

        if (studentComplaints.length === 0) {
            let emptyRow = document.createElement("tr");
            let emptyCell = document.createElement("td");
            emptyCell.colSpan = 5;
            emptyCell.textContent = "No complaints submitted yet.";
            emptyRow.appendChild(emptyCell);
            recentTable.appendChild(emptyRow);
        } else {
            let firstComplaint = Math.max(0, studentComplaints.length - 5);

            for (let i = studentComplaints.length - 1; i >= firstComplaint; i--) {
                let complaint = studentComplaints[i];
                let row = document.createElement("tr");
                addTextCell(row, complaint.id);
                addTextCell(row, complaint.title);
                addTextCell(row, complaint.category);
                addStatusCell(row, complaint.status);
                addResolutionFeedbackCell(row, complaint);
                recentTable.appendChild(row);
            }
        }
    }
}

let studentLogoutLink = document.querySelector('.nav-links a[href="index.html"]');

if (studentLogoutLink) {
    studentLogoutLink.addEventListener("click", function () {
        localStorage.removeItem("currentUser");
    });
}
