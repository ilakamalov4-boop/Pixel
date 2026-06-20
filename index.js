let app = document.querySelector('.app')
let blue = document.querySelector('.blue')
let yellow = document.querySelector('.yellow')
let green = document.querySelector('.green')
let orange = document.querySelector('.orange')
let purple = document.querySelector('.purple')
let pink = document.querySelector('.pink')
let white = document.querySelector('.white')
let black = document.querySelector('.black')
let brown = document.querySelector('.brown')
let gray = document.querySelector('.gray')
let red = document.querySelector('.red')
let choseColor = '';
let move = false;
blue.addEventListener('click', ()=>{ choseColor = 'blue'})
yellow.addEventListener('click', ()=>{ choseColor = 'yellow'})
green.addEventListener('click', ()=> {choseColor = 'green'})
orange.addEventListener('click', ()=> { choseColor = 'orange' })
purple.addEventListener('click', ()=> { choseColor = 'purple' })
pink.addEventListener('click', ()=>{ choseColor = 'pink'})
white.addEventListener('click', ()=> {choseColor = 'white'})
black.addEventListener('click', ()=>{ choseColor = 'black'})
brown.addEventListener('click', ()=> {choseColor = 'brown'})
gray.addEventListener('click', ()=> {choseColor = 'gray'})
red.addEventListener('click', ()=>{ choseColor = 'red'})
for (let i =0; i<50*50;i++ ){
    let div = document.createElement('div')
    div.classList.add('block')
    div.addEventListener ('click',(e)=>{
        console.log(choseColor);
    div.style.backgroundColor = choseColor;
    })
    div.addEventListener ('mouseUp',(e)=>{
        move=false
    })
    div.addEventListener ('mouseDown',(e)=>{
        move=true
    })
    div.addEventListener ('mouseOver',(e)=>{
        if (move==true){
            div.style.backgroundColor=choseColor
        }
    })
    app.append(div)
}
