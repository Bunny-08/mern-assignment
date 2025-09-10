const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const resetPasswordForm = document.getElementById('resetPasswordForm');
const changePasswordForm = document.getElementById('changePasswordForm');
const toggleSidebarBtn = document.getElementById('toggleSidebar');

// Utility Functions
function showAlert(message, type = 'info') {
    alert(`${type.toUpperCase()}: ${message}`);
}

// Authentication Functions
function login(email, password) {
    // Simulate API call
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'admin@example.com' && password === 'admin123') {
                resolve({ role: 'admin', token: 'admin_token' });
            } else if (email === 'student@example.com' && password === 'student123') {
                resolve({ role: 'student', token: 'student_token' });
            } else {
                reject(new Error('Invalid credentials'));
            }
        }, 1000);
    });
}

function signup(name, email, password, role, inviteCode = null) {
    // Simulate API call
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (role === 'admin' && !inviteCode) {
                reject(new Error('Admin role requires an invitation code'));
                return;
            }
            resolve({ message: 'Account created successfully' });
        }, 1000);
    });
}

function forgotPassword(email) {
    // Simulate API call
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ message: 'Password reset link sent' });
        }, 1000);
    });
}

function resetPassword(password, confirmPassword) {
    // Simulate API call
    return new Promise((resolve, reject) => {
        if (password !== confirmPassword) {
            reject(new Error('Passwords do not match'));
            return;
        }
        setTimeout(() => {
            resolve({ message: 'Password reset successfully' });
        }, 1000);
    });
}

function changePassword(currentPassword, newPassword, confirmNewPassword) {
    // Simulate API call
    return new Promise((resolve, reject) => {
        if (newPassword !== confirmNewPassword) {
            reject(new Error('New passwords do not match'));
            return;
        }
        setTimeout(() => {
            resolve({ message: 'Password changed successfully' });
        }, 1000);
    });
}

// Event Handlers
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await login(email, password);
            showAlert('Login successful!', 'success');
            
            // Redirect based on role
            if (response.role === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else {
                window.location.href = 'student-dashboard.html';
            }
        } catch (error) {
            showAlert(error.message, 'error');
        }
    });
}

if (signupForm) {
    // Show/hide invitation code field based on role selection
    document.getElementById('role').addEventListener('change', function() {
        const inviteCodeContainer = document.getElementById('inviteCodeContainer');
        if (this.value === 'admin') {
            inviteCodeContainer.classList.remove('hidden');
        } else {
            inviteCodeContainer.classList.add('hidden');
        }
    });
    
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(signupForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const password = formData.get('password');
        const role = formData.get('role');
        const inviteCode = formData.get('invite-code');
        
        try {
            const response = await signup(name, email, password, role, inviteCode);
            showAlert(response.message, 'success');
            window.location.href = 'login.html';
        } catch (error) {
            showAlert(error.message, 'error');
        }
    });
}

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        
        try {
            const response = await forgotPassword(email);
            showAlert(response.message, 'success');
            window.location.href = 'login.html';
        } catch (error) {
            showAlert(error.message, 'error');
        }
    });
}

if (resetPasswordForm) {
    resetPasswordForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        try {
            const response = await resetPassword(password, confirmPassword);
            showAlert(response.message, 'success');
            window.location.href = 'login.html';
        } catch (error) {
            showAlert(error.message, 'error');
        }
    });
}

if (changePasswordForm) {
    changePasswordForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const currentPassword = document.getElementById('current-password').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmNewPassword = document.getElementById('confirm-new-password').value;
        
        try {
            const response = await changePassword(currentPassword, newPassword, confirmNewPassword);
            showAlert(response.message, 'success');
            window.location.href = 'student-dashboard.html';
        } catch (error) {
            showAlert(error.message, 'error');
        }
    });
}

if (toggleSidebarBtn) {
    toggleSidebarBtn.addEventListener('click', function() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('collapsed');
        
        const icon = this.querySelector('i');
        if (sidebar.classList.contains('collapsed')) {
            icon.setAttribute('data-feather', 'chevron-right');
        } else {
            icon.setAttribute('data-feather', 'chevron-left');
        }
        feather.replace();
    });
}

// Initialize Feather Icons
document.addEventListener('DOMContentLoaded', () => {
    feather.replace();
    
    // Initialize AOS if present
    if (typeof AOS !== 'undefined') {
        AOS.init();
    }
});
