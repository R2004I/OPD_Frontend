const token = localStorage.getItem("jwtToken");


function getSpecializationFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('code');
}

async function fetchDetails() {
    const confirmCode = getSpecializationFromURL();

    try {
        const response = await fetch(`http://localhost:8080/authenticated/details?code=${encodeURIComponent(confirmCode)}`, {
          method: "GET",
          headers: {
           "Authorization": "Bearer " + token, // ✅ attach JWT
           "Content-Type": "application/json",
           },
        });
        const appointmentDetails = await response.json();

        displayPatient(appointmentDetails);
        displayDoctors(appointmentDetails.doctor);
        displayPayment(appointmentDetails.payment);

    } catch (error) {
        console.error("Error fetching appointment details:", error);
    }
}

function displayPatient(patientDetails) {
    document.getElementById("patientName").innerText = patientDetails.patientName;
    document.getElementById("patientPhone").innerText = patientDetails.patientPhoneNo;
    document.getElementById("patientEmail").innerText = patientDetails.patientEmail;
    document.getElementById("department").innerText = patientDetails.department;
    document.getElementById("appointmentDate").innerText = patientDetails.appointmentDate;
}

function displayDoctors(doctorDetails) {
    document.getElementById("doctorName").innerText = doctorDetails.name;
    document.getElementById("specialization").innerText = doctorDetails.specialization;
    document.getElementById("degree").innerText = doctorDetails.degree;
    document.getElementById("experience").innerText = doctorDetails.experience + " years";
    document.getElementById("fees").innerText = doctorDetails.fees + " ₹";
}

function displayPayment(paymentDetails) {
    if (paymentDetails) {
        document.getElementById("paymentStatus").innerText = paymentDetails.status;
        document.getElementById("amount").innerText = paymentDetails.amount + " ₹";
        document.getElementById("transactionId").innerText = paymentDetails.paymentId;
    } else {
        document.getElementById("paymentStatus").innerText = "Pending";
        document.getElementById("amount").innerText = "-";
        document.getElementById("transactionId").innerText = "-";
    }
}

// Call the fetch function when the page loads
window.onload = fetchDetails;
