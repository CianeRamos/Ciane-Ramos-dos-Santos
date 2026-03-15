// seleciona o formulário pelo ID
const form = document.getElementById("formContato");


form.addEventListener("submit", function(event) {

    // impede o envio real do formulário
    event.preventDefault();

    // pega os valores digitados
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    // verifica se todos os campos foram preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    // simula envio da mensagem
    alert("Mensagem enviada com sucesso!");

    // limpa o formulário depois do envio
    form.reset();
});