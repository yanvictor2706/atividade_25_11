async function carregarFrutas() {

    let resposta = await fetch("https://www.onepieceapi.com/api/devil-fruits");
    let dados = await resposta.json();

    let caixa = document.getElementById("lista frutas");


    dados.forEach((fruta) => {
        caixa.innerHTML += `
       <div class="card">
      <img src="${fruta.image_url}" alt="${fruta.name.en}">
      <h2>${fruta.name.en}</h2>
      </div>
        `;
    });
}


carregarFrutas();