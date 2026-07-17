document.getElementById("staff-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const user = {
        name: document.getElementById("name").value,
        userName: document.getElementById("email").value,
        password: document.getElementById("password").value,
        age: document.getElementById("age").value,
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
    };

    try {
        const response = await fetch('http://localhost:8080/admin/signup-user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        if (response.ok) {
            sessionStorage.setItem('email', email);
            sessionStorage.setItem('password', password);
            const message = await response.text();
            alert(message); // Show success message
            window.location.href = 'login.html'
        } else {
            const errorMessage = await response.text();
            alert(`Registration Failed: ${errorMessage}`); // Show error message
        }
    } catch (error) {
        console.error('Error during registration:', error);
        alert('Registration failed. Please try again later.');
    }
    
});    