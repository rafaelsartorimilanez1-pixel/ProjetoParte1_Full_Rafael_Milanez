const cursos = [
    {nome: "Informáticac Básica", data: "20/04", horario:"14h"},
    {nome: "Celular", data: "22/04", horario:"10h"}
]

const form = document.getElementById("form");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(e) {
    e.preventDefault

    const nome = document.getElementById("nome").value;
    
    mensagem.textContent = `Obrigado, ${nome}! Inscrição realizada com sucesso.`;

    document.cookie = "nome=" + nome;
})

setTimeout(() => {
    alert("Bem-vindo á página!");
}, 2000);

console.log(document.cookie)