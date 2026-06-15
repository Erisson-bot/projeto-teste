function irParaPagina() {
    window.location.href = "pagina2.html";
}
setTimeout(() => {
    const coracoes = document.querySelector(".coracoes");
    if (coracoes) {
        coracoes.style.animationPlayState = "paused";
    }
}, 6000);