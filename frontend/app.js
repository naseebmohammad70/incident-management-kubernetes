const API_URL = "";

async function loadIncidents() {

    const response = await fetch(
        `${API_URL}/api/incidents`
    );

    const incidents = await response.json();

    document.getElementById("total").innerText =
        incidents.length;

    document.getElementById("open").innerText =
        incidents.filter(i => i.status === "OPEN").length;

    document.getElementById("critical").innerText =
        incidents.filter(i => i.severity === "CRITICAL").length;

    const table =
        document.getElementById("incidentTable");

    table.innerHTML = "";

    incidents.forEach(incident => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${incident.title}</td>
            <td>${incident.severity}</td>
            <td>${incident.service}</td>
            <td>${incident.status}</td>
        `;

        table.appendChild(row);
    });
}


async function createIncident() {

    const title =
        document.getElementById("title").value;

    const severity =
        document.getElementById("severity").value;

    const service =
        document.getElementById("service").value;

    const description =
        document.getElementById("description").value;


    const response = await fetch(
        `${API_URL}/api/incidents`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                severity,
                service,
                description
            })
        }
    );

    if (response.ok) {

        alert("Incident created successfully!");

        document.getElementById("title").value = "";
        document.getElementById("service").value = "";
        document.getElementById("description").value = "";

        loadIncidents();

    } else {

        alert("Failed to create incident");

    }
}


loadIncidents();