const previewImage = document.getElementById('preview-image');
const buttonBar = document.getElementById('button-bar');
const effectStatus = document.getElementById('effect-status');

function applyEffect(button) {
    const effectName = button.dataset.effect;
    const effectLabel = button.dataset.label;

    const currentActive = buttonBar.querySelector('.effect-btn.active');
    if (currentActive) {
        currentActive.classList.remove('active');
    }
    button.classList.add('active');

    previewImage.className = `preview-image effect-${effectName}`;
    effectStatus.textContent = `Hiệu ứng hiện tại: ${effectLabel}`;
}

buttonBar.addEventListener('click', function (event) {
    const button = event.target.closest('.effect-btn');
    if (!button) {
        return;
    }
    applyEffect(button);
});
