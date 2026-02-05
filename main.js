// Menu Hamburguer
const btn = document.getElementById("btn-hamburger");
const menu = document.getElementById("mobile-menu");
const closeBtn = document.querySelector(".close-btn");

function toggleMenu() {
    menu.classList.toggle("active");
}

btn.addEventListener("click", toggleMenu);
if(closeBtn) closeBtn.addEventListener("click", toggleMenu);

// Relógio no rodapé
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeString = `${hours}:${minutes}`;
    const clockElement = document.getElementById('clock');
    if (clockElement) clockElement.textContent = timeString;
    
    const yearElement = document.getElementById('ano');
    if (yearElement) yearElement.textContent = now.getFullYear();
}

setInterval(updateClock, 1000);
updateClock();