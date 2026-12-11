const corTemaSalva = localStorage.getItem("corTema");

if (corTemaSalva) {
    document.documentElement.style.setProperty("--cor-tema", corTemaSalva);
}

const musica = document.getElementById("musica");
const botao = document.getElementById("playPauseBtn");
const iconeTocar = document.getElementById("iconeTocar");
const iconePausar = document.getElementById("iconePausar");
const controleVolume = document.getElementById("volumeControl");

function carregarVolume() {
    const volumeSalvo = localStorage.getItem("volume");
    const volume = volumeSalvo === null ? 0.5 : Number(volumeSalvo);
    musica.volume = Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.5;
    controleVolume.value = musica.volume;
}

carregarVolume();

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

