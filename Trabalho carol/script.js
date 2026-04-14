let audio = document.getElementById("audio");
let titulo = document.getElementById("titulo");
let capa = document.getElementById("capa");

let musicas = [
  {
    nome: "Vagabundo Também Ama - Oriente",
    arquivo: "vagabundo_tambem_ama.mp3",
    capa: "capa1.jpg"
  },
  {
    nome: "Linda, Louca e Mimada - Oriente",
    arquivo: "linda_louca_mimada.mp3",
    capa: "capa2.jpg"
  }
];

let index = 0;

// inicia com a primeira música
carregarMusica();

function carregarMusica() {
  audio.src = musicas[index].arquivo;
  titulo.innerText = musicas[index].nome;
  capa.src = musicas[index].capa;
}

function tocar() {
  audio.play();
}

function pausar() {
  audio.pause();
}

function proxima() {
  index = (index + 1) % musicas.length;
  carregarMusica();
  audio.play();
}

function voltar() {
  index = (index - 1 + musicas.length) % musicas.length;
  carregarMusica();
  audio.play();
}