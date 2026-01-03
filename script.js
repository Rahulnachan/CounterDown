let input = document.getElementById("timeInput")
let display = document.getElementById("display")

let startBtn = document.getElementById("startBtn")
let stopBtn = document.getElementById("stopBtn")
let resetBtn = document.getElementById("resetBtn")

let time = 0
let timerId = null

startBtn.addEventListener("click", function () {

    if (timerId !== null) {
        clearInterval(timerId)
    }

    time = Number(input.value)

    if (time <= 0) {
        alert("Please enter valid seconds")
        return
    }

    display.innerHTML = time

    timerId = setInterval(function () {
        time--
        display.innerHTML = time

        if (time === 0) {
            clearInterval(timerId)
        }
    }, 1000)
})

stopBtn.addEventListener("click", function () {
    clearInterval(timerId)
})

resetBtn.addEventListener("click", function () {
    clearInterval(timerId)
    time = 0
    display.innerHTML = "00"
    input.value = ""
})
