

const patientNameInput = document.getElementById("patientName");
const codeInput = document.getElementById("code");
const resultDiv = document.getElementById("result");

async function verifyCode() {
    const token = sessionStorage.getItem("jwtToken"); // ✅ get JWT from sessionStorage

    // Clear any previous result message
    resultDiv.textContent = "";
    resultDiv.className = "";

    // Validate inputs
    if (!patientNameInput.value.trim() || !codeInput.value.trim()) {
        resultDiv.textContent = "Please enter both Patient's Name and Code.";
        resultDiv.className = "invalid";
        return;
    }

    try {
        // Build URL safely by encoding parameters
        const url = `http://localhost:8080/staff/verify?name=${encodeURIComponent(patientNameInput.value)}&code=${encodeURIComponent(codeInput.value)}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                "Authorization": "Bearer " + token, // ✅ attach JWT
            },
        });

        if (!response.ok) {
            throw new Error("No details found or invalid confirmation code.");
        }

        const appointmentDetails = await response.json();

        // ✅ Show success message in UI
        resultDiv.textContent = "✅ Appointment verification successful!";
        resultDiv.className = "valid";

        // Display details in console or other UI sections if needed
        console.log("Verified Appointment Details:", appointmentDetails);

    } catch (error) {
        console.error("Error fetching appointment details:", error);

        // ❌ Show error message in UI
        resultDiv.textContent = "❌ No details found or an error occurred while verifying the appointment.";
        resultDiv.className = "invalid";
    }
}
