// Seleccionando los elementos del DOM
const inputMoneda = document.getElementById("moneda")
const inputDolares =  document.getElementById("dolares")
const inputEuros = document.getElementById("euros")
const inputPesos = document.getElementById("pesos")
const errorMessage = document.getElementById("error")
//Seleccionando Botones del DOM
const buttonConversaion = document.getElementById("conversion")
const buttonReboot = document.getElementById("reincio")

buttonConversaion.addEventListener("click", () => {
    errorMessage.innerText = ""
    const intMoneda = parseFloat(inputMoneda.value)
    console.log(intMoneda)
    if (isNaN(intMoneda) || intMoneda < 0) {
        errorMessage.innerText = "INGRESE NUMERO VALIDO"

        return false
    }

    inputDolares.value = intMoneda * 0.13
    inputEuros.value = intMoneda * 0.11
    inputPesos.value = intMoneda * 2.33
})

buttonReboot.addEventListener("click", () => {
    errorMessage.innerText = ""
    inputMoneda.value = ""
    inputDolares.value = 0.13
    inputEuros.value = 0.11
    inputPesos.value = 2.33
})