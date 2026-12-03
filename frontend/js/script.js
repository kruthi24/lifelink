// LifeLink JavaScript

console.log("Welcome to LifeLink!");

// =====================================
// 1. DONOR REGISTRATION
// =====================================

const donorForm = document.getElementById("donorForm");

if (donorForm) {
    donorForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = new URLSearchParams();

        formData.append("name",
            document.getElementById("name").value.trim());

        formData.append("age",
            document.getElementById("age").value);

        formData.append("bloodGroup",
            document.getElementById("bloodGroup").value);

        formData.append("city",
            document.getElementById("city").value.trim());

        formData.append("phone",
            document.getElementById("phone").value.trim());

        const message = document.getElementById("message");
        message.textContent = "Registering...";

        try {
            const response = await fetch(
                "http://localhost:8080/api/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: formData.toString()
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Registration failed");
            }

            message.textContent = result.message;
            donorForm.reset();

        } catch (error) {
            message.textContent =
                "Registration failed: " + error.message;

            console.error(error);
        }
    });
}


// =====================================
// 2. SEARCH DONORS
// =====================================

const searchForm = document.getElementById("searchForm");

if (searchForm) {
    searchForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const group = document.getElementById("searchGroup").value;
        const city = document.getElementById("searchCity").value.trim();

        const output = document.getElementById("donorResults");

        output.textContent = "Searching donors...";

        try {
            const url =
                "http://localhost:8080/api/donors?bloodGroup="
                + encodeURIComponent(group)
                + "&city="
                + encodeURIComponent(city);

            const response = await fetch(url);
            const results = await response.json();

            if (!response.ok) {
                throw new Error(
                    results.message || "Unable to search donors"
                );
            }

            if (results.length === 0) {
                output.textContent = "No donors found!";
                return;
            }

            // Display donors in table format

            output.innerHTML = `
                <h2>Available Blood Donors</h2>

                <table>
                    <tr>
                        <th>Name</th>
                        <th>Blood Group</th>
                        <th>City</th>
                    </tr>

                    ${results.map(function(donor) {
                        return `
                            <tr>
                                <td>${donor.name}</td>
                                <td>${donor.bloodGroup}</td>
                                <td>${donor.city}</td>
                            </tr>
                        `;
                    }).join("")}
                </table>
            `;

        } catch (error) {
            output.textContent =
                "Search failed: " + error.message;

            console.error(error);
        }
    });
}


// =====================================
// 3. BLOOD REQUEST FORM
// =====================================

const requestForm = document.getElementById("requestForm");

if (requestForm) {
    requestForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const formData = new URLSearchParams();

        formData.append("patientName",
            document.getElementById("patientName").value.trim());

        formData.append("requiredGroup",
            document.getElementById("requiredGroup").value);

        formData.append("hospital",
            document.getElementById("hospital").value.trim());

        formData.append("city",
            document.getElementById("requestCity").value.trim());

        formData.append("contact",
            document.getElementById("requestPhone").value.trim());

        formData.append("details",
            document.getElementById("details").value.trim());

        const message = document.getElementById("requestMessage");

        message.textContent = "Submitting request...";

        try {
            const response = await fetch(
                "http://localhost:8080/api/request",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: formData.toString()
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Request failed"
                );
            }

            message.textContent = result.message;
            requestForm.reset();

        } catch (error) {
            message.textContent =
                "Request failed: " + error.message;

            console.error(error);
        }
    });
}


// =====================================
// 4. ADMIN DASHBOARD - VIEW DONORS
// =====================================

async function showDonors() {
    const output = document.getElementById("adminResults");

    output.innerHTML = "Loading donors...";

    try {
        const response = await fetch(
            "http://localhost:8080/api/admin/donors"
        );

        const donors = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load donors");
        }

        if (donors.length === 0) {
            output.textContent = "No donors registered yet.";
            return;
        }

        output.innerHTML = `
            <h2>Registered Donors</h2>

            <table>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Blood Group</th>
                    <th>City</th>
                </tr>

                ${donors.map(donor => `
                    <tr>
                        <td>${donor.id}</td>
                        <td>${donor.name}</td>
                        <td>${donor.age}</td>
                        <td>${donor.bloodGroup}</td>
                        <td>${donor.city}</td>
                    </tr>
                `).join("")}
            </table>
        `;

    } catch (error) {
        output.textContent = "Error: " + error.message;
        console.error(error);
    }
}


// =====================================
// 5. ADMIN DASHBOARD - VIEW REQUESTS
// =====================================

async function showRequests() {
    const output = document.getElementById("adminResults");

    output.innerHTML = "Loading requests...";

    try {
        const response = await fetch(
            "http://localhost:8080/api/admin/requests"
        );

        const requests = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load requests");
        }

        if (requests.length === 0) {
            output.textContent = "No blood requests found.";
            return;
        }

        output.innerHTML = `
            <h2>Blood Request Records</h2>

            <table>
                <tr>
                    <th>Blood Group</th>
                    <th>Hospital</th>
                    <th>City</th>
                </tr>

                ${requests.map(request => `
                    <tr>
                        <td>${request.bloodGroup}</td>
                        <td>${request.hospital}</td>
                        <td>${request.city}</td>
                    </tr>
                `).join("")}
            </table>
        `;

    } catch (error) {
        output.textContent = "Error: " + error.message;
        console.error(error);
    }
}