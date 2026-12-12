function updateGreeting() {
    const currentHour = new Date().getHours();
    const greetingEl = document.getElementById('greeting');

    if (currentHour < 12) {
        greetingEl.textContent = 'Chào buổi sáng!';
    } else if (currentHour < 18) {
        greetingEl.textContent = 'Chào buổi chiều!';
    } else {
        greetingEl.textContent = 'Chào buổi tối!';
    }
}

function renderCalendar(day, month, year) {
    const dateObj = new Date(year, month - 1, day);
    if (
        dateObj.getFullYear() !== year ||
        dateObj.getMonth() !== month - 1 ||
        dateObj.getDate() !== day
    ) {
        alert('Ngày tháng năm không hợp lệ! Vui lòng kiểm tra lại.');
        return;
    }

    const formattedWeekday = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(dateObj);
    const weekdayText = formattedWeekday.charAt(0).toUpperCase() + formattedWeekday.slice(1);

    document.getElementById('display-year').textContent = year;
    document.getElementById('display-month').textContent = 'Tháng ' + month;
    document.getElementById('display-day').textContent = day;
    document.getElementById('display-weekday').textContent = weekdayText;
}

document.addEventListener('DOMContentLoaded', function () {
    updateGreeting();

    const today = new Date();
    const defaultDay = today.getDate();
    const defaultMonth = today.getMonth() + 1;
    const defaultYear = today.getFullYear();

    document.getElementById('input-day').value = defaultDay;
    document.getElementById('input-month').value = defaultMonth;
    document.getElementById('input-year').value = defaultYear;
    renderCalendar(defaultDay, defaultMonth, defaultYear);

    const calendarForm = document.getElementById('calendar-form');
    calendarForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const day = parseInt(document.getElementById('input-day').value, 10);
        const month = parseInt(document.getElementById('input-month').value, 10);
        const year = parseInt(document.getElementById('input-year').value, 10);

        renderCalendar(day, month, year);
    });
});