"use strict";

/* ==========================================================
                    CONFIGURATION
========================================================== */

const API_BASE_URL = "http://localhost:8080";
let processingScan = false;
const successAudio = new Audio("assets/audio/success.mp3");
/* ==========================================================
                    DOM ELEMENTS
========================================================== */

const startScannerBtn = document.getElementById("startScannerBtn");
const stopScannerBtn = document.getElementById("stopScannerBtn");

const loadingState = document.getElementById("loadingState");
const resultCard = document.getElementById("resultCard");
const errorCard = document.getElementById("errorCard");

const errorMessage = document.getElementById("errorMessage");

const patientName = document.getElementById("patientName");
const patientEmail = document.getElementById("patientEmail");
const patientPhone = document.getElementById("patientPhone");
const department = document.getElementById("department");
const doctorName = document.getElementById("doctorName");
const appointmentStatus = document.getElementById("appointmentStatus");

const scanNextBtn = document.getElementById("scanNextBtn");
const retryBtn = document.getElementById("retryBtn");

/* ==========================================================
                    APPLICATION STATE
========================================================== */

let html5QrCode = null;
let scannerRunning = false;

/* ==========================================================
                    INITIALIZATION
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  html5QrCode = new Html5Qrcode("reader");

  registerEvents();
});

/* ==========================================================
                    EVENT LISTENERS
========================================================== */

function registerEvents() {
  startScannerBtn.addEventListener("click", startScanner);

  stopScannerBtn.addEventListener("click", stopScanner);

  scanNextBtn.addEventListener("click", scanNextPatient);

  retryBtn.addEventListener("click", scanNextPatient);
}

/* ==========================================================
                    START SCANNER
========================================================== */

async function startScanner() {
  if (scannerRunning) {
    return;
  }

  try {
    hideAllCards();

    await html5QrCode.start(
      {
        facingMode: "environment",
      },

      {
        fps: 10,
        qrbox: {
          width: 250,
          height: 250,
        },
      },

      onScanSuccess,

      onScanFailure,
    );

    scannerRunning = true;
  } catch (error) {
    console.error(error);

    showError("Unable to access camera.");
  }
}

/* ==========================================================
                    STOP SCANNER
========================================================== */

async function stopScanner() {
  if (!scannerRunning) {
    return;
  }

  try {
    await html5QrCode.stop();

    scannerRunning = false;
  } catch (error) {
    console.error(error);
  }
}

/* ==========================================================
                    QR CALLBACKS
========================================================== */

async function onScanSuccess(decodedText) {
  if (processingScan) {
    return;
  }

  processingScan = true;

  await stopScanner();

  try {
    const qrData = JSON.parse(decodedText);

    await verifyAppointment(qrData);
  } catch (error) {
    console.error(error);

    showError("Invalid QR Code");
  } finally {
    processingScan = false;
  }
}

async function verifyAppointment(qrData) {
  loadingState.classList.remove("hidden");

  try {
    const token = sessionStorage.getItem("jwtToken");

    const response = await fetch(
      `${API_BASE_URL}/staff/verify/appointment`,

      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: "Bearer " + token,
        },

        body: JSON.stringify(qrData),
      },
    );

    loadingState.classList.add("hidden");

    if (!response.ok) {
      const error = await response.json();

      showError(error.message);

      return;
    }

    const data = await response.json();

    showVerificationResult(data);
  } catch (error) {
    loadingState.classList.add("hidden");

    console.error(error);

    showError("Unable to connect to server.");
  }
}

function onScanFailure(error) {
  // Ignore continuous scan errors
}

/* ==========================================================
                    UTILITIES
========================================================== */

function hideAllCards() {
  loadingState.classList.add("hidden");

  resultCard.classList.add("hidden");

  errorCard.classList.add("hidden");
}

function showError(message) {
  errorMessage.textContent = message;

  errorCard.classList.remove("hidden");
}

function showVerificationResult(data) {
  patientName.textContent = data.patientName;
  patientEmail.textContent = data.patientEmail;
  patientPhone.textContent = data.patientPhone;
  department.textContent = data.department;
  doctorName.textContent = data.doctorName;
  appointmentStatus.textContent = data.status;

  resultCard.classList.remove("hidden");
  successAudio.play();
  resultCard.classList.add("success-animation");
}

function scanNextPatient() {
  hideAllCards();

  startScanner();
}
