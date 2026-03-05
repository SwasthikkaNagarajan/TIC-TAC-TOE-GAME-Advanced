const cells=document.querySelectorAll(".cell")

const startBtn=document.getElementById("startBtn")
const restartBtn=document.getElementById("restartBtn")
const backBtn=document.getElementById("backBtn")
const newGameBtn=document.getElementById("newGameBtn")

const overlay=document.getElementById("overlay")
const resultText=document.getElementById("resultText")
const winnerAvatar=document.getElementById("winnerAvatar")

const setup=document.getElementById("setup")
const game=document.getElementById("game")
const scoreboard=document.getElementById("scoreboard")

const info=document.getElementById("info")

let board=["","","","","","","","",""]
let current="X"
let gameActive=false
let vsAI=false

let scoreX=0
let scoreO=0

let players={
X:{name:"Player X",avatar:"https://i.pravatar.cc/100?img=1"},
O:{name:"Player O",avatar:"https://i.pravatar.cc/100?img=2"}
}

const winPatterns=[
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
]

startBtn.onclick=()=>{

let x=document.getElementById("playerXName").value
let o=document.getElementById("playerOName").value

if(x==="") return alert("Enter Player X name")

players.X.name=x

if(o===""){
vsAI=true
players.O.name="Computer 🤖"
}else{
players.O.name=o
}

document.getElementById("nameX").innerText=players.X.name
document.getElementById("nameO").innerText=players.O.name

setup.style.display="none"
game.style.display="flex"
scoreboard.style.display="flex"

gameActive=true

info.innerText=players[current].name+"'s Turn"

}

cells.forEach(cell=>{
cell.onclick=()=>{

let i=cell.dataset.i

if(board[i]!==""||!gameActive) return

playMove(i)

}
})

function playMove(i){

board[i]=current
cells[i].innerText=current

checkWinner()

if(vsAI && current==="O" && gameActive){
setTimeout(aiMove,500)
}

}

function aiMove(){

let empty=[]

board.forEach((v,i)=>{
if(v==="") empty.push(i)
})

let move=empty[Math.floor(Math.random()*empty.length)]

board[move]="O"
cells[move].innerText="O"

checkWinner()

}

function checkWinner(){

for(let p of winPatterns){

let[a,b,c]=p

if(board[a] && board[a]===board[b] && board[a]===board[c]){

cells[a].classList.add("win")
cells[b].classList.add("win")
cells[c].classList.add("win")

gameActive=false

let winner=current==="X"?players.X:players.O

showWinner(winner)

if(current==="X"){
scoreX++
document.getElementById("scoreX").innerText=scoreX
}else{
scoreO++
document.getElementById("scoreO").innerText=scoreO
}

return
}

}

if(!board.includes("")){
gameActive=false
showDraw()
return
}

current=current==="X"?"O":"X"

info.innerText=players[current].name+"'s Turn"

}

function showWinner(player){

resultText.innerText=player.name+" Wins 🎉"

winnerAvatar.src=player.avatar

overlay.classList.add("show")

}

function showDraw(){

resultText.innerText="It's a Draw 🤝"

winnerAvatar.src="https://cdn-icons-png.flaticon.com/512/5948/5948565.png"

overlay.classList.add("show")

}

function restart(){

board=["","","","","","","","",""]

cells.forEach(c=>{
c.innerText=""
c.classList.remove("win")
})

overlay.classList.remove("show")

current="X"
gameActive=true

info.innerText=players[current].name+"'s Turn"

}

restartBtn.onclick=restart
newGameBtn.onclick=restart

backBtn.onclick=()=>{
restart()
game.style.display="none"
scoreboard.style.display="none"
setup.style.display="block"
}