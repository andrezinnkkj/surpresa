document.getElementById("corConfig").showModal();
document.querySelectorAll(".carta");

const corInput = document.getElementById("corFavorita");

corInput.addEventListener("input", function() {
    document.documentElement.style.setProperty('--cor-tema', corInput.value);
});

const dialog = document.getElementById("cartaExpandida");

const cartas = document.querySelectorAll(".carta");
cartas.forEach(function(carta) {
    carta.addEventListener("click", function() {
        dialog.querySelector("h1").textContent = "abcd";
        dialog.showModal();
    });
});