
let currentPage = 0;
const pageSize = 5;

function getSpecializationFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('specialization');
}


async function fetchDoctors(page) {
    const specialization = getSpecializationFromURL();
    console.log(specialization);
    
    try {
        const response = await fetch(`http://localhost:8080/public/doctors?specialization=${specialization}&page=${page}&size=${pageSize}`);
        const data = await response.json();
        console.log(data.content);
        
        displayDoctor(data.content);
        updatePagination(data);
    } catch(error) {
        console.error("Error fetching doctors data:", error);
    }
}

function displayDoctor(doctors) {
    const doctorList = document.getElementById("doctors_list");
    doctorList.innerHTML = doctors.map(doctor => `
        <div class="doctor-card">
        <img id="doctor-image-${doctor.id}" class="doctor-image" alt="Loading..." />
        <div class="doctor-info">
                <h2>${doctor.name}</h2>
                <p><strong>Degree:</strong> ${doctor.degree}</p>
                <p><strong>Specialization:</strong> ${doctor.specialization}
                <p><strong>Experience:</strong> ${doctor.experience}</p>
                <p><strong>Fees:</strong> ${doctor.fees ? doctor.fees : "N/A"}</p>
        </div>
        <button class="btn select-doctor" onclick="selectDoctor(${doctor.id})">Select Doctor</button>
    `).join('');

    doctors.forEach(doctor => fetchDoctorImage(doctor.id));
}

function selectDoctor(doctorId) {
    const specialization = getSpecializationFromURL();
    window.location.href = `appointment.html?doctorId=${doctorId}&department=${encodeURIComponent(specialization)}`;
}

  
async function fetchDoctorImage(doctorId) {
    try {
        const imageElement = document.getElementById(`doctor-image-${doctorId}`);
        const response = await fetch(`http://localhost:8080/public/image?id=${doctorId}`);
        if (response.ok) {
            const blob = await response.blob();
            const imageUrl = URL.createObjectURL(blob);
            imageElement.src = imageUrl;
        } else {
            imageElement.src = "/Images/placeholder.jpg"; 
        }
    } catch(error) {
        console.error(`Error loading image for doctor ${doctorId}:`, error);
     }
 }


 function updatePagination(data) {
   if (!data.page) return; // Ensure 'page' object exists before accessing properties

    document.getElementById('page-info').innerText = `Page ${data.page.number + 1} of ${data.page.totalPages}`;
    document.getElementById('prev').disabled = data.page.number === 0;
    document.getElementById('next').disabled = data.page.number + 1 >= data.page.totalPages;
}

document.getElementById('prev').addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        fetchDoctors(currentPage);
    }
});

document.getElementById('next').addEventListener('click', () => {
    currentPage++;
    fetchDoctors(currentPage);
});

// Load first page on startup
window.onload = () => fetchDoctors(currentPage);