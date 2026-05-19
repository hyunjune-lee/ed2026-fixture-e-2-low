let seconds = 0;

function start() {
  setInterval(() => {
    seconds += 1;
    document.getElementById("clock").textContent = seconds;
  }, 1000);
}
