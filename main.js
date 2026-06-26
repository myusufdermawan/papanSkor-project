const p1button = document.querySelector(`#button1`)
const p2button = document.querySelector(`#button2`)
const p1display = document.querySelector(`#display1`)
const p2display = document.querySelector(`#display2`)
const resetButton = document.querySelector(`#reset`)
const winbro =document.querySelector(`#winpoint`)

let p1score = 0
let p2score = 0
let winPoint = 5
let endGame = false


function reset () {
    endGame = false
    p1score = 0
    p2score = 0
    p1display.textContent = 0
    p2display.textContent = 0
}

p1button.addEventListener(`click`, function() {
    if (!endGame ){
         p1score += 1
         if (p1score === winPoint)
            endGame = true
    }
   
    p1display.textContent = p1score
})
p2button.addEventListener(`click`, function() {
    if (!endGame ){
         p2score += 1
         if (p2score === winPoint)
            endGame = true
    }
   
    p2display.textContent = p2score
})

resetButton.addEventListener(`click` , reset )

winbro.addEventListener (`change` , function (){
    winPoint = parseInt (this.value)
    reset ()
})