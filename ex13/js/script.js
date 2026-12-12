function getDigitImagePath(digit) {
    return 'images/0' + digit + '.gif';
}


function updateGreeting(hour) {
    const greetingEl = document.getElementById('greeting');

    if (hour < 12) {
        greetingEl.textContent = 'Chào buổi sáng!';
    } else if (hour < 18) {
        greetingEl.textContent = 'Chào buổi chiều!';
    } else {
        greetingEl.textContent = 'Chào buổi tối!';
    }
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hourTens = Math.floor(hours / 10);
    const hourOnes = hours % 10;

    const minuteTens = Math.floor(minutes / 10);
    const minuteOnes = minutes % 10;

    const secondTens = Math.floor(seconds / 10);
    const secondOnes = seconds % 10;

    document.getElementById('hour-tens').src = getDigitImagePath(hourTens);
    document.getElementById('hour-ones').src = getDigitImagePath(hourOnes);

    document.getElementById('minute-tens').src = getDigitImagePath(minuteTens);
    document.getElementById('minute-ones').src = getDigitImagePath(minuteOnes);

    document.getElementById('second-tens').src = getDigitImagePath(secondTens);
    document.getElementById('second-ones').src = getDigitImagePath(secondOnes);

    updateGreeting(hours);
}

updateClock();

setInterval(updateClock, 1000);