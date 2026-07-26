function updateClock() {
    console.log("Clock Updated");
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let colon = (seconds % 2 == 0) ? ":" : " ";
    let dayNumber = now.getDay();
    let date = now.getDate();
    let month = now.getMonth();
    let year = now.getFullYear();
    let currentHour = hours;
    let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
    ];
    let months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];
    let greeting = "";

    if (currentHour >= 5 && currentHour < 12) {
        greeting = "🌅 Good Morning";
    } else if (currentHour >= 12 && currentHour < 17) {
        greeting = "🌤 Good Afternoon";
    } else if (currentHour >= 17 && currentHour < 21) {
        greeting = "🌇 Good Evening";
    } else {
        greeting = "🌙 Good Night";
    }

    document.getElementById("greeting").innerHTML = greeting;

    let period = "AM";
    if (hours >= 12) {
        period = "PM";
    }
    if (hours > 12) {
        hours = hours - 12;
    }
    if (hours == 0) {
        hours = 12;
    }

    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');
    document.getElementById("time").innerHTML = hours + colon + minutes + colon + seconds + " " + period;
    document.getElementById("day").innerHTML = days[dayNumber];
    document.getElementById("date").innerHTML = date + " " + months[month] + " " + year;
}
updateClock();
setInterval(updateClock, 1000);
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }

});
