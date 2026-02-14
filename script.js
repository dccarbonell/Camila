const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const rainContainer = document.getElementById("rain-container");
const music = document.getElementById("music");

let rainInterval;

/* INICIAR LLUVIA SOLO EN PANTALLA 1 */
function startRain(){

    const images = [
        "images/snoopy.png",
        "images/garfield.png",
        "images/winnie.png"
    ];

    rainInterval = setInterval(()=>{

        const img = document.createElement("img");
        img.src = images[Math.floor(Math.random() * images.length)];
        img.classList.add("rain");

        img.style.left = Math.random() * 100 + "vw";
        img.style.animationDuration = (Math.random() * 2 + 3) + "s";

        rainContainer.appendChild(img);

        setTimeout(()=>{
            img.remove();
        },5000);

    },150);
}

/* DETENER LLUVIA */
function stopRain(){
    clearInterval(rainInterval);
    rainContainer.innerHTML = "";
}

/* ARRANCAR LLUVIA AL CARGAR */
startRain();

/* PASAR A SEGUNDA */
document.addEventListener("keydown", () => {

    screen1.classList.remove("active");
    screen2.classList.add("active");

    stopRain();

    music.play();

});

/* BOTON SI */
yesBtn.addEventListener("click", () => {
    screen2.classList.remove("active");
    screen3.classList.add("active");
});

/* 🔥 BOTON NO MÁS RÁPIDO Y RANDOM DENTRO DEL CUADRO */
noBtn.addEventListener("mouseenter", () => {

    const card = noBtn.closest(".card");

    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = cardRect.width - btnRect.width - 10;
    const maxY = cardRect.height - btnRect.height - 10;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

});
