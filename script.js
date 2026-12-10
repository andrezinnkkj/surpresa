const musica = document.getElementById("musica");
const botao = document.getElementById("playPauseBtn");
const iconeTocar = document.getElementById("iconeTocar");
const iconePausar = document.getElementById("iconePausar");
const controleVolume = document.getElementById("volumeControl");

carregarVolume();
function carregarVolume() {
    musica.volume = Number(localStorage.getItem("volume"))||0.5;
    controleVolume.value = musica.volume;
};
controleVolume.addEventListener("input", function() {
    musica.volume = Number(controleVolume.value);
});

controleVolume.addEventListener("change", function() {
    localStorage.setItem("volume", controleVolume.value);
});

botao.addEventListener("click", function(){
    if (musica.paused){
        musica.play();
    }
    else{
        musica.pause();
    }
})

function atualizarIcones() {
    const tocando = !musica.paused;
    iconeTocar.style.display = tocando ? "none" : "block";
    iconePausar.style.display = !tocando ? "none" : "block";
}

musica.addEventListener("play", atualizarIcones);
musica.addEventListener("pause", atualizarIcones);

