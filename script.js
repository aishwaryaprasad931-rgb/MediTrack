
// MediTrack - Main JavaScript

let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
let healthRecords = JSON.parse(localStorage.getItem("healthRecords")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

document.getElementById("today").textContent = today;

const todayISO = new Date().toLocaleDateString("en-CA");

// Save data to local storage
function saveData() {
    localStorage.setItem("medicines", JSON.stringify(medicines));
    localStorage.setItem("healthRecords", JSON.stringify(healthRecords));
    localStorage.setItem("appointments", JSON.stringify(appointments));
}

// Reusable element creator
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Create record card
function createCard(title, details, id, deleteFunction, statusText = "") {
    const card = createElement("div", "record-card", "");

    const info = document.createElement("div");

    info.appendChild(createElement("h4", "", title));
    info.appendChild(createElement("p", "", details));

    card.appendChild(info);

    if (statusText) {
        card.appendChild(createElement("span", "status", statusText));
    }

    const deleteBtn = createElement("button", "delete-btn", "Delete");

    deleteBtn.addEventListener("click", () => {
        deleteFunction(id);
    });

    card.appendChild(deleteBtn);

    return card;
}

// Render medicines
function renderMedicines() {
    const list = document.getElementById("medicineList");
    list.innerHTML = "";

    if (medicines.length === 0) {
        list.appendChild(createElement("p", "empty",
            "No medicines added yet."));
    }

    medicines.forEach(med => {
        const details = `${med.dosage} • ${med.time} • Date: ${med.date}`;

        list.appendChild(createCard(
            med.name,
            details,
            med.id,
            deleteMedicine,
            "Reminder saved"
        ));
    });

    document.getElementById("medicineCount").textContent =
        medicines.length;

    document.getElementById("reminderCount").textContent =
        medicines.filter(m => m.date === todayISO).length;
}

// Add medicine
document.getElementById("medicineForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const medicine = {
        id: Date.now(),
        name: document.getElementById("medName").value.trim(),
        dosage: document.getElementById("dosage").value.trim(),
        time: document.getElementById("medTime").value,
        date: document.getElementById("medDate").value
    };

    medicines.push(medicine);

    saveData();
    renderMedicines();

    this.reset();
});

// Delete medicine
function deleteMedicine(id) {
    medicines = medicines.filter(m => m.id !== id);
    saveData();
    renderMedicines();
}

// Render health records
function renderHealthRecords() {
    const list = document.getElementById("healthList");
    list.innerHTML = "";

    if (healthRecords.length === 0) {
        list.appendChild(createElement("p", "empty",
            "No health records available."));
    }

    healthRecords.forEach(record => {
        list.appendChild(createCard(
            record.type,
            `${record.value} ${record.unit} • ${record.date}`,
            record.id,
            deleteHealthRecord
        ));
    });

    document.getElementById("recordCount").textContent =
        healthRecords.length;
}

// Add health record
document.getElementById("healthForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const record = {
        id: Date.now(),
        type: document.getElementById("healthType").value,
        value: document.getElementById("healthValue").value.trim(),
        unit: document.getElementById("healthUnit").value.trim(),
        date: document.getElementById("healthDate").value
    };

    healthRecords.push(record);

    saveData();
    renderHealthRecords();

    this.reset();
});

// Delete health record
function deleteHealthRecord(id) {
    healthRecords = healthRecords.filter(r => r.id !== id);
    saveData();
    renderHealthRecords();
}

// Render appointments
function renderAppointments() {
    const list = document.getElementById("appointmentList");
    list.innerHTML = "";

    if (appointments.length === 0) {
        list.appendChild(createElement("p", "empty",
            "No appointments scheduled."));
    }

    appointments.forEach(app => {
        const details =
            `${app.hospital} • ${app.date} • ${app.time}`;

        list.appendChild(createCard(
            app.doctor,
            details,
            app.id,
            deleteAppointment,
            "Scheduled"
        ));
    });

    document.getElementById("appointmentCount").textContent =
        appointments.length;
}

// Add appointment
document.getElementById("appointmentForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    const appointment = {
        id: Date.now(),
        doctor: document.getElementById("doctorName").value.trim(),
        hospital: document.getElementById("hospital").value.trim(),
        date: document.getElementById("appointmentDate").value,
        time: document.getElementById("appointmentTime").value
    };

    appointments.push(appointment);

    saveData();
    renderAppointments();

    this.reset();
});

// Delete appointment
function deleteAppointment(id) {
    appointments = appointments.filter(a => a.id !== id);
    saveData();
    renderAppointments();
}

// Initial dashboard loading
function initializeApp() {
    renderMedicines();
    renderHealthRecords();
    renderAppointments();
}

initializeApp();
