function startCountdown() {
    const deadline = new Date("2026-01-23T00:00:00").getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = deadline - now;

        if (difference <= 0) {
            document.getElementById("countdown").innerHTML = "Registration Closed";
            return;
        }

        const timeLeft = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };

        const countdownElement = document.getElementById("countdown");
        countdownElement.innerHTML = Object.entries(timeLeft)
            .map(([unit, value]) => `
                <div class="countdown-box">
                    <span class="countdown-value">${value}</span>
                    <div class="countdown-label">${unit}</div>
                </div>
            `)
            .join(" ");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

window.onload = startCountdown;