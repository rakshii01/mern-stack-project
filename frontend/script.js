const form = document.getElementById("patientForm");
const patientList = document.getElementById("patientList");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const patient = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        disease: document.getElementById("disease").value
    };

    await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(patient)
    });

    loadPatients();
    form.reset();
});

async function loadPatients() {
    const res = await fetch("http://localhost:5000/api/patients");
    const data = await res.json();

    patientList.innerHTML = "";

    data.forEach(patient => {
        const li = document.createElement("li");
        li.textContent = `${patient.name} - ${patient.age} - ${patient.disease}`;
        patientList.appendChild(li);
    });
}

loadPatients();
