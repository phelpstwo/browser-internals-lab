let input = document.querySelector(".article__input")

function calculator() {
    document.querySelector(".result").textContent = eval(input.value)
    console.log("Before: " + input.value + "\nAfter: " + eval(input.value))
}

input.addEventListener("input", function calculator() {
    document.querySelector(".result").textContent = eval(input.value)
    console.log("Before: " + input.value + "\nAfter: " + eval(input.value))
})

function clearInput() {
    console.clear()
    console.log("Fuck you! :)")
    document.querySelector(".article__input").value = "";
    document.querySelector(".result").textContent = "Result will appear here!";
}