let carta = document.getElementById("cartaSi")
let cartaNo = document.getElementById("cartaNo")

function accionSi(){
    if (carta.style.display = "none"){
        carta.style.display = "block";
        cartaNo.style.display = "none";
    }
}
function accionNo(){
    if (carta.style.display === "block" || carta.style.display === "none"){
        carta.style.display = "none";
        cartaNo.style.display = "block";

    }
}

