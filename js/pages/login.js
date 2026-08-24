// Login Page Script

// Redirect if already authenticated
redirectIfAuthenticated();

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        showLoading();

        // Step 1: Login and get token
        const response = await AuthAPI.login(email, password);

        // Step 2: Store token
        setToken(response.token);

        // Step 3: Fetch user data
        const userData = await AuthAPI.getMe();

        // Step 4: Store user data
        setUserData(userData);

        hideLoading();
        showAlert('success', `Welcome back, ${userData.name}!`);

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } catch (error) {
        hideLoading();
        showAlert('error', error.message || 'Login failed. Please check your credentials.');
    }
});


// Login Page Script

// Redirect if already authenticated
redirectIfAuthenticated();

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        showLoading();

        // Step 1: Login and get token
        const response = await AuthAPI.login(email, password);

        // Step 2: Store token
        setToken(response.token);

        // Step 3: Fetch user data
        const userData = await AuthAPI.getMe();

        // Step 4: Store user data
        setUserData(userData);

        hideLoading();
        showAlert('success', `Welcome back, ${userData.name}!`);

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } catch (error) {
        hideLoading();
        showAlert('error', error.message || 'Login failed. Please check your credentials.');
    }
});