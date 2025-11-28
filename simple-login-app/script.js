document.addEventListener('DOMContentLoaded', () => {
    const loginCard = document.getElementById('login-card');
    const successCard = document.getElementById('success-card');
    const passcodeInput = document.getElementById('passcode');
    const loginBtn = document.getElementById('login-btn');
    const errorMsg = document.getElementById('error-msg');
    const logoutBtn = document.getElementById('logout-btn');

    const CORRECT_CODE = '1234';

    function handleLogin() {
        const code = passcodeInput.value;

        if (code === CORRECT_CODE) {
            // Success
            loginCard.classList.add('hidden');
            successCard.classList.remove('hidden');
            errorMsg.classList.add('hidden');
        } else {
            // Error
            errorMsg.classList.remove('hidden');
            passcodeInput.classList.add('error-border');
            passcodeInput.focus();
        }
    }

    function handleLogout() {
        passcodeInput.value = '';
        successCard.classList.add('hidden');
        loginCard.classList.remove('hidden');
        errorMsg.classList.add('hidden');
        passcodeInput.focus();
    }

    loginBtn.addEventListener('click', handleLogin);

    // Allow pressing Enter to login
    passcodeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });

    // Clear error when typing
    passcodeInput.addEventListener('input', () => {
        if (!errorMsg.classList.contains('hidden')) {
            errorMsg.classList.add('hidden');
        }
    });

    logoutBtn.addEventListener('click', handleLogout);
});
