window.onload = () => {
    let palabrasSecretas = ["Almeria","Cadiz","Cordoba","Granada","Huelva","Jaen","Malaga","Sevilla"];
    let vidas=5;
    let letrasAdivinadas = [];
    let palabraSecreta=palabrasSecretas[Math.floor(Math.random() * palabrasSecretas.length)].toLocaleLowerCase();
    let palabraSinAdivinar = document.getElementById("adivina");
    const alfabeto = document.getElementById("alfabeto");
    let pVidas=document.getElementById("vidas");
    pVidas.innerHTML="Vidas restantes: "+vidas;
    mostrarPalabra();
    alfabeto.addEventListener("click", (e) => {
        if (e.target.tagName == "BUTTON"){
            if (palabraSecreta.includes(e.target.id)) {
                e.target.style.backgroundColor = "green";
                letrasAdivinadas.push(e.target.id);
            } else {
                e.target.style.backgroundColor = "red";
                vidas--;
                pVidas.innerHTML = "Vidas restantes: " + vidas;
            }
            e.target.disabled = true;
            mostrarPalabra();
            if (vidas <= 0) {
                pVidas.innerHTML = "Vidas restantes: "+vidas+"<br><b>Has perdido</b>";
                desactivarAlfabeto();
                reiniciar();
            }
        }
    });
    function mostrarPalabra() {
        let palabraOculta = "";
        palabraSecreta.split("").forEach(letra => {
            if (letrasAdivinadas.includes(letra)) {
                palabraOculta += letra + "";
            } else {
                palabraOculta += "_";
            }
        });

        palabraSinAdivinar.innerHTML = palabraOculta.split("").join(" ");;
        if(palabraOculta==palabraSecreta){
            pVidas.innerHTML="Vidas restantes: "+vidas+"<br><b>Has ganado</b>";
            desactivarAlfabeto();
            reiniciar();
        }
    }
    function reiniciar(){
        let btn=document.createElement("button");
        let espacioReiniciar=document.getElementById("espacioReiniciar");
        btn.innerHTML="Reiniciar";
        btn.id = "reiniciar";
        espacioReiniciar.appendChild(btn)
        btn.addEventListener("click",()=>{
            espacioReiniciar.removeChild(btn);
            vidas=5;
            pVidas.innerHTML="Vidas restantes: "+vidas;
            reiniciarAlfabeto();
            palabraSecreta=palabrasSecretas[Math.floor(Math.random() * palabrasSecretas.length)].toLocaleLowerCase();
            letrasAdivinadas = [];
            mostrarPalabra();
        })
    }
    function desactivarAlfabeto() {
        alfabeto.querySelectorAll("button").forEach(btn => {
            btn.disabled = true;
        });
    }
    function reiniciarAlfabeto(){
        alfabeto.querySelectorAll("button").forEach(btn => {
            btn.disabled = false;
            btn.style.backgroundColor="white";
        });
    }
};