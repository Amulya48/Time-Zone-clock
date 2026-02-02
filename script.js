let selectedTimeZone = "Asia/Kolkata";

document.getElementById("timezone").addEventListener("change", function () {
    selectedTimeZone = this.value;
    updateClock();
});

function updateClock() {
    const now = new Date();

    const timeString = now.toLocaleString("en-US", {
        timeZone: selectedTimeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    const dateString = now.toLocaleDateString("en-US", {
        timeZone: selectedTimeZone,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    document.getElementById("time").innerText = timeString;
    document.getElementById("date").innerText = dateString;
}

setInterval(updateClock, 1000);
updateClock();
