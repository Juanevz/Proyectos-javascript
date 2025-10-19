function calcularBMI() {
    const peso = parseFloat(document.getElementById("peso").value)
    const altura = parseFloat(document.getElementById("altura").value) / 100
    
    if(peso && altura) {
        const bmi = (peso / (altura * altura)).toFixed(2)
        document.getElementById("resultado").textContent = `Tu BMI es: ${bmi}`
    } else {
        document.getElementById("resultado").textContent = `Por favor ingrese un valor valido`
    }

}