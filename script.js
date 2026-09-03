console.log("Gym Management System");


// ================= LOGIN ELEMENTS =================

const userId = document.getElementById("userId");
const password = document.getElementById("password");
const role = document.getElementById("role");

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

const loginContainer = document.querySelector(".login-container");


// ================= SIGN UP ELEMENTS =================

const signupForm = document.getElementById("signupForm");
const signupId = document.getElementById("signupid");
const signupPassword = document.getElementById("signuppassword");
const signupRole = document.getElementById("signuprole");
const signupMessage = document.getElementById("signupMessage");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");


// ================= DASHBOARD ELEMENTS =================

const dashboard = document.getElementById("dashboard");
const dashboardTitle = document.getElementById("dashboardTitle");

const welcomeMessage = document.getElementById("welcomeMessage");
const logoutButton = document.getElementById("logoutButton");
const profileId = document.getElementById("profileId");
const profileRole = document.getElementById("profileRole");


// ================= USERS =================

const users = JSON.parse(localStorage.getItem("gymUsers")) || [];


// ================= LOGIN =================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredId = userId.value;
    const enteredPassword = password.value;
    const selectedRole = role.value;


    if (selectedRole === "") {

        loginMessage.textContent =
            "Please select your role";

        return;
    }


    if (enteredId === "" || enteredPassword === "") {

        loginMessage.textContent =
            "Please enter User ID and Password";

        return;
    }


    const foundUser = users.find(function(user) {

        return user.id === enteredId &&
               user.password === enteredPassword &&
               user.role === selectedRole;

    });


    if (foundUser) {

        loginMessage.textContent =
            "Login successful!";


        // Hide complete login page
        loginContainer.style.display = "none";


        // Show dashboard
        dashboard.style.display = "block";


        // Dashboard title
        dashboardTitle.textContent =
            selectedRole.toUpperCase() + " DASHBOARD";


        // Welcome message
        welcomeMessage.textContent =
            "Welcome, " + foundUser.id + "!";
            profileId.textContent = foundUser.id;
            profileRole.textContent = selectedRole.toUpperCase();


    } else {

        loginMessage.textContent =
            "Invalid ID, Password or Role";

    }

});


// ================= SHOW SIGN UP =================

showSignup.addEventListener("click", function(event) {

    event.preventDefault();

    loginForm.style.display = "none";
    signupForm.style.display = "block";

});


// ================= CREATE ACCOUNT =================

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const newId = signupId.value;
    const newPassword = signupPassword.value;
    const newRole = signupRole.value;


    if (newId === "" || newPassword === "") {

        signupMessage.textContent =
            "Please enter ID and Password";

        return;
    }


    if (newRole === "") {

        signupMessage.textContent =
            "Please select your role";

        return;
    }


    const existingUser = users.find(function(user) {

        return user.id === newId;

    });


    if (existingUser) {

        signupMessage.textContent =
            "This ID already exists";

        return;
    }


    const newUser = {

        id: newId,
        password: newPassword,
        role: newRole

    };


    users.push(newUser);


    localStorage.setItem(
        "gymUsers",
        JSON.stringify(users)
    );


    signupMessage.textContent =
        "Account created successfully!";


    signupForm.reset();

});


// ================= SHOW LOGIN =================

showLogin.addEventListener("click", function(event) {

    event.preventDefault();

    signupForm.style.display = "none";
    loginForm.style.display = "block";

});


// ================= LOGOUT =================

logoutButton.addEventListener("click", function() {

    // Hide dashboard
    dashboard.style.display = "none";


    // Show complete login page
    loginContainer.style.display = "flex";


    // Reset login form
    loginForm.reset();


    // Clear message
    loginMessage.textContent = "";

});
// ================= SIDEBAR MENU =================

const dashboardMenu = document.getElementById("dashboardMenu");
const profileMenu = document.getElementById("profileMenu");
const workoutMenu = document.getElementById("workoutMenu");
const attendanceMenu = document.getElementById("attendanceMenu");
const membershipMenu = document.getElementById("membershipMenu");

const dashboardSection = document.getElementById("dashboardSection");
const profileSection = document.getElementById("profileSection");
const workoutSection = document.getElementById("workoutSection");
const attendanceSection = document.getElementById("attendanceSection");
const membershipSection = document.getElementById("membershipSection");


// Function to hide all sections

function hideSections() {

    dashboardSection.style.display = "none";
    profileSection.style.display = "none";
    workoutSection.style.display = "none";
    attendanceSection.style.display = "none";
    membershipSection.style.display = "none";

}


// Dashboard

dashboardMenu.addEventListener("click", function() {

    hideSections();

    dashboardSection.style.display = "block";

});


// Profile

profileMenu.addEventListener("click", function() {

    hideSections();

    profileSection.style.display = "block";

});


// Workout

workoutMenu.addEventListener("click", function() {

    hideSections();

    workoutSection.style.display = "block";

});


// Attendance

attendanceMenu.addEventListener("click", function() {

    hideSections();

    attendanceSection.style.display = "block";

});


// Membership

membershipMenu.addEventListener("click", function() {

    hideSections();

    membershipSection.style.display = "block";

});
