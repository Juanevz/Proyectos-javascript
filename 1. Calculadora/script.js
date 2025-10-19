function Calcular_Amor () {
    const name1 = document.getElementById("name1").value
    const name2 = document.getElementById("name2").value

    if(name1 && name2) {
        const hash  = (name1 + name2).split("").reduce((acc, char)=> acc + char.charCodeAt(0), 0)
        const loveporcentage = hash % 101
        document.getElementById("resultado").style.color = "green"
        document.getElementById("resultado").textContent =  `Tienes un ${loveporcentage}% de compatibilidad`
    }
    else {
        document.getElementById("resultado").style.color = "red"
        document.getElementById("resultado").textContent =  "Ingrese ambos nombres"
    }
}