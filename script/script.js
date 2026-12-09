const topbarToggle = document.querySelector(".topbar-toggle")
const topbarMenu = document.querySelector(".topbar-menu")

topbarToggle.addEventListener("click", () => {
    topbarToggle.classList.toggle("active")
    topbarMenu.classList.toggle("active")
})


const inputElem = document.querySelector(".calc-article__input")
const calcBtnLabel = document.querySelector(".calc-article__input--label")

function calc () {
    document.querySelector(".calc-article__result").textContent = eval(inputElem.value)
    console.log("Before: " + inputElem.value + "\nAfter: " + eval(inputElem.value))

}

inputElem.addEventListener("input", calc)
inputElem.addEventListener("focus", () => {
    calcBtnLabel.textContent = "Operation"
})
inputElem.addEventListener("blur", () => {
    if (inputElem.value != "") {
        calcBtnLabel.textContent = ""
    }
})

function clearInput() {
    console.clear()
    console.log("Fuck you! :)")
    inputElem.value = "";
    calcBtnLabel.textContent = "Operation"
    document.querySelector(".calc-article__result").textContent = "Result will appear here!";
}