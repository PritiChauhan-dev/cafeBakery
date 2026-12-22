
// =====================================
// MOM'S CAFE - ADMIN DASHBOARD
// =====================================

const token = localStorage.getItem("adminToken");

const tableBody = document.getElementById("inquiries-table");
const inquiryMessage = document.getElementById("inquiry-message");
const totalInquiries = document.getElementById("total-inquiries");
const latestInquiry = document.getElementById("latest-inquiry");
const refreshButton = document.getElementById("refresh-button");
const logoutButton = document.getElementById("logout-button");
const searchInput = document.getElementById("inquiry-search");

let allInquiries = [];

// Check admin login
if (!token) {
    window.location.href = "admin.html";
}

// Show error message
function showError(message) {
    inquiryMessage.textContent = message;
    inquiryMessage.className = "error";
}

// Format date
function formatDate(dateValue) {
    if (!dateValue) return "--";

    const date = new Date(dateValue);

    if (isNaN(date.getTime())) return "--";

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

// Display inquiries in table
function displayInquiries(inquiries) {

    tableBody.innerHTML = "";

    if (inquiries.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-cell";
        cell.textContent = allInquiries.length === 0
            ? "No customer inquiries found."
            : "No matching inquiries found.";

        row.appendChild(cell);
        tableBody.appendChild(row);
        return;
    }

    inquiries.forEach((inquiry) => {

        const row = document.createElement("tr");

        const values = [
            inquiry.name || "--",
            inquiry.email || "--",
            inquiry.phone || "--",
            inquiry.message || "--",
            formatDate(inquiry.createdAt)
        ];

        const labels = ["Customer", "Email", "Phone", "Message", "Date"];

        values.forEach((value, index) => {
            const cell = document.createElement("td");
        
            cell.textContent = value;
            cell.setAttribute("data-label", labels[index]);
        
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
}

// Search inquiries
function searchInquiries() {

    const searchTerm = searchInput.value.trim().toLowerCase();

    const filteredInquiries = allInquiries.filter((inquiry) => {

        const name = String(inquiry.name || "").toLowerCase();
        const email = String(inquiry.email || "").toLowerCase();
        const phone = String(inquiry.phone || "").toLowerCase();

        return (
            name.includes(searchTerm) ||
            email.includes(searchTerm) ||
            phone.includes(searchTerm)
        );
    });

    displayInquiries(filteredInquiries);
}

// Load customer inquiries
async function loadInquiries() {

    refreshButton.disabled = true;
    refreshButton.textContent = "Loading...";

    inquiryMessage.textContent = "";

    tableBody.innerHTML = `
        <tr>
            <td colspan="5" class="loading-cell">
                Loading inquiries...
            </td>
        </tr>
    `;

    try {

        const response = await fetch("/api/inquiries", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const result = await response.json();

        if (response.status === 401 || response.status === 403) {
            localStorage.removeItem("adminToken");
            window.location.href = "admin.html";
            return;
        }

        if (!response.ok || result.success !== true) {
            throw new Error(
                result.message || "Unable to load inquiries. Please try again."
            );
        }

        allInquiries =
            Array.isArray(result.inquiries) ? result.inquiries :
            Array.isArray(result.data) ? result.data :
            Array.isArray(result.data?.inquiries) ? result.data.inquiries :
            [];

        // Sort newest inquiries first
        allInquiries.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        totalInquiries.textContent = allInquiries.length;

        latestInquiry.textContent = allInquiries.length
            ? formatDate(allInquiries[0].createdAt)
            : "--";

        displayInquiries(allInquiries);

        // Reapply search after refresh
        if (searchInput.value.trim()) {
            searchInquiries();
        }

    } catch (error) {

        console.error("Dashboard error:", error);

        allInquiries = [];

        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-cell">
                    Unable to load inquiries.
                </td>
            </tr>
        `;

        showError(error.message || "Something went wrong.");

    } finally {

        refreshButton.disabled = false;
        refreshButton.textContent = "↻ Refresh";
    }
}

// Live search
searchInput.addEventListener("input", searchInquiries);

// Refresh without page reload
refreshButton.addEventListener("click", loadInquiries);

// Logout
logoutButton.addEventListener("click", () => {

    localStorage.removeItem("adminToken");

    window.location.href = "admin.html";
});

// Initial load
if (token) {
    loadInquiries();
}
