document.addEventListener("DOMContentLoaded", () => {
    mostrar("home");
    carregarFavoritos();
});

function mostrar(pagina) {
    document.querySelectorAll(".pagina").forEach(secao => {
        secao.classList.remove("ativa");
        secao.style.display = "none";
    });

    const ativa = document.getElementById(pagina);
    if (ativa) {
        ativa.classList.add("ativa");
        ativa.style.display = "block";

        //  ATIVA CONTADOR QUANDO FOR HOME
        if (pagina === "home") {
            iniciarContadores();
        }
    }
}


/* ASSISTIR */
function assistir(anime) {
    mostrar("assistir");

    const titulo = document.getElementById("tituloAnime");
    const video = document.getElementById("videoAnime");
    const spoiler = document.getElementById("spoilerTexto");

    const dados = {
        kamisama: {
            nome: "Kamisama Hajimemashita",
            video: "img/kamisamahajimemashita.mp4",
            spoiler: "Kamisama Hajimemashita (Kamisama Kiss) é sobre Nanami Momozono, uma estudante colegial que, após seu pai fugir das dívidas, perde a casa e acaba se tornando uma divindade da Terra, ganhando um templo e um familiar raposa-youkai, Tomoe, que a odeia a princípio, mas com o tempo se apaixona por ela, desenvolvendo uma relação de amor e dever enquanto Nanami lida com o mundo espiritual e seus próprios sentimentos."
        },
        bananafish: {
            nome: "Banana Fish",
            video: "img/banana fish.mp4",
            spoiler: "Banana Fish é um anime de ação e suspense sobre Ash Lynx, um jovem líder de gangue em Nova York, que investiga a misteriosa frase Banana Fish após seu irmão veterano da Guerra do Vietnã ser afetado por essa substância, desvendando uma complexa conspiração de máfia e tráfico de drogas, e formando uma improvável e profunda amizade com Eiji Okumura, um fotógrafo japonês que o ajuda a lidar com seu passado traumático e a lutar contra o chefe da máfia Dino Golzine."
        },
        darling: {
            nome: "Darling in the Franxx",
            video: "img/darling in the finxx.mp4",
            spoiler: "Darling in the FranXX é um anime mecha pós-apocalíptico que segue um grupo de jovens pilotos em sua luta pela sobrevivência contra criaturas gigantes."
        },
        apotecaria: {
            nome: "Diário de uma Apotecária",
            video: "img/diario de uma apotecaria.mp4",
            spoiler: "Diários de uma Apotecária (The Apothecary Diaries) conta a história de Maomao, uma jovem apotecária sequestrada e vendida como serva no palácio imperial, que usa seu vasto conhecimento de medicina e venenos para resolver mistérios médicos e intrigas da corte, chamando a atenção do belo eunuco Jinshi e se envolvendo em complexas tramas políticas."
        }
    };

    titulo.textContent = dados[anime].nome;
    video.src = dados[anime].video;
    spoiler.textContent = dados[anime].spoiler;
}

/* FAVORITOS */
let favoritos = [];

function favoritar(e, nome) {
    e.stopPropagation();
    if (!favoritos.includes(nome)) {
        favoritos.push(nome);
        salvarFavoritos();
        alert("Adicionado aos favoritos 💖");
    }
}

function salvarFavoritos() {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
    carregarFavoritos();
}

function carregarFavoritos() {
    favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const lista = document.getElementById("listaFavoritos");
    lista.innerHTML = "";
    favoritos.forEach(f => {
        const li = document.createElement("li");
        li.textContent = f;
        lista.appendChild(li);
    });
}

/* COMENTÁRIOS */
function enviarComentario() {
    const texto = document.getElementById("comentarioTexto");
    const lista = document.getElementById("listaComentarios");

    if (texto.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = texto.value;
    lista.appendChild(li);

    texto.value = "";
}

/* TEMA */
function toggleTema() {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
}

/* ===== LOGIN ===== */

function cadastrar() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        mostrarErro("Preencha todos os campos");
        return;
    }

    localStorage.setItem("usuario", JSON.stringify({ email, senha }));
    alert("Cadastro realizado 💖");
}

function login() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        mostrarErro("Usuário não cadastrado");
        return;
    }

    if (email === usuario.email && senha === usuario.senha) {
        localStorage.setItem("logado", "true");
        mostrar("home");
    } else {
        mostrarErro("Email ou senha inválidos");
    }
}

function mostrarErro(msg) {
    document.getElementById("loginErro").textContent = msg;
}

/* PROTEÇÃO DE ROTAS */
document.addEventListener("DOMContentLoaded", () => {
    const logado = localStorage.getItem("logado");

    if (logado === "true") {
        mostrar("home");
    } else {
        mostrar("login");
    }

    carregarFavoritos();
});

function logout() {
    localStorage.removeItem("logado");
    mostrar("login");
}

/* ===== CONTADOR ANIMADO ===== */
function iniciarContadores() {
    const contadores = document.querySelectorAll(".contador");

    contadores.forEach(contador => {
        contador.innerText = "0";

        const alvo = +contador.dataset.numero;
        let atual = 0;
        const incremento = Math.ceil(alvo / 80);

        const timer = setInterval(() => {
            atual += incremento;
            if (atual >= alvo) {
                contador.innerText = alvo;
                clearInterval(timer);
            } else {
                contador.innerText = atual;
            }
        }, 25);
    });
}

const frases = [
    "✨ Um mundo onde cada anime conta uma história",
    "💖 Romance, ação e emoção em um só lugar",
    "🌸 Para quem ama viver no universo otaku",
    "🎥 Assista, favorite e comente seus animes"
];

let indice = 0;
setInterval(() => {
    document.getElementById("fraseAnime").textContent = frases[indice];
    indice = (indice + 1) % frases.length;
}, 3000);


