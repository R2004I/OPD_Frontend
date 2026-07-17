// Signup Handler
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = {
        name: document.getElementById("name").value,
        userName: document.getElementById("email").value,
        password: document.getElementById("password").value,
        age: document.getElementById("age").value,
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
      };

       try {
        const response = await fetch('http://localhost:8080/public/signup-user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(user)
        });

        if (response.ok) {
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
  }

  // Login Handler
  const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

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
        window.location.href = 'select-specialization.html';

      } else {
        const errorMessage = await response.text();
        alert(`Login failed: ${errorMessage}`);
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('Login failed. Please try again later.');
    }


  });
}

});