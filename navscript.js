const corSalva = localStorage.getItem("corTema");
if (!corSalva) {
    document.getElementById("corConfig").showModal();
}

const corInput = document.getElementById("corFavorita");
if (corSalva) {
    corInput.value = corSalva;
    document.documentElement.style.setProperty("--cor-tema", corSalva);
}

corInput.addEventListener("input", function() {
    document.documentElement.style.setProperty('--cor-tema', corInput.value);
});

document.getElementById("corConfig").querySelector("form").addEventListener("submit", function() {
    localStorage.setItem("corTema", corInput.value);
});

const dialog = document.getElementById("cartaExpandida");

const cartas = document.querySelectorAll(".carta");
cartas.forEach(function(carta) {
    carta.addEventListener("click", function() {
        dialog.querySelector("h1").textContent = carta.querySelector("h1").textContent;
        dialog.showModal();
    });
});

const botaosubmit = document.getElementById("submit");
const respostaInput = document.getElementById("resposta");
const seloDialogo = document.getElementById("selo-dialogo");
botaosubmit.addEventListener("click", function(event) {
    if (respostaInput.value !== "我爱你" && respostaInput.value !== "我愛你") {
        event.preventDefault();
        document.getElementById("erromsg").textContent = "Você errou, tente novamente!";
    }
});

respostaInput.addEventListener("input", function() {
    const respostaCorreta = respostaInput.value === "我爱你" || respostaInput.value === "我愛你";
    seloDialogo.classList.toggle("desbloqueado", respostaCorreta);

    if (respostaCorreta) {
        document.getElementById("erromsg").textContent = "";
    }
});