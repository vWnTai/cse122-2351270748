const clubForm = document.getElementById('club-form');
const fullNameInput = document.getElementById('full-name');
const studentIdInput = document.getElementById('student-id');
const classSelect = document.getElementById('class-name');
const resultAlert = document.getElementById('result-alert');

clubForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!clubForm.checkValidity()) {
        clubForm.reportValidity();
        return;
    }

    const fullName = fullNameInput.value.trim();
    const studentId = studentIdInput.value.trim();
    const className = classSelect.value;
    const selectedSkill = clubForm.querySelector('input[name="skill"]:checked');
    const skillText = selectedSkill ? selectedSkill.value : '';

    resultAlert.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${className}) | Kỹ năng: ${skillText}`;
    resultAlert.classList.remove('d-none');
});

clubForm.addEventListener('reset', function () {
    resultAlert.classList.add('d-none');
    resultAlert.textContent = '';
});
