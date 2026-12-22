
// MOM'S CAFE - Admin Login

const loginForm = document.getElementById("admin-login-form");
const loginMessage = document.getElementById("login-message");
const loginButton = document.getElementById("login-button");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Signing In...";
    loginMessage.textContent = "";

    try {
        const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (!response.ok || result.success !== true) {
            throw new Error(result.message || "Invalid email or password.");
        }

        const token =
            result.token ||
            result.data?.token ||
            result.accessToken;

        if (!token) {
            throw new Error("Login token was not received from the server.");
        }

        localStorage.setItem("adminToken", token);

        loginMessage.textContent = "Login successful!";
        loginMessage.className = "success";

        window.location.href = "dashboard.html";

    } catch (error) {
        loginMessage.textContent = error.message || "Something went wrong.";
        loginMessage.className = "error";

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Sign In";
    }
});
