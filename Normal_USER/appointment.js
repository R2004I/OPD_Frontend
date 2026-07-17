const token = localStorage.getItem("jwtToken");
let appointmentId = null; // Store appointmentId globally

function getParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

window.onload = function () {
  const doctorId = getParam("doctorId");
  const department = getParam("department");

  document.getElementById("doctorId").value = doctorId;
  document.getElementById("department").value = department;
};

document
  .getElementById("appointmentForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    const id = document.getElementById("doctorId").value;
    const name = document.getElementById("patientName").value;
    const phoneNo = document.getElementById("patientPhoneNo").value;
    const email = document.getElementById("patientEmail").value;
    const department = document.getElementById("department").value;
    const date = new Date(document.getElementById("appointmentDate").value)
      .toISOString()
      .split("T")[0]; // Format date to YYYY-MM-DD

    const appointmentData = {
      patientName: name,
      patientPhoneNo: phoneNo,
      patientEmail: email,
      department: department,
      appointmentDate: date,
    };

    try {
      const response = await fetch(
        `http://localhost:8080/authenticated/create-new-appointment?doctorId=${id}`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token, // ✅ attach JWT
            "Content-Type": "application/json",
          },
          body: JSON.stringify(appointmentData),
        },
      );

      if (response.ok) {
        const responseData = await response.json();
        console.log(responseData);

        alert("Appointment booking in progress!");
        appointmentId = responseData.appointmentId; // Store appointmentId globally
        handlePayment(responseData.appointmentId, responseData.patientName);
      } else {
        alert("Failed to book appointment. Please try again.");
      }
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Something went wrong!");
    }
  });

async function handlePayment(appointmentId, patientName) {
  console.log(appointmentId);
  console.log(patientName);

  try {
    const response = await fetch(
      `http://localhost:8080/authenticated/payment/create-order?id=${appointmentId}`,
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token, // ✅ attach JWT
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      const responseText = await response.text();
      console.log("response is " + responseText);
      throw new Error("Failed to initiate payment");
    }

    const order = await response.json();

    const options = {
      key: "rzp_test_jv1U1hm62D57Do", // Replace with your Razorpay API Key
      amount: order.amount, // Amount in paise
      currency: order.currency,
      name: "PMS Appointment",
      description: "Test Transaction",
      order_id: order.order_id,
      handler: function (response) {
        verifyPayment(
          response.razorpay_order_id,
          response.razorpay_payment_id,
          response.razorpay_signature,
        );
        alert("Payment in Progress");
      },
      prefill: {
        name: patientName, // Customer's name
      },
      theme: {
        color: "#3399cc",
      },
    };

    // Open Razorpay in a new tab instead of embedding
    const rzp = new Razorpay(options);
    setTimeout(() => rzp.open(), 1000); // Delay to prevent blocking

    rzp.on("payment.failed", function (response) {
      alert(response.error.code);
      alert(response.error.description);
      alert(response.error.source);
      alert(response.error.step);
      alert(response.error.reason);
      alert(response.error.metadata.order_id);
      alert(response.error.metadata.payment_id);
    });
  } catch (error) {
    console.error("Error initiating payment:", error);
    alert("Payment initiation failed.");
  }
}

async function verifyPayment(order_id, payment_id, signature) {
  const paymentData = {
    razorpayOrderId: order_id,
    razorpayPaymentId: payment_id,
    razorpaySignature: signature,
  };

  try {
    const response = await fetch(
      `http://localhost:8080/authenticated/payment/capture-payment`,
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token, // ✅ attach JWT
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      },
    );

    if (response.ok) {
      const responseData = await response.json();
      const code = responseData.confirmationCode; // Assuming the backend returns a 'code' field
      await sentEmail(appointmentId);
      alert("Appointment Booked");
      window.location.href = `dashboard.html?code=${encodeURIComponent(code)}`;
    } else {
      alert("Payment verification failed! Please try again.");
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    alert("Something went wrong. Please try again.");
  }
}

async function sentEmail(appointmentId) {
  try {
    const response = await fetch(
      `http://localhost:8080/authenticated/send-confirmation-email/${appointmentId}`,
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token, // ✅ attach JWT
          "Content-Type": "application/json",
        },
      },
    );
  } catch (error) {
    console.error("Error sending email:", error);
  }
}
