document.addEventListener("DOMContentLoaded", function () {
    const tableBody = document.getElementById("patientTableBody");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageInfo = document.getElementById("pageInfo");

    let currentPage = 0;
    const pageSize = 5; // Display 5 patients per page

     const token = localStorage.getItem("jwtToken");

    async function fetchPatients(page) {
        try {
            const response = await fetch(`http://localhost:8080/admin/all/patient?size=${pageSize}&page=${page}`,
                {
                    method: "GET",
                    headers: {
                    "Authorization": "Bearer " + token, // ✅ attach JWT
                    }
                });
            if (!response.ok) {
                throw new Error("Failed to fetch patients");
            }

            const data = await response.json();
            console.log(data);

            // Clear existing table data
            tableBody.innerHTML = "";

            // Populate table with new data
            data.content.forEach(patient => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${patient.id}</td>
                    <td>${patient.name}</td>
                    <td>${patient.email}</td>
                    <td>${patient.phone}</td>
                    <td>${patient.doctor}</td>
                    <td>${patient.department}</td>
                `;
                tableBody.appendChild(row);
            });

            // Update pagination controls
            pageInfo.textContent = `Page ${data.pageable.pageNumber + 1} of ${data.totalPages}`;
            prevBtn.disabled = data.pageable.pageNumber === 0;
            nextBtn.disabled = data.pageable.pageNumber + 1 >= data.totalPages;
        } catch (error) {
            console.error(error);
            alert("Error loading patient data");
        }
    }

    // Event Listeners for Pagination
    prevBtn.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            fetchPatients(currentPage);
        }
    });

    nextBtn.addEventListener("click", () => {
        currentPage++;
        fetchPatients(currentPage);
    });

    // Initial fetch
    fetchPatients(currentPage);
});
