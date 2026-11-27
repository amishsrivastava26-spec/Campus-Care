// This file displays complaints and lets the admin update their status.

let signedInUser = JSON.parse(localStorage.getItem("currentUser"));

if (signedInUser === null || signedInUser.role !== "admin") {
    window.location.href = "admin_login.html";
}

function getComplaints() {
    return JSON.parse(localStorage.getItem("complaints")) || [];
}

function saveComplaints(complaints) {
    localStorage.setItem("complaints", JSON.stringify(complaints));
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

function updateAdminCounts(complaints) {
    let pending = 0;
    let inProgress = 0;
    let resolved = 0;

    for (let i = 0; i < complaints.length; i++) {
        if (complaints[i].status === "Pending") {
            pending++;
        } else if (complaints[i].status === "In Progress") {
            inProgress++;
        } else if (complaints[i].status === "Resolved") {
            resolved++;
        }
    }

    document.getElementById("adminTotal").textContent = complaints.length;
    document.getElementById("adminPending").textContent = pending;
    document.getElementById("adminProgress").textContent = inProgress;
    document.getElementById("adminResolved").textContent = resolved;
}

function displayComplaints() {
    let complaints = getComplaints();
    let tableBody = document.getElementById("complaintTable");
    let searchText = document.getElementById("searchComplaint").value.toLowerCase();
    let categoryFilter = document.getElementById("filterCategory").value;
    let statusFilter = document.getElementById("filterStatus").value;
    let visibleComplaints = [];

    updateAdminCounts(complaints);

    for (let i = 0; i < complaints.length; i++) {
        let complaint = complaints[i];
        let matchesSearch = complaint.id.toLowerCase().includes(searchText) || complaint.title.toLowerCase().includes(searchText);
        let matchesCategory = categoryFilter === "" || complaint.category === categoryFilter;
        let matchesStatus = statusFilter === "" || complaint.status === statusFilter;

        if (matchesSearch && matchesCategory && matchesStatus) {
            visibleComplaints.push(complaint);
        }
    }

    tableBody.innerHTML = "";

    if (visibleComplaints.length === 0) {
        let row = document.createElement("tr");
        let cell = document.createElement("td");
        cell.colSpan = 9;
        cell.textContent = "No complaints match your search.";
        row.appendChild(cell);
        tableBody.appendChild(row);
        return;
    }

    for (let i = 0; i < visibleComplaints.length; i++) {
        let complaint = visibleComplaints[i];
        let row = document.createElement("tr");
        addTextCell(row, complaint.id);
        addTextCell(row, complaint.studentName);
        addTextCell(row, complaint.title);
        addTextCell(row, complaint.category);
        addTextCell(row, complaint.date);
        addStatusCell(row, complaint.status);

        let expectedDateCell = document.createElement("td");
        let expectedDateInput = document.createElement("input");
        expectedDateInput.type = "date";
        expectedDateInput.value = complaint.expectedDate || "";
        expectedDateInput.setAttribute("aria-label", "Expected resolution date for " + complaint.id);
        expectedDateInput.addEventListener("change", function () {
            let allComplaints = getComplaints();

            for (let j = 0; j < allComplaints.length; j++) {
                if (allComplaints[j].id === complaint.id) {
                    allComplaints[j].expectedDate = expectedDateInput.value;
                }
            }

            saveComplaints(allComplaints);
            displayComplaints();
        });

        expectedDateCell.appendChild(expectedDateInput);
        row.appendChild(expectedDateCell);

        let feedbackText = "Waiting for student";

        if (complaint.resolutionConfirmed === true) {
            feedbackText = "Confirmed · Rating: " + complaint.rating + "/5";
        } else if (complaint.resolutionConfirmed === false) {
            feedbackText = "Follow-up requested";
        }

        addTextCell(row, feedbackText);

        let actionCell = document.createElement("td");
        let statusSelect = document.createElement("select");
        let statuses = ["Pending", "In Progress", "Resolved"];

        for (let j = 0; j < statuses.length; j++) {
            let option = document.createElement("option");
            option.value = statuses[j];
            option.textContent = statuses[j];
            statusSelect.appendChild(option);
        }

        statusSelect.value = complaint.status;
        statusSelect.addEventListener("change", function () {
            let allComplaints = getComplaints();

            for (let j = 0; j < allComplaints.length; j++) {
                if (allComplaints[j].id === complaint.id) {
                    allComplaints[j].status = statusSelect.value;
                }
            }

            saveComplaints(allComplaints);
            displayComplaints();
        });

        actionCell.appendChild(statusSelect);
        row.appendChild(actionCell);
        tableBody.appendChild(row);
    }
}

document.getElementById("searchComplaint").addEventListener("input", displayComplaints);
document.getElementById("filterCategory").addEventListener("change", displayComplaints);
document.getElementById("filterStatus").addEventListener("change", displayComplaints);

displayComplaints();

window.addEventListener("storage", function (event) {
    if (event.key === "complaints") {
        displayComplaints();
    }
});

let adminLogoutLink = document.querySelector('.nav-links a[href="index.html"]');

if (adminLogoutLink) {
    adminLogoutLink.addEventListener("click", function () {
        localStorage.removeItem("currentUser");
    });
}
