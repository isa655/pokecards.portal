
const enderecoAPI = "https://pokeapi.co/api/v2/type/";

var tipos = {
fogo: "fire",
agua: "water",
terra: "ground",
planta: "grass"
};

var traducaoTipos = {
fire: "Fogo",
water: "Água",
ground: "Terra",
grass: "Planta",
electric: "Elétrico",
poison: "Veneno",
flying: "Voador",
bug: "Inseto",
normal: "Normal",
fighting: "Lutador",
psychic: "Psíquico",
rock: "Pedra",
ice: "Gelo",
ghost: "Fantasma",
dragon: "Dragão",
dark: "Noturno",
steel: "Metal",
fairy: "Fada"
};

// BUSCAR OS POKÉMON
async function buscarPokemon(elemento) {

var lista = document.querySelector(".lista-pokemon");
var carregando = document.querySelector(".carregando");

if (lista == null) {
return;
}

try {

carregando.textContent = "Carregando Pokémon...";
lista.innerHTML = "";

var resposta = await fetch(enderecoAPI + tipos[elemento]);

if (!resposta.ok) {
throw new Error("Erro ao buscar os Pokémon.");
}

var dados = await resposta.json();

var selecionados = dados.pokemon.slice(0, 6);

var respostas = await Promise.all(
selecionados.map(function(item) {
return fetch(item.pokemon.url);
})
);

var pokemon = await Promise.all(
respostas.map(function(resposta) {
if (!resposta.ok) {
throw new Error("Erro ao carregar Pokémon.");
}

return resposta.json();
})
);

carregando.textContent = "";

pokemon.forEach(function(item) {
criarCarta(item, lista);
});

} catch (erro) {

console.log(erro);

carregando.textContent =
"Não foi possível carregar os Pokémon. Tente novamente.";
}
}

// CRIAR AS CARTAS
function criarCarta(pokemon, lista) {

var carta = document.createElement("article");

carta.classList.add("carta");

var imagem = pokemon.sprites.other["official-artwork"].front_default;

var tiposPokemon = "";

pokemon.types.forEach(function(item) {

var nomeTipo = item.type.name;
var nomeTraduzido = traducaoTipos[nomeTipo];

tiposPokemon +=
"<span class='tipo tipo-" + nomeTipo + "'>" +
nomeTraduzido +
"</span>";

});

carta.innerHTML = `
<p class="numero-pokemon">#${pokemon.id}</p>

<img src="${imagem}" alt="Imagem do Pokémon ${pokemon.name}">

<h3>${pokemon.name}</h3>

<div>${tiposPokemon}</div>

<div class="informacoes">
<p>Altura: ${pokemon.height / 10} m</p>
<p>Peso: ${pokemon.weight / 10} kg</p>
<p>HP: ${pokemon.stats[0].base_stat}</p>
</div>
`;

lista.appendChild(carta);
}

// IDENTIFICAR O ELEMENTO DA PÁGINA
var elemento = document.body.dataset.tipo;

if (elemento && tipos[elemento]) {
buscarPokemon(elemento);
}
   

