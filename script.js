document.querySelectorAll(".produto").forEach(botao=>{

botao.addEventListener("click",function(){

botao.style.transform="scale(0.96)"

setTimeout(()=>{
botao.style.transform="scale(1)"
},150)

})

})

const nomes = [
"Lucas","Pedro","João","Matheus","Carlos",
"Felipe","Rafael","Bruno","Gabriel","André",
"Ricardo","Thiago","Eduardo","Gustavo"
]

const produtos = [
'"Gostosaa"',
'"Pacote de vídeos"',
'"Conteúdo VIP"',
'"Videos exclusivos"',
'"Grupo privado"'
]

const popup = document.getElementById("popup-compra")

function mostrarPopup(){

let nome = nomes[Math.floor(Math.random()*nomes.length)]
let produto = produtos[Math.floor(Math.random()*produtos.length)]

popup.innerHTML = `<span class="popup-nome">${nome}</span> acabou de comprar ${produto}`

popup.classList.add("show")

setTimeout(()=>{
popup.classList.remove("show")
},3000)

}

setInterval(()=>{
mostrarPopup()
},7000)