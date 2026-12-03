const btnpesquisarCEP = document.getElementById("btnpesquisar");
const btnlimparCEP = document.getElementById("btnlimpar");
const resultadoCEP = document.getElementById("resultado");

btnpesquisarCEP.addEventListener("click", event => {
    event.preventDefault();//impede que o navegador recarregue a página ao clicar no botão.
    const inputCEP = document.getElementById("cepInput");
    const valorCEP = inputCEP.value.trim();//Lê o texto e remove os espaços

    if (valorCEP === ""){
        alert("Por favor, insira um CEP válido.");
    }

    const url = `https://viacep.com.br/ws/${valorCEP}/json/`;
    fetch(url)//Dispara uma requisição ao servidor pedindo dados.
        .then(response => response.json()); //converte a resposta em objeto JS
        .then(data => {
            if (data.erro){
                alert("O CEP digitado será inválido!");
                console.error("O CEP digitado está inválido");
            }
        })

})