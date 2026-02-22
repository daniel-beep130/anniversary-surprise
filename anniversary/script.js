document.addEventListener("DOMContentLoaded", () => {

    // ===== Countdown =====
    const anniversaryDate = new Date("2017-02-22");
    const countdown = document.getElementById("countdown");

    function updateTime() {
        const now = new Date();
        const diff = now - anniversaryDate;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const years = Math.floor(days / 365);
        const remainingDays = days % 365;
        countdown.innerHTML = `${years} Years & ${remainingDays} Days ❤️`;
    }
    updateTime();
    setInterval(updateTime, 1000);

    // ===== Smooth Scroll =====
    window.scrollToLetter = function() {
        document.getElementById("letter").scrollIntoView({behavior:"smooth"});
    }

    // ===== Start Screen & Music Fade-In =====
    const startScreen = document.getElementById("startScreen");
    const startBtn = document.getElementById("startBtn");
    const mainContent = document.getElementById("mainContent");
    const bgMusic = document.getElementById("bgMusic");

    function fadeInMusic(audio, targetVolume = 0.2, step = 0.01, intervalTime = 100) {
        if (!audio) return;

        audio.volume = 0; // start at 0
        audio.play().catch(err => console.log("Play blocked:", err));

        const fade = setInterval(() => {
            if (audio.volume < targetVolume) {
                audio.volume = Math.min(audio.volume + step, targetVolume);
            } else {
                clearInterval(fade);
            }
        }, intervalTime);
    }

    startBtn.addEventListener("click", () => {
        startScreen.style.display = "none";
        mainContent.style.display = "block";

        fadeInMusic(bgMusic, 0.2); // Fade to 20% volume
    });
});