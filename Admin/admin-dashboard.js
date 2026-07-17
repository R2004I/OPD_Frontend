let currentPage = 0;
const pageSize = 5;
let totalPages = 1; // Will be updated after first fetch

document.addEventListener("DOMContentLoaded", () => {
  loadDashboardData();

  document.getElementById("prevPage").addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage--;
      fetchAppointments(currentPage);
    }
  });

  document.getElementById("nextPage").addEventListener("click", () => {
    if (currentPage < totalPages - 1) {
      currentPage++;
      fetchAppointments(currentPage);
    }
  });
});

function loadDashboardData() {
  fetchAppointments(currentPage);
  fetchSummary();
}

async function fetchAppointments(page) {
  const token = localStorage.getItem("jwtToken");

  try {
    const response = await fetch(
      `http://localhost:8080/admin/appointment/all?size=${pageSize}&page=${page}`,
      {
        method: "GET",
        headers: {
          Authorization: "Bearer " + token, // ✅ attach JWT
          "Content-Type": "application/json",
        },
      },
    );

    const data = await response.json();
    totalPages = data.totalPages;

    const tableBody = document.getElementById("appointmentsTable");
    tableBody.innerHTML = "";

    data.content.forEach((appointment) => {
      const appointmentDate = new Date(
        appointment.appointmentDate[0],
        appointment.appointmentDate[1] - 1,
        appointment.appointmentDate[2],
      );

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${appointment.patientName}</td>
        <td>${appointment.doctor?.name || "N/A"}</td>
        <td>${appointment.department}</td>
        <td>${appointmentDate.toLocaleDateString()}</td>
        <td>${appointment.status}</td>
      `;
      tableBody.appendChild(row);
    });

    // Update pagination
    document.getElementById("pageInfo").textContent = `Page ${page + 1}`;
    document.getElementById("prevPage").disabled = page === 0;
    document.getElementById("nextPage").disabled = page >= totalPages - 1;
  } catch (error) {
    alert("Error fetching appointments: " + error.message);
  }
}

async function fetchSummary() {
  const token = localStorage.getItem("jwtToken");
  console.log(token);

  try {
    const response = await fetch(
      "http://localhost:8080/admin/api/get/live/data",
      {
        method: "GET",
        headers: {
          Authorization: "Bearer " + token, // ✅ attach JWT
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    displaySummary(data);
    console.log("Summary data fetched successfully:", data);
  } catch (error) {
    console.log("Error fetching summary data:", error);
  }
}

function displaySummary(data) {
  document.getElementById("totalAppointments").textContent =
    data.totalAppointment;
  document.getElementById("totalDoctors").textContent = data.totalDoctor;
  document.getElementById("totalPatients").textContent = data.totalPatient;
  document.getElementById("totalPayments").textContent = data.totalPayment;
}
