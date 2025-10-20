let fighters = ["🐒","🦋","🐘","🦒","🐶","🐱","🦁","🐻","🐸","🐢"]

let stageEl = document.getElementById("stage-el")
let fightBtn = document.getElementById("fight-btn")

fightBtn.addEventListener("click",function()
{
    let randomNumber1 = Math.floor(Math.random()*fighters.length)
    let randomNumber2 = Math.floor(Math.random()*fighters.length)

    firstFighter = fighters[randomNumber1]
    secondFighter = fighters[randomNumber2]

    stageEl.textContent = firstFighter + " vs "+ secondFighter
})