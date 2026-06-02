const form = document.getElementById("volunteerForm");
const mensagem = document.getElementById("mensagem");
const contadorElemento = document.getElementById("contador");

let contador = localStorage.getItem("contadorVoluntarios");

if(contador === null){
    contador = 0;
}

contadorElemento.textContent = contador;

const nomeSalvo = localStorage.getItem("nomeVoluntario");

if(nomeSalvo){
    mensagem.innerHTML =
    `Olá, ${nomeSalvo}! Você já está inscrito no projeto.`;
}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const email = document.getElementById("email").value;
    const doacao = document.getElementById("doacao").value;

    localStorage.setItem("nomeVoluntario", nome);
    localStorage.setItem("idadeVoluntario", idade);
    localStorage.setItem("emailVoluntario", email);
    localStorage.setItem("doacaoVoluntario", doacao);

    contador++;
    localStorage.setItem("contadorVoluntarios", contador);

    contadorElemento.textContent = contador;

    mensagem.innerHTML =
    `Obrigado, ${nome}! Sua inscrição foi registrada com sucesso.`;

    form.reset();
});