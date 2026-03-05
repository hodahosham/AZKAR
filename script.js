window.onload = () => {

    // =================== DARK MODE ===================
    document.getElementById("modeToggle").addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

    // =================== DATE ===================
    const dateBox = document.getElementById("dateBox");
    const today = new Date();
    dateBox.textContent = today.toLocaleDateString("ar-EG", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    // =================== AZKAR ===================
    const azkarList = [
        "سبحان الله",
        "الحمد لله",
        "لا إله إلا الله",
        "الله أكبر"
    ];

    let azkarIndex = 0;
    const azkarText = document.getElementById("azkarText");
    azkarText.textContent = azkarList[0];

    document.getElementById("nextAzkar").onclick = () => {
        azkarIndex = (azkarIndex + 1) % azkarList.length;
        azkarText.textContent = azkarList[azkarIndex];
    };

    document.getElementById("resetAzkar").onclick = () => {
        azkarIndex = 0;
        azkarText.textContent = azkarList[azkarIndex];
    };

    // زرار تشغيل صوت الذكر
    window.playAzkarSound = function() {
        const sound = new Audio("https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3");
        sound.play().catch(() => {
            alert("اضغطي على أي زرار لتشغيل الصوت");
        });
    };

    // =================== TASBEEH ===================
    let counter = 0;
    const tasbeehCount = document.getElementById("tasbeehCount");

    document.getElementById("tasbeehBtn").onclick = () => {
        counter++;
        tasbeehCount.textContent = counter;
    };

    document.getElementById("resetTasbeeh").onclick = () => {
        counter = 0;
        tasbeehCount.textContent = counter;
    };

    // =================== PRAYER TIMES ===================
    let prayerData = {};

    async function getPrayerTimes(city = "Cairo") {
        let response = await fetch(
            `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt&method=5`
        );
        let data = await response.json();
        prayerData = data.data.timings;

        document.getElementById("prayerTimes").innerHTML = `
        <li>الفجر: ${prayerData.Fajr} <button onclick="window.open('https://www.google.com/search?q=timer+for+${prayerData.Fajr}', '_blank')">⏱️</button></li>
        <li>الظهر: ${prayerData.Dhuhr} <button onclick="window.open('https://www.google.com/search?q=timer+for+${prayerData.Dhuhr}', '_blank')">⏱️</button></li>
        <li>العصر: ${prayerData.Asr} <button onclick="window.open('https://www.google.com/search?q=timer+for+${prayerData.Asr}', '_blank')">⏱️</button></li>
        <li>المغرب: ${prayerData.Maghrib} <button onclick="window.open('https://www.google.com/search?q=timer+for+${prayerData.Maghrib}', '_blank')">⏱️</button></li>
        <li>العشاء: ${prayerData.Isha} <button onclick="window.open('https://www.google.com/search?q=timer+for+${prayerData.Isha}', '_blank')">⏱️</button></li>
        `;
    }

    // استدعاء الدالة عند فتح الصفحة
    getPrayerTimes();

};