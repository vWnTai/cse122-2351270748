const registerForm = document.getElementById('register-form');
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirm-password');

const fullNameFeedback = document.getElementById('full-name-feedback');
const emailFeedback = document.getElementById('email-feedback');
const passwordFeedback = document.getElementById('password-feedback');
const confirmPasswordFeedback = document.getElementById('confirm-password-feedback');
const formStatusEl = document.getElementById('form-status');

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function setFieldState(inputEl, feedbackEl, isValid, message) {
    inputEl.classList.remove('error', 'valid');
    feedbackEl.classList.remove('error', 'valid');

    if (isValid) {
        inputEl.classList.add('valid');
        feedbackEl.classList.add('valid');
        feedbackEl.textContent = '✓ Hợp lệ';
    } else {
        inputEl.classList.add('error');
        feedbackEl.classList.add('error');
        feedbackEl.textContent = `✗ ${message}`;
    }

    return isValid;
}

function validateFullName() {
    const value = fullNameInput.value.trim();
    if (!value) {
        return setFieldState(fullNameInput, fullNameFeedback, false, 'Họ và tên không được để trống.');
    }
    if (value.length < 2) {
        return setFieldState(fullNameInput, fullNameFeedback, false, 'Họ và tên phải có ít nhất 2 ký tự.');
    }
    return setFieldState(fullNameInput, fullNameFeedback, true);
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
        return setFieldState(emailInput, emailFeedback, false, 'Email không được để trống.');
    }
    if (!EMAIL_REGEX.test(value)) {
        return setFieldState(emailInput, emailFeedback, false, 'Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn).');
    }
    return setFieldState(emailInput, emailFeedback, true);
}

function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
        return setFieldState(passwordInput, passwordFeedback, false, 'Mật khẩu không được để trống.');
    }
    if (value.length < 6) {
        return setFieldState(passwordInput, passwordFeedback, false, 'Mật khẩu phải có ít nhất 6 ký tự.');
    }
    return setFieldState(passwordInput, passwordFeedback, true);
}

function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    if (!value) {
        return setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, 'Vui lòng nhập xác nhận mật khẩu.');
    }
    if (value !== passwordInput.value) {
        return setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, 'Mật khẩu xác nhận không khớp.');
    }
    return setFieldState(confirmPasswordInput, confirmPasswordFeedback, true);
}

function clearFormStatus() {
    formStatusEl.className = 'form-status';
    formStatusEl.textContent = '';
}

fullNameInput.addEventListener('input', function () {
    clearFormStatus();
    validateFullName();
});

emailInput.addEventListener('input', function () {
    clearFormStatus();
    validateEmail();
});

passwordInput.addEventListener('input', function () {
    clearFormStatus();
    validatePassword();
    if (confirmPasswordInput.value.length > 0 || confirmPasswordInput.classList.contains('error') || confirmPasswordInput.classList.contains('valid')) {
        validateConfirmPassword();
    }
});

confirmPasswordInput.addEventListener('input', function () {
    clearFormStatus();
    validateConfirmPassword();
});

registerForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    if (isFullNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
        formStatusEl.className = 'form-status success';
        formStatusEl.textContent = '✓ Đăng ký tài khoản thành công!';
    } else {
        clearFormStatus();
    }
});
