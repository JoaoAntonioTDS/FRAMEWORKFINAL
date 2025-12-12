const canvas = document.getElementById("areaJogo");
const ctx = canvas.getContext("2d");

let paredes = [];
let jogador = null;
let objetivo = null;
function carregarElementos() {
    document.querySelectorAll("retangulo").forEach(el => {
    const info = {
    x: +el.getAttribute("px"),
    y: +el.getAttribute("py"),
    w: +el.getAttribute("width"),
    h: +el.getAttribute("height"),
    cor: el.getAttribute("cor") || "#000"
    };

    if (el.hasAttribute("player")) {
        jogador = criarJogadorRet(info);
    } else {
        paredes.push(info);
    }
    });

    document.querySelectorAll("arco").forEach(el => {
const px = +el.getAttribute("px");
const py = +el.getAttribute("py");
const r = +el.getAttribute("raio");
const cor = el.getAttribute("cor") || "#000";

if (el.hasAttribute("player")) {
    jogador = criarJogadorCir(px, py, r, cor);
}

if (el.hasAttribute("fim")) {
    objetivo = { x: px, y: py, r, cor };
}
    });
}


function criarJogadorCir(x, y, r, cor) {
    return {
    x: x - r,
    y: y - r,
    raio: r * 0.8,     
    w: (r * 2) * 0.8,
    h: (r * 2) * 0.8,
        cor: cor,
        vel: 5,
        tipo: "cir"
    };
}

function criarJogadorRet(info) {
return {
    ...info,
    w: info.w * 0.7,    
    h: info.h * 0.7,
    vel: 5,
    tipo: "ret"
    };
}
function desenharParedes() {
    paredes.forEach(p => {
     
        ctx.fillStyle = p.cor;
        ctx.fillRect(p.x, p.y, p.w, p.h);

    ctx.strokeStyle = "#222";
    ctx.lineWidth = 2;  
    ctx.strokeRect(p.x, p.y, p.w, p.h);
});
}
function desenharObjetivo() {
 
    ctx.beginPath();
    ctx.arc(objetivo.x, objetivo.y, objetivo.r, 0, Math.PI * 2);
    ctx.fillStyle = objetivo.cor;
    ctx.shadowColor = objetivo.cor;
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
}

function desenharJogador() {
    if (jogador.tipo === "cir") {
        ctx.beginPath();
        ctx.arc(
    jogador.x + jogador.raio,
    jogador.y + jogador.raio,
    jogador.raio,
    0, Math.PI * 2
        );
    ctx.fillStyle = jogador.cor;
    ctx.fill();
} else {
        ctx.fillStyle = jogador.cor;
        ctx.fillRect(jogador.x, jogador.y, jogador.w, jogador.h);
    }
}
function colisao() {
    for (const p of paredes) {
    if (
        jogador.x < p.x + p.w &&
        jogador.x + jogador.w > p.x &&
        jogador.y < p.y + p.h &&
        jogador.y + jogador.h > p.y
        ) {
    const lados = [
        { lado: "esq", v: Math.abs(p.x - (jogador.x + jogador.w)) },
        { lado: "dir", v: Math.abs((p.x + p.w) - jogador.x) },
        { lado: "top", v: Math.abs(p.y - (jogador.y + jogador.h)) },
        { lado: "bot", v: Math.abs((p.y + p.h) - jogador.y) },
    ];

    lados.sort((a, b) => a.v - b.v);
    switch (lados[0].lado) {
        case "esq": jogador.x = p.x - jogador.w; break;
        case "dir": jogador.x = p.x + p.w; break;
        case "top": jogador.y = p.y - jogador.h; break;
        case "bot": jogador.y = p.y + p.h; break;
    }
    }
}
}
function ganhou() {
    const cx = jogador.x + jogador.w / 2;
    const cy = jogador.y + jogador.h / 2;
    const distancia = Math.hypot(cx - objetivo.x, cy - objetivo.y);

if (distancia < objetivo.r) {
    alert("Parabéns!");
    jogador.x = 30;
    jogador.y = 30;
}
}
function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    desenharParedes();
    desenharObjetivo();
    desenharJogador();
    colisao();
    ganhou();
    requestAnimationFrame(loop);
}
window.addEventListener("keydown", e => {
    const key = e.key;

    if (!jogador) return;
    if (key === "ArrowUp") jogador.y -= jogador.vel;
    if (key === "ArrowDown") jogador.y += jogador.vel;
    if (key === "ArrowLeft") jogador.x -= jogador.vel;
    if (key === "ArrowRight") jogador.x += jogador.vel;
});

carregarElementos();
loop();

