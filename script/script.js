const topbarToggle = document.querySelector(".topbar-toggle")
const topbarMenu = document.querySelector(".topbar-menu")

topbarToggle.addEventListener("click", () => {
    topbarToggle.classList.toggle("active")
    topbarMenu.classList.toggle("active")
})


const inputElem = document.querySelector(".calc-article__input")
const calcBtnLabel = document.querySelector(".calc-article__input--label")
const calcBtn = document.querySelector(".calc-btns__calc")
let calcBtnHasClicked = false
let calcBtnHasFocused = false

inputElem.addEventListener("input", () => {
    document.querySelector(".calc-article__result").textContent = eval(inputElem.value)
    console.log("[Input]\nBefore: " + inputElem.value + "\nAfter: " + eval(inputElem.value))
})

inputElem.addEventListener("focusout", () => {
    if (inputElem.value != "") {
        calcBtnLabel.textContent = ""
    }
})

inputElem.addEventListener("focusin", () => {
    if (inputElem.value != "") {
        calcBtnLabel.textContent = "Operation"
    }
})

calcBtn.addEventListener("click", () => {
    if (inputElem.value != "") {
        document.querySelector(".calc-article__result").textContent = eval(inputElem.value)
        console.log("[Button]\nBefore: " + inputElem.value + "\nAfter: " + eval(inputElem.value))
    }
})

function clearInput() {
    console.clear()
    console.log("Fuck you! :)")
    inputElem.value = "";
    calcBtnLabel.textContent = "Operation"
    document.querySelector(".calc-article__result").textContent = "Result will appear here!";
}