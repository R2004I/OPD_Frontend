document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

     const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const user = {
      userName: email,
      password: password,
    };

    try {
      const response = await fetch('http://localhost:8080/public/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      });

      if (response.ok) {
        const data = await response.json(); 
        const token = data.token;
        localStorage.setItem("jwtToken", token);
        console.log(token);
        
        alert('Login successful');
        window.location.href = 'admin-dashboard.html'; // Redirect to dashboard

      } else {
        const errorMessage = await response.text();
        alert(`Login failed: ${errorMessage}`);
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('Login failed. Please try again later.');
    }

});
