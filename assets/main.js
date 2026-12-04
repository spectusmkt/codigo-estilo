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
