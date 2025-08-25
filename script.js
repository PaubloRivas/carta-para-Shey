// Abrir/cerrar sobre
const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");

envoltura.addEventListener("click", () => {
    if (!envoltura.classList.contains("abierto")) {
        envoltura.classList.add("abierto");
        crearConfeti(50);
    } else {
        envoltura.classList.remove("abierto");
    }
});

// Confeti
function crearConfeti(cantidad){
    const colores = ['#ff0a54','#ff477e','#ff7096','#ff85a1','#fbb1b1','#f9bec7','#f6e0e8','#FFD700','#00BFFF'];
    for(let i=0;i<cantidad;i++){
        const confeti = document.createElement('div');
        confeti.className = 'confeti';
        confeti.style.left = Math.random()*window.innerWidth+'px';
        confeti.style.backgroundColor = colores[Math.floor(Math.random()*colores.length)];
        confeti.style.width = confeti.style.height = Math.random()*12+6+'px';
        confeti.style.animationDuration = Math.random()*2+2+'s';
        document.body.appendChild(confeti);
        setTimeout(()=> confeti.remove(), 4000);
    }
}