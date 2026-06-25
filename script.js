function responder(botao, correta) {
    let resultado =
        botao.parentElement.querySelector(".resultado");

    if (correta) {
        resultado.innerHTML =
            "✅ Correto! Muito bem!";
        resultado.style.color = "green";
    } else {
        resultado.innerHTML =
            "❌ Resposta incorreta. Tente novamente.";
        resultado.style.color = "red";
    }
}