function mostrarNumeros() {
  let limite = Number(document.getElementById("limite").value);
  let saida = document.getElementById("saida");
  saida.innerText = "";

  if (limite >= 1 && limite <= 10) {
    for (let i = 1; i <= limite; i = i + 1) {
      saida.innerText += i + "\n";
    }
  } else {
    saida.innerText = "Limite inválido";
  }
}

document.getElementById("executar").addEventListener("click", mostrarNumeros);
