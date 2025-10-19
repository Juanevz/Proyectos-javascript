const rRange = document.getElementById("rRange")
const gRange = document.getElementById("gRange")
const bRange = document.getElementById("bRange")
const color_display = document.getElementById("color_display")
const rgbValue = document.getElementById("rgbValue")


function updateColor () {
    const r = rRange.value;
    const g = gRange.value;
    const b = bRange.value;

    const rgbStr = `RGB(${r},${g},${b})`;
    color_display.style.backgroundColor = rgbStr
    rgbValue.textContent = rgbStr
}

rRange.addEventListener("input", updateColor)
gRange.addEventListener("input", updateColor)
bRange.addEventListener("input", updateColor)


const boton_copiar = document.getElementById("boton_copiar")

boton_copiar.addEventListener("click", () =>{
   navigator.clipboard.writeText(rgbValue.textContent)
   .then(()=>{
    alert("color copiado al portapapeles")
   })


   .catch(err =>{
    console.log("No se pudo copiar el texto", err)
    alert("No se pudo copiar el texto")
   })

})

updateColor()