/*
 * Configuração da página. É o único arquivo que precisa ser editado para colocar no ar.
 */
window.CONFIG = {
  // Link do checkout da Hotmart (R$297, 12x de R$30,72). Todos os botões usam este link.
  checkoutUrl: "https://pay.hotmart.com/SEU-PRODUTO",

  // VTurb: ID da conta e dos dois players (o método manda subir a VSL duas vezes:
  // um arquivo para o tráfego, outro para a bio, para não misturar as métricas).
  // Ficam no código de incorporação da VTurb: scripts.converteai.net/<CONTA>/players/<PLAYER>/v4/player.js
  vturbConta: "",
  playerTrafego: "",
  playerBio: "",

  // Segundo exato em que a Fabi fala o preço (passo 8 da oferta).
  // Na página de tráfego, tudo abaixo do vídeo fica escondido até esse momento.
  segundoDoPreco: 1020,
};
