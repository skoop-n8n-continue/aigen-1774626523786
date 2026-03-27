(function() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const nextYearEl = document.getElementById('next-year');
    const countdownWrapper = document.getElementById('countdown-wrapper');
    const messageEl = document.getElementById('message');

    function updateCountdown() {
        const now = new Date();
        const currentYear = now.getFullYear();
        const nextYear = currentYear + 1;
        const newYearDate = new Date(`January 1, ${nextYear} 00:00:00`);

        // Update year in UI
        if (nextYearEl.innerText !== nextYear.toString()) {
            nextYearEl.innerText = nextYear;
        }

        const diff = newYearDate - now;

        if (diff <= 0) {
            // It's New Year!
            countdownWrapper.classList.add('hidden');
            messageEl.classList.remove('hidden');
            return;
        }

        const d = Math.floor(diff / 1000 / 60 / 60 / 24);
        const h = Math.floor(diff / 1000 / 60 / 60) % 24;
        const m = Math.floor(diff / 1000 / 60) % 60;
        const s = Math.floor(diff / 1000) % 60;

        daysEl.innerText = d.toString().padStart(2, '0');
        hoursEl.innerText = h.toString().padStart(2, '0');
        minutesEl.innerText = m.toString().padStart(2, '0');
        secondsEl.innerText = s.toString().padStart(2, '0');
    }

    // Run immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
})();
