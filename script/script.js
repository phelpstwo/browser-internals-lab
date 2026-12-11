const topbarToggle = document.querySelector(".topbar-toggle")
const topbarMenu = document.querySelector(".topbar-menu")

function setMenu(open) {
    topbarMenu.classList.toggle("active", open)
    topbarToggle.classList.toggle("active", open)
    topbarToggle.setAttribute("aria-expanded", open)
}

topbarToggle.addEventListener("click", () => {
    setMenu(!topbarMenu.classList.contains("active"))
})

topbarMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
        setMenu(false)
    }
})

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        setMenu(false)
    }
})


const inputElem = document.querySelector(".calc-float-field__input")
const resultElem = document.querySelector(".calc-display__result")
const inputLabel = document.querySelector(".calc-float-field__input--label")

function calc() {
    try {
        resultElem.textContent = eval(inputElem.value)
    } catch {
        resultElem.textContent = "Invalid operation"
    }
}

inputElem.addEventListener("input", calc)
inputElem.addEventListener("focus", () => {
    if (inputElem.value != "") {
        inputLabel.textContent = "Operation"
    }
})

inputElem.addEventListener("blur", () => {
    if (inputElem.value != "") {
        inputLabel.textContent = ""
    }
})

function clearInput() {
    inputElem.value = ""
    resultElem.textContent = "Result will appear here!"
}