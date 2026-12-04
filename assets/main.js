(function () {
  var cfg = window.CONFIG || {};
  var params = new URLSearchParams(location.search);
  var ehBio = params.get("origem") === "bio";
  var forcarAberta = params.has("aberta"); // só para revisar a página: ?aberta

  // Links de checkout em todos os botões, repassando as UTMs da página.
  var destino = cfg.checkoutUrl || "#";
  if (location.search && destino.indexOf("http") === 0) {
    var url = new URL(destino);
    params.forEach(function (valor, chave) {
      if (chave !== "aberta" && chave !== "origem") url.searchParams.set(chave, valor);
    });
    destino = url.toString();
  }
  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    a.href = destino;
  });

  function abrirPagina() {
    document.body.classList.add("aberta");
  }

  // Player da VTurb (arquivo diferente para tráfego e bio).
  var playerId = ehBio ? cfg.playerBio : cfg.playerTrafego;
  var slot = document.getElementById("vsl");
  if (cfg.vturbConta && playerId && slot) {
    slot.innerHTML =
      '<vturb-smartplayer id="vid-' + playerId + '" style="display:block;margin:0 auto;width:100%;max-width:400px"></vturb-smartplayer>';
    var s = document.createElement("script");
    s.src = "https://scripts.converteai.net/" + cfg.vturbConta + "/players/" + playerId + "/v4/player.js";
    s.async = true;
    document.head.appendChild(s);
  }

  if (ehBio || forcarAberta) {
    abrirPagina();
    return;
  }

  // Tráfego: a página abre no segundo exato do preço.
  var player = slot && slot.querySelector("vturb-smartplayer");
  if (player) {
    player.addEventListener("player:ready", function () {
      if (typeof player.displayHiddenElements === "function") {
        player.displayHiddenElements(cfg.segundoDoPreco || 0, [".esconder"], { persist: true });
        // displayHiddenElements mostra os elementos; a classe cuida do resto do layout.
        var check = setInterval(function () {
          var el = document.querySelector(".esconder");
          if (el && getComputedStyle(el).display !== "none") {
            abrirPagina();
            clearInterval(check);
          }
        }, 1000);
      }
    });
  }
})();

// Carrossel de depoimentos: setas, pontos e arraste no celular.
document.querySelectorAll("[data-carrossel]").forEach(function (c) {
  var trilho = c.querySelector(".trilho");
  var cards = Array.prototype.slice.call(trilho.children);
  var pontos = c.querySelector("[data-pontos]");
  cards.forEach(function (card, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Depoimento " + (i + 1));
    b.addEventListener("click", function () { ir(i); });
    pontos.appendChild(b);
  });
  function atual() {
    var meio = trilho.scrollLeft + trilho.clientWidth / 2, melhor = 0, dist = Infinity;
    cards.forEach(function (card, i) {
      var d = Math.abs(card.offsetLeft - trilho.offsetLeft + card.offsetWidth / 2 - meio);
      if (d < dist) { dist = d; melhor = i; }
    });
    return melhor;
  }
  function ir(i) {
    i = (i + cards.length) % cards.length;
    var card = cards[i];
    trilho.scrollTo({ left: card.offsetLeft - trilho.offsetLeft - (trilho.clientWidth - card.offsetWidth) / 2 });
  }
  function marcar() {
    var a = atual();
    Array.prototype.forEach.call(pontos.children, function (p, i) { p.classList.toggle("ativo", i === a); });
  }
  c.querySelector("[data-anterior]").addEventListener("click", function () { ir(atual() - 1); });
  c.querySelector("[data-proximo]").addEventListener("click", function () { ir(atual() + 1); });
  trilho.addEventListener("scroll", function () { window.requestAnimationFrame(marcar); }, { passive: true });
  marcar();
});
