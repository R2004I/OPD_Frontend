
document.getElementById("doctor-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    
    const doctorSpe = document.getElementById("doctor-specialization").value;
    const doctName = document.getElementById("doctor-name").value;
    const doctDegree = document.getElementById("doctor-degree").value;
    const doctExperience = parseInt(document.getElementById("doctor-experience").value);
    const doctFees = parseInt(document.getElementById("doctor-fees").value);
    const imageFile = document.getElementById("doctor-image").files[0];


    if (!doctorSpe || !doctName || !doctDegree || !doctExperience || !doctFees) {
        alert("Please fill in all fields.");
        return;
    }
    const doctorData = JSON.stringify({
         specialization : doctorSpe,
         name : doctName,
         degree: doctDegree,
         experience: doctExperience,
         fees: doctFees,
    });

    const formData = new FormData();
    formData.append("doctorData", doctorData);
    formData.append("image", imageFile);

    const token = localStorage.getItem("jwtToken");

        try {
        const response = await fetch('http://localhost:8080/admin/register-new-doctor',{
            method: 'POST',
             headers: {
             "Authorization": "Bearer " + token, // ✅ attach JWT
              },
            body: formData
        });

      if (response.ok) {
        const responseData = await response.json();
        alert("Doctor added successfully");
        window.location.href = "admin-dashboard.html";  // Optional success page
        } else {
            alert("Failed to add doctor. Please try again.");
        }
    } catch (error) {
        console.error("Error while adding new doctor:", error);
        alert("Something went wrong!");
    }
 
});