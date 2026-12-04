const input = document.querySelector(".article__input")
const topbarToggle = document.querySelector(".topbar-toggle")
const topbarMenu = document.querySelector(".topbar-menu")

topbarToggle.addEventListener("click", () => {
    topbarToggle.classList.toggle("active")
    topbarMenu.classList.toggle("active")
})

function calculator() {
    document.querySelector(".result").textContent = eval(input.value)
    console.log("Before: " + input.value + "\nAfter: " + eval(input.value))
}

input.addEventListener("input", calculator)

function clearInput() {
    console.clear()
    console.log("Fuck you! :)")
    document.querySelector(".article__input").value = "";
    document.querySelector(".result").textContent = "Result will appear here!";
}