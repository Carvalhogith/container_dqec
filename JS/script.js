const card = document.querySelector(".card");

document.getElementById("fechar").addEventListener("click", () => {

    card.style.display = "none";

});

document.getElementById("voltar").addEventListener("click", () => {

    alert("Voltando para a página anterior...");

    window.history.back();

});