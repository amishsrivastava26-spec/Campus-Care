# CampusCare

CampusCare is a front-end college complaint management system. Students can submit complaints and follow their progress, while administrators can review complaints, update statuses, and provide an expected resolution date.

## Features

### Student portal

- Register and log in as a student.
- Submit a complaint with a title, category, description, and location.
- Track complaint status and expected resolution date.
- View complaint totals by status on the student dashboard.
- Confirm whether a resolved complaint is complete and submit a 1–5 rating, or request follow-up.

### Admin portal

- Sign in through the Admin Login link on the home page.
- Review complaints and search or filter by title, ID, category, and status.
- Change a complaint status to Pending, In Progress, or Resolved.
- Set an expected resolution date.
- Review student resolution feedback and ratings.

## Getting started

CampusCare uses plain HTML, CSS, and JavaScript. It has no package installation or build step.

1. Open a terminal in the project folder.
2. Start a local web server:

   ```powershell
   py -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in your browser.
4. Register a student account, sign in, and submit a complaint.
5. Open **Admin Login** from the home page to review it.

The demo admin credentials are:

- **Email:** `admin@campuscare.edu`
- **Password:** `CampusCareAdmin2026`

Stop the local server with `Ctrl+C` in the terminal.

## Project structure

```text
CampusCare/
├── index.html              # Home page and portal links
├── login.html              # Student login
├── register.html           # Student registration
├── student_dashboard.html  # Student overview and feedback
├── submit_complaint.html   # Complaint submission form
├── track_complaints.html   # Student complaint tracking
├── admin_login.html        # Demo administrator login
├── admin_dashboard.html    # Complaint review and management
├── css/
│   └── style.css           # Shared page styling
└── js/
    ├── auth.js             # Student registration and login
    ├── complaint.js        # Submission and student views
    ├── admin-login.js      # Demo administrator sign-in
    └── admin.js            # Admin complaint management
```

## Data storage and security

This is a browser-only prototype. Student accounts and complaints are stored in the browser's `localStorage`; there is no server or shared database. Data is available only in the same browser and site origin where it was entered. For example, the student and admin workflows can share data when used in separate tabs at `http://localhost:8000`.

The demo admin credentials and login checks are part of the front-end code, and student passwords are stored in browser storage. This setup is for demonstration only. Do not use real passwords or sensitive personal information. A production deployment needs server-side authentication, protected admin access, and a shared database.
