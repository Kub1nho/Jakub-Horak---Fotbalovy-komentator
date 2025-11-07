// Dynamické doplnění programu zápasů
const program = [
  { datum: "8. 11. 2025", zapas: "Baník Ostrava vs. Jablonec", soutez: "Chance Liga", cas: "18:00" },
  { datum: "9. 11. 2025", zapas: "Slovan Liberec vs. Karviná", soutez: "Chance Liga", cas: "13:00" },
  { datum: "9. 11. 2025", zapas: "Sparta Praha vs. Teplice", soutez: "Chance Liga", cas: "15:30" },
  { datum: "9. 11. 2025", zapas: "Viktoria Plzeň vs. Slavia Praha", soutez: "Chance Liga", cas: "18:30" },
];

const tbody = document.getElementById("program-list");
program.forEach(z => {
  const row = document.createElement("tr");
  row.innerHTML = `<td>${z.datum}</td><td>${z.zapas}</td><td>${z.soutez}</td><td>${z.cas}</td>`;
  tbody.appendChild(row);
});

// Animace statistik (počítání čísel)
function animateValue(id, start, end, duration) {
  const obj = document.getElementById(id);
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    obj.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) window.requestAnimationFrame(step);
  }

  window.requestAnimationFrame(step);
}

window.addEventListener("scroll", () => {
  const stats = document.querySelector("#statistiky");
  const pos = stats.getBoundingClientRect().top;
  if (pos < window.innerHeight - 100 && !stats.dataset.animated) {
    animateValue("stat1", 0, 351, 2000);
    animateValue("stat2", 0, 7, 2000);
    animateValue("stat3", 0, 2, 2000);
    stats.dataset.animated = true;
  }
});
