// Elements
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const title = document.getElementById("title");
const switchText = document.getElementById("switchText");

// Inputs
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

const nameInput = document.getElementById("name");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");

// TOGGLE
switchText.addEventListener("click", function (e) {
    if (e.target.id === "toggleForm") {
        e.preventDefault();

        loginForm.classList.toggle("d-none");
        signupForm.classList.toggle("d-none");

        if (loginForm.classList.contains("d-none")) {
            title.textContent = "Sign Up";
            switchText.innerHTML = `Already have an account? <a href="#" id="toggleForm">Login</a>`;
        } else {
            title.textContent = "Login";
            switchText.innerHTML = `Don't  have an account? <a href="#" id="toggleForm">Sign Up</a>`;
        }
    }
});


//  Email validation
function isValidEmail(email) {
    return /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email);
}

//  Strong password
function isStrongPassword(password) {
    return /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(password);
}
// LOGIN
function loginUser() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("⚠️ Please fill all fields");
        return;
    }

    if (!isValidEmail(email)) {
        alert("❌ Enter valid email");
        return;
    }

    if (!isStrongPassword(password)) {
        alert("❌ Password must have uppercase, number & symbol");
        return;
    }

    // Dummy login
    if (email === "test@gmail.com" && password === "Test@123") {
        alert("✅ Login Successful!");
    } else {
        alert("❌ Invalid email or password");
    }
}
//  SIGNUP
function isValidEmail(email) {
    return /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email);
}

function isStrongPassword(password) {
    return /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(password);
}

// ✅ onclick function
function signupUser() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirm = document.getElementById("confirmPassword").value.trim();

    if (!name || !email || !password || !confirm) {
        alert("⚠️ Please fill all fields");
        return;
    }

    if (!isValidEmail(email)) {
        alert("❌ Invalid email format");
        return;
    }

    if (!isStrongPassword(password)) {
        alert("❌ Password must have uppercase, number & symbol");
        return;
    }

    if (password !== confirm) {
        alert("❌ Passwords do not match");
        return;
    }

    // Save user
    const user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("✅ Signup successful!");

    // Redirect to login page
    window.location.href = "index.html";
}


