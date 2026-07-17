const token = sessionStorage.getItem("jwtToken");
if (token === null) {
  alert("Please log in first.");
  window.location.href = "login.html"; // Redirect to login page if not logged in
}

// Display staff name dynamically
document.addEventListener("DOMContentLoaded", function () {
  const staffName = sessionStorage.getItem("staffName") || "Staff Member";
  document.getElementById("staffName").textContent = staffName;
});

// Redirect to verification page
function verifyAppointmentPage() {
  window.location.href = "/staff-qr-scanner.html";
}

// View Appointments
function viewAppointments() {
  window.location.href = "/recentAppointment.html";
}

// View Patients
function viewPatients() {
  window.location.href = "/patients.html";
}

// View Reports
function viewReports() {
  window.location.href = "/reports.html";
}

// Logout Function
function logOut() {
  sessionStorage.clear();
  window.location.href = "/login.html";
}

function logIn() {
  if (token) {
    alert("You are already logged in.");
    return;
  }
  window.location.href = "/login.html";
}
