const nomes = ["Ana", "João", "Carlos"];
const btn = document.getElementById("btn");

nomes.forEach((nomes) => {
    console.log("Olá " + nomes + ", seja bem-vindo(a)!");
})

btn.addEventListener("click", ()=> {
    nomes.forEach((nomes) => {
    alert("Olá " + nomes + ", seja bem-vindo(a)!");
})
})