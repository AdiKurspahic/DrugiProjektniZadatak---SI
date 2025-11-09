const form = document.getElementById("eventForm");
const countdownDiv = document.getElementById("countdown");
const eventTitle = document.getElementById("eventTitle");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const finishedMsg = document.getElementById("finished");

let countdownInterval;
const stopButton = document.getElementById("stopButton");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("eventName").value;
  const date = document.getElementById("eventDate").value;

  if (!name || !date) return alert("Molimo unesite naziv i datum događaja.");

  const targetDate = new Date(date).getTime();

  eventTitle.textContent = "Odbrojavanje do: " + name;
  countdownDiv.style.display = "block";
  finishedMsg.textContent = "";

  if (countdownInterval) clearInterval(countdownInterval);

  countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      clearInterval(countdownInterval);
      daysEl.textContent = hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = "0";
      finishedMsg.textContent = " Događaj je stigao!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
  }, 1000);
});

stopButton.addEventListener("click", function() {
  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
    finishedMsg.textContent = "Odbrojavanje zaustavljeno.";
  }
});
