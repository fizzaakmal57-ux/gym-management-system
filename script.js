// =====================================================
//        GYM MANAGEMENT SYSTEM - COMPLETE JAVASCRIPT
// =====================================================


// =====================================================
// 1. GET HTML ELEMENTS
// =====================================================

// ---------- Login ----------
const loginContainer = document.getElementById("loginContainer");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

const userIdInput = document.getElementById("userId");
const passwordInput = document.getElementById("password");

const roleButtons = document.querySelectorAll(".role-btn");


// ---------- Forgot Password ----------
const forgotPassword = document.getElementById("forgotPasswordLink");
const forgotContainer = document.getElementById("forgotContainer");
const forgotPasswordForm = document.getElementById("forgotForm");

const forgotId = document.getElementById("forgotUserId");
const forgotEmail = document.getElementById("forgotEmail");
const newPassword = document.getElementById("newPassword");

const forgotMessage = document.getElementById("forgotMessage");
const backToLogin = document.getElementById("backToLogin");


// ---------- Dashboard ----------
const dashboard = document.getElementById("dashboard");

const dashboardTitle = document.getElementById("dashboardTitle");
const welcomeMessage = document.getElementById("welcomeMessage");


// ---------- Sidebar ----------
const dashboardMenu = document.getElementById("dashboardMenu");
const profileMenu = document.getElementById("profileMenu");
const workoutMenu = document.getElementById("workoutMenu");
const attendanceMenu = document.getElementById("attendanceMenu");
const membershipMenu = document.getElementById("membershipMenu");
const trainerMenu = document.getElementById("trainerMenu");
const usersMenu = document.getElementById("usersMenu");

const logoutButton = document.getElementById("logoutButton");


// ---------- Sections ----------
const dashboardSection = document.getElementById("dashboardSection");
const profileSection = document.getElementById("profileSection");
const workoutSection = document.getElementById("workoutSection");
const attendanceSection = document.getElementById("attendanceSection");
const membershipSection = document.getElementById("membershipSection");
const trainerSection = document.getElementById("trainerSection");
const usersSection = document.getElementById("usersSection");


// ---------- Registered Pages ----------
const registeredUsersButton =
    document.getElementById("registeredUsersButton");

const registeredTrainersButton =
    document.getElementById("registeredTrainersButton");

const registeredUsersSection =
    document.getElementById("registeredUsersSection");

const registeredTrainersSection =
    document.getElementById("registeredTrainersSection");

const registeredUsersList =
    document.getElementById("registeredUsersList");

const registeredTrainersList =
    document.getElementById("registeredTrainersList");

const backToManageUsersFromUsers =
    document.getElementById("backToManageUsersFromUsers");

const backToManageUsersFromTrainers =
    document.getElementById("backToManageUsersFromTrainers");


// ---------- Profile ----------
const profileId = document.getElementById("profileId");
const profileFirstName = document.getElementById("profileFirstName");
const profileLastName = document.getElementById("profileLastName");
const profileEmail = document.getElementById("profileEmail");
const profileRole = document.getElementById("profileRole");
const profileTrainer = document.getElementById("profileTrainer");


// ---------- Trainer ----------
const availableTrainers =
    document.getElementById("availableTrainers");

const trainerMessage =
    document.getElementById("trainerMessage");

const trainerList =
    document.getElementById("trainerList");

const trainerRequests =
    document.getElementById("trainerRequests");

const requestList =
    document.getElementById("requestList");

const myMembers =
    document.getElementById("myMembers");

const memberList =
    document.getElementById("memberList");


// ---------- Workout ----------
const userWorkoutList =
    document.getElementById("userWorkoutList");

const workoutFormContainer =
    document.getElementById("workoutFormContainer");

const workoutForm =
    document.getElementById("workoutForm");

const workoutMember =
    document.getElementById("workoutMember");

const workoutDay =
    document.getElementById("workoutDay");

const exerciseName =
    document.getElementById("exerciseName");

const sets =
    document.getElementById("sets");

const reps =
    document.getElementById("reps");

const trainerWorkoutMessage =
    document.getElementById("trainerWorkoutMessage");


// ---------- Admin ----------
const adminRegisterForm =
    document.getElementById("adminRegisterForm");

const adminFirstName =
    document.getElementById("adminFirstName");

const adminLastName =
    document.getElementById("adminLastName");

const adminEmail =
    document.getElementById("adminEmail");

const adminPassword =
    document.getElementById("adminPassword");

const adminRoleButtons =
    document.querySelectorAll(".admin-role-btn");

const trainerDetails =
    document.getElementById("trainerDetails");

const specialization =
    document.getElementById("specialization");

const experience =
    document.getElementById("experience");

const adminRegisterMessage =
    document.getElementById("adminRegisterMessage");


// =====================================================
// 2. VARIABLES
// =====================================================

let selectedRole = "";
let selectedAdminRole = "";


// =====================================================
// 3. LOCAL STORAGE
// =====================================================

function getUsers() {

    let users =
        JSON.parse(localStorage.getItem("gymUsers")) || [];

    users = users.map(function (user) {

        if (!user.password && user.passward) {

            user.password = user.passward;

            delete user.passward;
        }

        return user;
    });

    localStorage.setItem(
        "gymUsers",
        JSON.stringify(users)
    );

    return users;
}


function saveUsers(users) {

    localStorage.setItem(
        "gymUsers",
        JSON.stringify(users)
    );
}


function getRequests() {

    return JSON.parse(
        localStorage.getItem("trainerRequests")
    ) || [];
}


function saveRequests(requests) {

    localStorage.setItem(
        "trainerRequests",
        JSON.stringify(requests)
    );
}


// =====================================================
// 4. DEFAULT ADMIN
// =====================================================

function createDefaultAdmin() {

    let users = getUsers();

    const adminIndex =
        users.findIndex(function (user) {

            return user.id === "ADMIN001";
        });

    if (adminIndex === -1) {

        users.push({

            id: "ADMIN001",

            firstName: "Gym",

            lastName: "Admin",

            email: "admin@gym.com",

            password: "admin123",

            role: "admin"
        });

    } else {

        users[adminIndex].password =
            "admin123";

        users[adminIndex].role =
            "admin";
    }

    saveUsers(users);
}


// =====================================================
// 5. GENERATE NEXT ID
// =====================================================

function generateNextId(users, role) {

    const prefix =
        role === "user" ? "USR" : "TRN";

    let highestNumber = 0;

    users.forEach(function (user) {

        if (user.role !== role) {
            return;
        }

        const idNumber =
            parseInt(
                String(user.id).replace(prefix, "")
            ) || 0;

        if (idNumber > highestNumber) {
            highestNumber = idNumber;
        }
    });

    return (
        prefix +
        String(highestNumber + 1).padStart(3, "0")
    );
}


// =====================================================
// 6. LOGIN ROLE BUTTONS
// =====================================================

roleButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        roleButtons.forEach(function (btn) {

            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedRole =
            button.getAttribute("data-role");

        if (loginMessage) {

            loginMessage.textContent =
                "Selected Role: " +
                selectedRole.toUpperCase();
        }
    });
});


// =====================================================
// 7. LOGIN
// =====================================================

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const id =
                userIdInput.value.trim();

            const password =
                passwordInput.value.trim();

            if (selectedRole === "") {

                loginMessage.textContent =
                    "Please select a role.";

                return;
            }

            if (id === "" || password === "") {

                loginMessage.textContent =
                    "Please enter User ID and Password.";

                return;
            }

            const users = getUsers();

            const user =
                users.find(function (item) {

                    return (
                        item.id === id &&
                        item.password === password &&
                        item.role === selectedRole
                    );
                });

            if (!user) {

                loginMessage.textContent =
                    "Invalid User ID, Password or Role.";

                return;
            }

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(user)
            );

            loginContainer.style.display =
                "none";

            if (forgotContainer) {

                forgotContainer.style.display =
                    "none";
            }

            dashboard.style.display =
                "flex";

            dashboardTitle.textContent =
                user.role.toUpperCase() +
                " DASHBOARD";

            welcomeMessage.textContent =
                "Welcome, " +
                user.firstName +
                " " +
                user.lastName;

            updateProfile(user);

            setupRoleBasedDashboard(user);

            setActiveMenu(dashboardMenu);

            showSection(dashboardSection);
        }
    );
}


// =====================================================
// 8. FORGOT PASSWORD
// =====================================================

if (forgotPassword) {

    forgotPassword.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            loginContainer.style.display =
                "none";

            forgotContainer.style.display =
                "block";

            forgotMessage.textContent = "";
        }
    );
}


if (backToLogin) {

    backToLogin.addEventListener(
        "click",
        function () {

            forgotContainer.style.display =
                "none";

            loginContainer.style.display =
                "block";

            forgotMessage.textContent = "";
        }
    );
}


if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const id =
                forgotId.value.trim();

            const email =
                forgotEmail.value.trim();

            const password =
                newPassword.value.trim();

            if (
                id === "" ||
                email === "" ||
                password === ""
            ) {

                forgotMessage.textContent =
                    "Please fill all fields.";

                return;
            }

            const users = getUsers();

            const userIndex =
                users.findIndex(function (user) {

                    return (
                        user.id === id &&
                        user.email === email
                    );
                });

            if (userIndex === -1) {

                forgotMessage.textContent =
                    "User ID or Email is incorrect.";

                return;
            }

            users[userIndex].password =
                password;

            saveUsers(users);

            forgotMessage.textContent =
                "Password changed successfully.";

            forgotPasswordForm.reset();
        }
    );
}


// =====================================================
// 9. ACTIVE SIDEBAR
// =====================================================

function setActiveMenu(clickedMenu) {

    const menus = [

        dashboardMenu,
        profileMenu,
        workoutMenu,
        attendanceMenu,
        membershipMenu,
        trainerMenu,
        usersMenu
    ];

    menus.forEach(function (menu) {

        if (menu) {

            menu.classList.remove("active");
        }
    });

    if (clickedMenu) {

        clickedMenu.classList.add("active");
    }
}


// =====================================================
// 10. HIDE REGISTERED PAGES
// =====================================================

function hideRegisteredPages() {

    if (registeredUsersSection) {

        registeredUsersSection.style.display =
            "none";
    }

    if (registeredTrainersSection) {

        registeredTrainersSection.style.display =
            "none";
    }

    if (registeredUsersButton) {

        registeredUsersButton.classList.remove("active");
    }

    if (registeredTrainersButton) {

        registeredTrainersButton.classList.remove("active");
    }

    const registrationCard =
        adminRegisterForm
            ? adminRegisterForm.closest(".users-card")
            : null;

    if (registrationCard) {

        registrationCard.style.display =
            "block";
    }
}


// =====================================================
// 11. SHOW SECTION
// =====================================================

function showSection(section) {

    const sections = [

        dashboardSection,
        profileSection,
        workoutSection,
        attendanceSection,
        membershipSection,
        trainerSection,
        usersSection
    ];

    sections.forEach(function (item) {

        if (item) {

            item.style.display =
                "none";
        }
    });

    hideRegisteredPages();

    if (section) {

        section.style.display =
            "block";
    }
}


// =====================================================
// 12. SIDEBAR EVENTS
// =====================================================

if (dashboardMenu) {

    dashboardMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(dashboardMenu);

            showSection(dashboardSection);
        }
    );
}


if (profileMenu) {

    profileMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(profileMenu);

            const user =
                getLoggedInUser();

            if (user) {

                updateProfile(user);
            }

            showSection(profileSection);
        }
    );
}


if (workoutMenu) {

    workoutMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(workoutMenu);

            const user =
                getLoggedInUser();

            if (user && user.role === "user") {

                displayUserWorkouts(user);
            }

            showSection(workoutSection);
        }
    );
}


if (attendanceMenu) {

    attendanceMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(attendanceMenu);

            showSection(attendanceSection);
        }
    );
}


if (membershipMenu) {

    membershipMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(membershipMenu);

            showSection(membershipSection);
        }
    );
}


if (trainerMenu) {

    trainerMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(trainerMenu);

            const user =
                getLoggedInUser();

            if (user) {

                setupTrainerSection(user);
            }

            showSection(trainerSection);
        }
    );
}


if (usersMenu) {

    usersMenu.addEventListener(
        "click",
        function () {

            setActiveMenu(usersMenu);

            showSection(usersSection);
        }
    );
}


// =====================================================
// 13. GET LOGGED IN USER
// =====================================================

function getLoggedInUser() {

    return JSON.parse(
        localStorage.getItem("loggedInUser")
    );
}


// =====================================================
// 14. PROFILE
// =====================================================

function updateProfile(user) {

    if (!user) {
        return;
    }

    if (profileId) {

        profileId.textContent =
            user.id || "N/A";
    }

    if (profileFirstName) {

        profileFirstName.textContent =
            user.firstName || "N/A";
    }

    if (profileLastName) {

        profileLastName.textContent =
            user.lastName || "N/A";
    }

    if (profileEmail) {

        profileEmail.textContent =
            user.email || "N/A";
    }

    if (profileRole) {

        profileRole.textContent =
            user.role || "N/A";
    }

    if (profileTrainer) {

        if (user.trainerId) {

            const trainerName =
                getTrainerName(user.trainerId);

            profileTrainer.textContent =
                trainerName;

        } else {

            profileTrainer.textContent =
                "Not Assigned";
        }
    }
}


// =====================================================
// 15. ROLE BASED DASHBOARD
// =====================================================

function setupRoleBasedDashboard(user) {

    if (!user) {
        return;
    }

    if (user.role === "admin") {

        if (usersMenu) {
            usersMenu.style.display = "block";
        }

        if (trainerMenu) {
            trainerMenu.style.display = "none";
        }

    } else {

        if (usersMenu) {
            usersMenu.style.display = "none";
        }

        if (trainerMenu) {
            trainerMenu.style.display = "block";
        }
    }

    if (user.role === "user") {

        setupUserDashboard(user);

    } else if (user.role === "trainer") {

        setupTrainerDashboard(user);

    } else if (user.role === "admin") {

        setupAdminDashboard(user);
    }
}


// =====================================================
// 16. ADMIN DASHBOARD
// =====================================================

function setupAdminDashboard() {

    if (trainerMenu) {

        trainerMenu.style.display =
            "none";
    }

    if (usersMenu) {

        usersMenu.style.display =
            "block";
    }
}


// =====================================================
// 17. USER DASHBOARD
// =====================================================

function setupUserDashboard(user) {

    if (trainerMenu) {

        trainerMenu.style.display =
            "block";
    }

    if (usersMenu) {

        usersMenu.style.display =
            "none";
    }

    if (workoutFormContainer) {

        workoutFormContainer.style.display =
            "none";
    }

    displayUserWorkouts(user);
}


// =====================================================
// 18. TRAINER DASHBOARD
// =====================================================

function setupTrainerDashboard(user) {

    if (trainerMenu) {

        trainerMenu.style.display =
            "block";
    }

    if (usersMenu) {

        usersMenu.style.display =
            "none";
    }

    setupTrainerSection(user);
}


// =====================================================
// 19. ADMIN ROLE BUTTONS
// =====================================================

adminRoleButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            adminRoleButtons.forEach(
                function (btn) {

                    btn.classList.remove("active");
                }
            );

            button.classList.add("active");

            selectedAdminRole =
                button.getAttribute("data-role");

            if (selectedAdminRole === "trainer") {

                if (trainerDetails) {

                    trainerDetails.style.display =
                        "block";
                }

            } else {

                if (trainerDetails) {

                    trainerDetails.style.display =
                        "none";
                }
            }
        }
    );
});


// =====================================================
// 20. REGISTER USER / TRAINER
// =====================================================

if (adminRegisterForm) {

    adminRegisterForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            if (selectedAdminRole === "") {

                adminRegisterMessage.textContent =
                    "Please select User or Trainer.";

                return;
            }

            const firstName =
                adminFirstName.value.trim();

            const lastName =
                adminLastName.value.trim();

            const email =
                adminEmail.value.trim();

            const password =
                adminPassword.value.trim();

            if (
                firstName === "" ||
                lastName === "" ||
                email === "" ||
                password === ""
            ) {

                adminRegisterMessage.textContent =
                    "Please fill all required fields.";

                return;
            }

            const users = getUsers();

            const emailExists =
                users.some(function (user) {

                    return user.email === email;
                });

            if (emailExists) {

                adminRegisterMessage.textContent =
                    "Email already registered.";

                return;
            }

            const newUserId =
                generateNextId(
                    users,
                    selectedAdminRole
                );

            const newUser = {

                id: newUserId,

                firstName: firstName,

                lastName: lastName,

                email: email,

                password: password,

                role: selectedAdminRole
            };

            if (selectedAdminRole === "trainer") {

                newUser.specialization =
                    specialization.value.trim();

                newUser.experience =
                    experience.value.trim();
            }

            users.push(newUser);

            saveUsers(users);

            adminRegisterMessage.textContent =
                selectedAdminRole.toUpperCase() +
                " registered successfully. ID: " +
                newUserId;

            adminRegisterForm.reset();

            selectedAdminRole = "";

            adminRoleButtons.forEach(
                function (btn) {

                    btn.classList.remove("active");
                }
            );

            if (trainerDetails) {

                trainerDetails.style.display =
                    "none";
            }
        }
    );
}


// =====================================================
// 21. REGISTERED USERS BUTTON
// =====================================================

if (registeredUsersButton) {

    registeredUsersButton.addEventListener(
        "click",
        function () {

            const registrationCard =
                adminRegisterForm
                    ? adminRegisterForm.closest(".users-card")
                    : null;

            if (registrationCard) {

                registrationCard.style.display =
                    "none";
            }

            if (registeredTrainersSection) {

                registeredTrainersSection.style.display =
                    "none";
            }

            if (registeredUsersSection) {

                registeredUsersSection.style.display =
                    "block";
            }

            registeredUsersButton.classList.add(
                "active"
            );

            registeredTrainersButton.classList.remove(
                "active"
            );

            displayRegisteredUsers();
        }
    );
}


// =====================================================
// 22. REGISTERED TRAINERS BUTTON
// =====================================================

if (registeredTrainersButton) {

    registeredTrainersButton.addEventListener(
        "click",
        function () {

            const registrationCard =
                adminRegisterForm
                    ? adminRegisterForm.closest(".users-card")
                    : null;

            if (registrationCard) {

                registrationCard.style.display =
                    "none";
            }

            if (registeredUsersSection) {

                registeredUsersSection.style.display =
                    "none";
            }

            if (registeredTrainersSection) {

                registeredTrainersSection.style.display =
                    "block";
            }

            registeredTrainersButton.classList.add(
                "active"
            );

            registeredUsersButton.classList.remove(
                "active"
            );

            displayRegisteredTrainers();
        }
    );
}


// =====================================================
// 23. DISPLAY REGISTERED USERS
// =====================================================

function displayRegisteredUsers() {

    if (!registeredUsersList) {
        return;
    }

    const users = getUsers();

    const registeredUsers =
        users.filter(function (user) {

            return user.role === "user";
        });

    registeredUsersList.innerHTML = "";

    if (registeredUsers.length === 0) {

        registeredUsersList.innerHTML =
            "<p>No registered users found.</p>";

        return;
    }

    registeredUsers.forEach(function (user) {

        const card =
            document.createElement("div");

        card.className =
            "registered-user-card";

        const trainerName =
            getTrainerName(user.trainerId);

        card.innerHTML = `

            <h3>
                ${user.firstName}
                ${user.lastName}
            </h3>

            <p>
                <strong>User ID:</strong>
                ${user.id}
            </p>

            <p>
                <strong>Email:</strong>
                ${user.email}
            </p>

            <p>
                <strong>Role:</strong>
                User
            </p>

            <p>
                <strong>Assigned Trainer:</strong>
                ${trainerName}
            </p>

            <button
                type="button"
                class="delete-button"
                onclick="deleteRegisteredUser('${user.id}')">
                Delete User
            </button>
        `;

        registeredUsersList.appendChild(card);
    });
}


// =====================================================
// 24. DISPLAY REGISTERED TRAINERS
// =====================================================

function displayRegisteredTrainers() {

    if (!registeredTrainersList) {
        return;
    }

    const users = getUsers();

    const trainers =
        users.filter(function (user) {

            return user.role === "trainer";
        });

    registeredTrainersList.innerHTML = "";

    if (trainers.length === 0) {

        registeredTrainersList.innerHTML =
            "<p>No registered trainers found.</p>";

        return;
    }

    trainers.forEach(function (trainer) {

        const card =
            document.createElement("div");

        card.className =
            "registered-trainer-card";

        card.innerHTML = `

            <h3>
                ${trainer.firstName}
                ${trainer.lastName}
            </h3>

            <p>
                <strong>Trainer ID:</strong>
                ${trainer.id}
            </p>

            <p>
                <strong>Email:</strong>
                ${trainer.email}
            </p>

            <p>
                <strong>Role:</strong>
                Trainer
            </p>

            <p>
                <strong>Specialization:</strong>
                ${trainer.specialization || "Not Added"}
            </p>

            <p>
                <strong>Experience:</strong>
                ${trainer.experience || "Not Added"}
            </p>

            <button
                type="button"
                class="delete-button"
                onclick="deleteRegisteredTrainer('${trainer.id}')">
                Delete Trainer
            </button>
        `;

        registeredTrainersList.appendChild(card);
    });
}


// =====================================================
// 25. DELETE REGISTERED USER
// =====================================================

function deleteRegisteredUser(userId) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this user?"
        );

    if (!confirmed) {
        return;
    }

    let users = getUsers();

    const userExists =
        users.some(function (user) {

            return (
                user.id === userId &&
                user.role === "user"
            );
        });

    if (!userExists) {
        return;
    }

    users =
        users.filter(function (user) {

            return user.id !== userId;
        });

    saveUsers(users);

    let requests = getRequests();

    requests =
        requests.filter(function (request) {

            return request.userId !== userId;
        });

    saveRequests(requests);

    const loggedInUser =
        getLoggedInUser();

    if (
        loggedInUser &&
        loggedInUser.id === userId
    ) {

        localStorage.removeItem(
            "loggedInUser"
        );
    }

    displayRegisteredUsers();
}


// =====================================================
// 26. DELETE REGISTERED TRAINER
// =====================================================

function deleteRegisteredTrainer(trainerId) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this trainer?"
        );

    if (!confirmed) {
        return;
    }

    let users = getUsers();

    const trainerExists =
        users.some(function (user) {

            return (
                user.id === trainerId &&
                user.role === "trainer"
            );
        });

    if (!trainerExists) {
        return;
    }

    // Remove trainer
    users =
        users.filter(function (user) {

            return user.id !== trainerId;
        });

    // Remove trainer assignment from users
    users =
        users.map(function (user) {

            if (user.trainerId === trainerId) {

                delete user.trainerId;
            }

            return user;
        });

    saveUsers(users);

    // Remove related requests
    let requests = getRequests();

    requests =
        requests.filter(function (request) {

            return request.trainerId !== trainerId;
        });

    saveRequests(requests);

    displayRegisteredTrainers();
}


// =====================================================
// 27. BACK TO MANAGE USERS
// =====================================================

if (backToManageUsersFromUsers) {

    backToManageUsersFromUsers.addEventListener(
        "click",
        function () {

            hideRegisteredPages();

            showSection(usersSection);

            setActiveMenu(usersMenu);
        }
    );
}


if (backToManageUsersFromTrainers) {

    backToManageUsersFromTrainers.addEventListener(
        "click",
        function () {

            hideRegisteredPages();

            showSection(usersSection);

            setActiveMenu(usersMenu);
        }
    );
}


// =====================================================
// 28. GET TRAINER NAME
// =====================================================

function getTrainerName(trainerId) {

    if (!trainerId) {

        return "Not Assigned";
    }

    const users = getUsers();

    const trainer =
        users.find(function (user) {

            return (
                user.id === trainerId &&
                user.role === "trainer"
            );
        });

    if (!trainer) {

        return "Not Assigned";
    }

    return (
        trainer.firstName +
        " " +
        trainer.lastName
    );
}


// =====================================================
// 29. TRAINER SECTION
// =====================================================

function setupTrainerSection(user) {

    if (!user) {
        return;
    }

    if (user.role === "user") {

        if (availableTrainers) {

            availableTrainers.style.display =
                "block";
        }

        if (trainerRequests) {

            trainerRequests.style.display =
                "none";
        }

        if (myMembers) {

            myMembers.style.display =
                "none";
        }

        if (workoutFormContainer) {

            workoutFormContainer.style.display =
                "none";
        }

        displayAvailableTrainers(user);

    } else if (user.role === "trainer") {

        if (availableTrainers) {

            availableTrainers.style.display =
                "none";
        }

        if (trainerRequests) {

            trainerRequests.style.display =
                "block";
        }

        if (myMembers) {

            myMembers.style.display =
                "block";
        }

        if (workoutFormContainer) {

            workoutFormContainer.style.display =
                "none";
        }

        displayTrainerRequests(user);

        displayMyMembers(user);

        populateWorkoutMembers(user);
    }
}


// =====================================================
// 30. AVAILABLE TRAINERS
// =====================================================

function displayAvailableTrainers(user) {

    if (!trainerList) {
        return;
    }

    const users = getUsers();

    const trainers =
        users.filter(function (item) {

            return item.role === "trainer";
        });

    trainerList.innerHTML = "";

    if (trainers.length === 0) {

        trainerList.innerHTML =
            "<p>No trainers available.</p>";

        return;
    }

    trainers.forEach(function (trainer) {

        const div =
            document.createElement("div");

        div.className =
            "trainer-item";

        const requests =
            getRequests();

        const pendingRequest =
            requests.find(function (request) {

                return (
                    request.userId === user.id &&
                    request.trainerId === trainer.id &&
                    request.status === "pending"
                );
            });

        let buttonText =
            "Send Training Request";

        let disabled =
            false;

        if (user.trainerId) {

            if (user.trainerId === trainer.id) {

                buttonText =
                    "Assigned Trainer";

            } else {

                buttonText =
                    "Trainer Already Assigned";
            }

            disabled = true;

        } else if (pendingRequest) {

            buttonText =
                "Pending Request";

            disabled = true;
        }

        div.innerHTML = `

            <h3>
                ${trainer.firstName}
                ${trainer.lastName}
            </h3>

            <p>
                <strong>Specialization:</strong>
                ${trainer.specialization || "Not Added"}
            </p>

            <p>
                <strong>Experience:</strong>
                ${trainer.experience || "Not Added"}
            </p>

            <p>
                <strong>Email:</strong>
                ${trainer.email}
            </p>

            <button
                type="button"
                class="send-request-btn"
                onclick="sendTrainerRequest('${trainer.id}')"
                ${disabled ? "disabled" : ""}>
                ${buttonText}
            </button>
        `;

        trainerList.appendChild(div);
    });
}


// =====================================================
// 31. SEND TRAINER REQUEST
// =====================================================

function sendTrainerRequest(trainerId) {

    const user =
        getLoggedInUser();

    if (!user) {
        return;
    }

    if (user.role !== "user") {

        return;
    }

    if (user.trainerId) {

        trainerMessage.textContent =
            "You already have an assigned trainer.";

        return;
    }

    const requests =
        getRequests();

    const existingRequest =
        requests.find(function (request) {

            return (
                request.userId === user.id &&
                request.trainerId === trainerId &&
                request.status === "pending"
            );
        });

    if (existingRequest) {

        trainerMessage.textContent =
            "Request already sent.";

        displayAvailableTrainers(user);

        return;
    }

    const request = {

        id:
            "REQ" +
            Date.now(),

        userId:
            user.id,

        trainerId:
            trainerId,

        status:
            "pending",

        createdAt:
            new Date().toISOString()
    };

    requests.push(request);

    saveRequests(requests);

    trainerMessage.textContent =
        "Training request sent successfully.";

    // IMPORTANT:
    // Button immediately becomes Pending Request
    displayAvailableTrainers(user);
}


// =====================================================
// 32. TRAINER REQUESTS
// =====================================================

function displayTrainerRequests(trainer) {

    if (!trainer || !requestList) {
        return;
    }

    const requests =
        getRequests();

    const users =
        getUsers();

    const pendingRequests =
        requests.filter(function (request) {

            return (
                request.trainerId === trainer.id &&
                request.status === "pending"
            );
        });

    requestList.innerHTML = "";

    if (pendingRequests.length === 0) {

        requestList.innerHTML =
            "<p>No pending training requests.</p>";

        return;
    }

    pendingRequests.forEach(function (request) {

        const user =
            users.find(function (item) {

                return item.id === request.userId;
            });

        if (!user) {
            return;
        }

        const div =
            document.createElement("div");

        div.className =
            "request-item";

        div.innerHTML = `

            <h3>
                ${user.firstName}
                ${user.lastName}
            </h3>

            <p>
                <strong>User ID:</strong>
                ${user.id}
            </p>

            <p>
                <strong>Email:</strong>
                ${user.email}
            </p>

            <button
                type="button"
                class="accept-request-btn"
                onclick="acceptTrainerRequest('${request.id}')">
                Accept
            </button>

            <button
                type="button"
                class="reject-request-btn"
                onclick="rejectTrainerRequest('${request.id}')">
                Reject
            </button>
        `;

        requestList.appendChild(div);
    });
}


// =====================================================
// 33. ACCEPT TRAINER REQUEST
// =====================================================

function acceptTrainerRequest(requestId) {

    const requests =
        getRequests();

    const users =
        getUsers();

    const requestIndex =
        requests.findIndex(function (request) {

            return request.id === requestId;
        });

    if (requestIndex === -1) {
        return;
    }

    const request =
        requests[requestIndex];

    const trainer =
        getLoggedInUser();

    if (
        !trainer ||
        trainer.role !== "trainer" ||
        trainer.id !== request.trainerId
    ) {

        return;
    }

    const userIndex =
        users.findIndex(function (user) {

            return user.id === request.userId;
        });

    if (userIndex === -1) {
        return;
    }

    requests[requestIndex].status =
        "accepted";

    users[userIndex].trainerId =
        request.trainerId;

    saveRequests(requests);

    saveUsers(users);

    displayTrainerRequests(trainer);

    displayMyMembers(trainer);

    populateWorkoutMembers(trainer);

    alert("Training request accepted.");
}


// =====================================================
// 34. REJECT TRAINER REQUEST
// =====================================================

function rejectTrainerRequest(requestId) {

    const requests =
        getRequests();

    const requestIndex =
        requests.findIndex(function (request) {

            return request.id === requestId;
        });

    if (requestIndex === -1) {
        return;
    }

    const trainer =
        getLoggedInUser();

    if (
        !trainer ||
        trainer.role !== "trainer"
    ) {

        return;
    }

    if (
        requests[requestIndex].trainerId !==
        trainer.id
    ) {

        return;
    }

    requests[requestIndex].status =
        "rejected";

    saveRequests(requests);

    displayTrainerRequests(trainer);

    alert("Training request rejected.");
}


// =====================================================
// 35. TRAINER MEMBERS
// =====================================================

function displayMyMembers(trainer) {

    if (!trainer || !memberList) {
        return;
    }

    const users =
        getUsers();

    const members =
        users.filter(function (user) {

            return (
                user.role === "user" &&
                user.trainerId === trainer.id
            );
        });

    memberList.innerHTML = "";

    if (members.length === 0) {

        memberList.innerHTML =
            "<p>No members assigned yet.</p>";

        return;
    }

    members.forEach(function (member) {

        const div =
            document.createElement("div");

        div.className =
            "member-item";

        div.innerHTML = `

            <h3>
                ${member.firstName}
                ${member.lastName}
            </h3>

            <p>
                <strong>User ID:</strong>
                ${member.id}
            </p>

            <p>
                <strong>Email:</strong>
                ${member.email}
            </p>

            <button
                type="button"
                onclick="openWorkoutForm('${member.id}')">
                Create Workout
            </button>
        `;

        memberList.appendChild(div);
    });
}


// =====================================================
// 36. POPULATE WORKOUT MEMBERS
// =====================================================

function populateWorkoutMembers(trainer) {

    if (!workoutMember || !trainer) {
        return;
    }

    if (trainer.role !== "trainer") {
        return;
    }

    const users =
        getUsers();

    const members =
        users.filter(function (user) {

            return (
                user.role === "user" &&
                user.trainerId === trainer.id
            );
        });

    workoutMember.innerHTML =
        '<option value="">Select Member</option>';

    members.forEach(function (member) {

        const option =
            document.createElement("option");

        option.value =
            member.id;

        option.textContent =
            member.firstName +
            " " +
            member.lastName +
            " (" +
            member.id +
            ")";

        workoutMember.appendChild(option);
    });
}


// =====================================================
// 37. OPEN WORKOUT FORM
// =====================================================

function openWorkoutForm(memberId) {

    if (!workoutFormContainer) {
        return;
    }

    workoutFormContainer.style.display = "block";

    if (workoutMember) {
        workoutMember.value = memberId;
    }

    // Create Back button only once
    let backButton =
        document.getElementById("backToMembersButton");

    if (!backButton) {

        backButton = document.createElement("button");

        backButton.type = "button";
        backButton.id = "backToMembersButton";
        backButton.textContent = "← Back to My Members";

        backButton.className = "back-workout-button";

        backButton.addEventListener("click", function () {

            workoutFormContainer.style.display = "none";

            if (myMembers) {
                myMembers.style.display = "block";

                myMembers.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });

        workoutFormContainer.insertBefore(
            backButton,
            workoutFormContainer.firstChild
        );
    }

    workoutFormContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// =====================================================
// 38. SAVE WORKOUT
// =====================================================

if (workoutForm) {

    workoutForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const trainer =
                getLoggedInUser();

            // Only trainer can save workout
            if (
                !trainer ||
                trainer.role !== "trainer"
            ) {

                trainerWorkoutMessage.textContent =
                    "Only Trainer can create workout plans.";

                return;
            }

            const memberId =
                workoutMember.value;

            const day =
                workoutDay.value.trim();

            const exercise =
                exerciseName.value.trim();

            const setValue =
                sets.value.trim();

            const repValue =
                reps.value.trim();

            if (
                memberId === "" ||
                day === "" ||
                exercise === "" ||
                setValue === "" ||
                repValue === ""
            ) {

                trainerWorkoutMessage.textContent =
                    "Please fill all workout fields.";

                return;
            }

            const users =
                getUsers();

            const memberIndex =
                users.findIndex(function (user) {

                    return (
                        user.id === memberId &&
                        user.role === "user" &&
                        user.trainerId === trainer.id
                    );
                });

            if (memberIndex === -1) {

                trainerWorkoutMessage.textContent =
                    "This member is not assigned to you.";

                return;
            }

            if (!users[memberIndex].workoutPlans) {

                users[memberIndex].workoutPlans =
                    [];
            }

            users[memberIndex].workoutPlans.push({

                day:
                    day,

                exercise:
                    exercise,

                sets:
                    setValue,

                reps:
                    repValue,

                createdAt:
                    new Date().toISOString(),

                trainerId:
                    trainer.id
            });

            saveUsers(users);

            trainerWorkoutMessage.textContent =
                "Workout plan saved successfully.";

            workoutForm.reset();
            setTimeout(function () {

    workoutFormContainer.style.display = "none";

    if (myMembers) {
        myMembers.style.display = "block";

        myMembers.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

}, 1000);

            populateWorkoutMembers(trainer);
        }
    );
}


// =====================================================
// 39. DISPLAY USER WORKOUT
// =====================================================

function displayUserWorkouts(user) {

    if (!userWorkoutList || !user) {
        return;
    }

    // Only User should see this
    if (user.role !== "user") {

        userWorkoutList.innerHTML =
            "<p>Workout plans are available for users.</p>";

        return;
    }

    const users =
        getUsers();

    const currentUser =
        users.find(function (item) {

            return item.id === user.id;
        });

    if (
        !currentUser ||
        !currentUser.workoutPlans ||
        currentUser.workoutPlans.length === 0
    ) {

        userWorkoutList.innerHTML =
            "<p>No workout plan assigned yet.</p>";

        return;
    }

    userWorkoutList.innerHTML = "";

    currentUser.workoutPlans.forEach(
        function (workout) {

            const div =
                document.createElement("div");

            div.className =
                "workout-card";

            div.innerHTML = `

                <h3>
                    ${workout.day}
                </h3>

                <p>
                    <strong>Exercise:</strong>
                    ${workout.exercise}
                </p>

                <p>
                    <strong>Sets:</strong>
                    ${workout.sets}
                </p>

                <p>
                    <strong>Reps:</strong>
                    ${workout.reps}
                </p>
            `;

            userWorkoutList.appendChild(div);
        }
    );
}


// =====================================================
// 40. LOGOUT
// =====================================================

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "loggedInUser"
            );

            dashboard.style.display =
                "none";

            loginContainer.style.display =
                "block";

            loginForm.reset();

            selectedRole = "";

            roleButtons.forEach(
                function (button) {

                    button.classList.remove(
                        "active"
                    );
                }
            );

            if (loginMessage) {

                loginMessage.textContent = "";
            }

            hideRegisteredPages();

            setActiveMenu(null);

            showSection(dashboardSection);
        }
    );
}



// =====================================================
// 41. PAGE LOAD
// =====================================================

createDefaultAdmin();

// Website open/refresh hone par hamesha Login Page show hoga
localStorage.removeItem("loggedInUser");

if (dashboard) {
    dashboard.style.display = "none";
}

if (loginContainer) {
    loginContainer.style.display = "block";
}

if (forgotContainer) {
    forgotContainer.style.display = "none";
}

if (loginForm) {
    loginForm.reset();
}

selectedRole = "";

roleButtons.forEach(function (button) {
    button.classList.remove("active");
    button.classList.remove("selected");
});

if (loginMessage) {
    loginMessage.textContent = "";
}

hideRegisteredPages();
setActiveMenu(null);    