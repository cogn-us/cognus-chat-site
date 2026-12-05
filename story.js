const quoteOptions = [
  {
    id: "horizonte",
    supplier: "Horizonte Embalagens",
    amount: 2180,
    delivery: "Quinta",
    fitsDeadline: true,
  },
  { id: "ponto", supplier: "Ponto Kraft", amount: 2040, delivery: "Segunda", fitsDeadline: false },
  { id: "caixa", supplier: "Caixa & Cia", amount: 2360, delivery: "Quarta", fitsDeadline: true },
];

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});
const callDuration = 9200;
const callBeats = [0, 3600, 6700];
const chapters = ["Ligação", "Orçamentos", "Confirmação"];
const recommendedQuote = quoteOptions[0];

function mountStory(host, instance) {
  const id = `cc-story-${instance}`;
  const portrait = "media/lia.jpg";
  const quoteRows = quoteOptions
    .map(
      (quote) => `
        <label class="cc-story-quote" data-quote="${quote.id}">
          <span class="cc-story-quote-choice">
            <input type="radio" name="${id}-quote" value="${quote.id}" ${quote === recommendedQuote ? "checked" : ""}>
          </span>
          <span class="cc-story-quote-supplier">
            <strong>${quote.supplier}</strong>
            ${quote === recommendedQuote ? "<small>Recomendada pela Lia</small>" : ""}
          </span>
          <span class="cc-story-quote-price">${money.format(quote.amount)}</span>
          <span class="cc-story-quote-delivery">
            ${quote.delivery}${quote.fitsDeadline ? "" : "<small>Fora do prazo</small>"}
          </span>
        </label>`,
    )
    .join("");
  const chapterButtons = chapters
    .map(
      (chapter, index) => `
        <button class="cc-story-step" type="button" data-step="${index}" aria-controls="${id}-scene-${index}" ${index === 0 ? 'aria-current="step"' : index === 2 ? "disabled" : ""}>
          <span class="cc-story-step-progress" aria-hidden="true"><i></i></span>
          <span>${chapter}</span>
        </button>`,
    )
    .join("");

  host.innerHTML = `
    <div class="cc-story" data-playing="false">
      <div class="cc-story-window">
        <div class="cc-story-topline">
          <div class="cc-story-agent">
            <img class="cc-story-avatar" src="${portrait}" alt="" width="44" height="44">
            <span><strong>Lia</strong><small>Agente de compras</small></span>
          </div>
          <span class="cc-story-simulation">Demonstração</span>
        </div>

        <div class="cc-story-deck">
          <article class="cc-story-scene" id="${id}-scene-0" data-scene="0" aria-labelledby="${id}-heading-0">
            <div class="cc-story-scene-header">
              <div><span class="cc-story-tool">Compras</span><h2 id="${id}-heading-0" tabindex="-1">Cotação de 1.000 caixas kraft</h2></div>
            </div>
            <div class="cc-story-call-grid">
              <div class="cc-story-call">
                <div class="cc-story-call-status"><span>Ligação pelo WhatsApp</span><time data-call-clock aria-hidden="true">00:12</time></div>
                <img class="cc-story-call-portrait" src="${portrait}" alt="" width="126" height="126">
                <div class="cc-story-call-identity"><strong>Lia</strong><span>Falando com a Horizonte Embalagens</span></div>
                <div class="cc-story-wave" aria-hidden="true">${'<i class="cc-story-wave-bar"></i>'.repeat(25)}</div>
              </div>
              <div class="cc-story-transcript">
                <h3>Transcrição da ligação</h3>
                <div class="cc-story-line" data-call-line data-speaker="lia" data-active="true">
                  <small>Lia</small><p>Oi! Preciso de 1.000 caixas kraft de 30 por 20, com entrega até sexta. Qual fica o valor com frete?</p>
                </div>
                <div class="cc-story-line" data-call-line>
                  <small>Horizonte Embalagens</small><p>R$ 2.180 com frete. Entregamos na quinta.</p>
                </div>
                <div class="cc-story-line" data-call-line data-speaker="lia">
                  <small>Lia</small><p>Perfeito, vou levar essa condição para aprovação.</p>
                </div>
              </div>
            </div>
          </article>

          <article class="cc-story-scene" id="${id}-scene-1" data-scene="1" aria-labelledby="${id}-heading-1" aria-hidden="true" inert>
            <div class="cc-story-scene-header">
              <div><span class="cc-story-tool">1.000 caixas kraft · frete incluso</span><h2 id="${id}-heading-1" tabindex="-1">Três orçamentos recebidos</h2></div>
            </div>
            <div class="cc-story-quotes">
              <fieldset class="cc-story-quote-list">
                <legend class="cc-story-sr">Escolha um fornecedor</legend>
                <div class="cc-story-quote-head" aria-hidden="true">
                  <span></span><span>Fornecedor</span><span>Total</span><span>Entrega</span>
                </div>
                ${quoteRows}
              </fieldset>
              <div class="cc-story-decision">
                <p data-recommendation><strong>Lia</strong> recomenda a Horizonte. É o menor preço com entrega até sexta.</p>
                <button class="cc-story-approve" type="button">Aprovar orçamento</button>
              </div>
            </div>
          </article>

          <article class="cc-story-scene" id="${id}-scene-2" data-scene="2" aria-labelledby="${id}-heading-2" aria-hidden="true" inert>
            <div class="cc-story-scene-header">
              <div><span class="cc-story-tool">Compras</span><h2 id="${id}-heading-2" tabindex="-1">Você aprovou o orçamento</h2></div>
            </div>
            <div class="cc-story-receipt">
              <span class="cc-story-receipt-icon" aria-hidden="true">✓</span>
              <div class="cc-story-receipt-title">
                <strong data-approved-supplier></strong>
                <span>1.000 caixas kraft · frete incluso</span>
              </div>
              <dl class="cc-story-receipt-data">
                <div><dt>Total aprovado</dt><dd data-approved-price></dd></div>
                <div><dt>Entrega combinada</dt><dd data-approved-delivery></dd></div>
              </dl>
              <p class="cc-story-receipt-note">Lia registrou sua escolha na demonstração.</p>
            </div>
          </article>
        </div>
      </div>

      <div class="cc-story-controls">
        <button class="cc-story-play" type="button">
          <span data-play-icon aria-hidden="true">▶</span>
          <span data-play-label>Reproduzir</span>
        </button>
        <div class="cc-story-steps" role="group" aria-label="Etapas da demonstração">${chapterButtons}</div>
      </div>
      <p class="cc-story-sr" data-story-announcement role="status"></p>
    </div>`;

  const stage = host.querySelector(".cc-story");
  const play = host.querySelector(".cc-story-play");
  const playIcon = host.querySelector("[data-play-icon]");
  const playLabel = host.querySelector("[data-play-label]");
  const clock = host.querySelector("[data-call-clock]");
  const transcript = [...host.querySelectorAll("[data-call-line]")];
  const panels = [...host.querySelectorAll("[data-scene]")];
  const steps = [...host.querySelectorAll("[data-step]")];
  const progress = [...host.querySelectorAll(".cc-story-step-progress i")];
  const radios = [...host.querySelectorAll('input[type="radio"]')];
  const note = host.querySelector("[data-recommendation]");
  const announcement = host.querySelector("[data-story-announcement]");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let current = 0;
  let elapsed = 0;
  let activeLine = -1;
  let clockSecond = -1;
  let frame;
  let previousTime;
  let playing = false;
  let visible = true;
  let interacted = false;
  let userPlayback = false;

  function updateCall() {
    progress[0].style.transform = `scaleX(${Math.min(elapsed / callDuration, 1)})`;
    const second = Math.floor(elapsed / 1000) + 12;
    if (second !== clockSecond) {
      clockSecond = second;
      clock.textContent = `00:${second}`;
    }
    const line = callBeats.findLastIndex((beat) => elapsed >= beat);
    if (line !== activeLine) {
      activeLine = line;
      transcript.forEach((item, index) => {
        item.dataset.active = String(index === line);
        item.dataset.spoken = String(index <= line);
      });
    }
  }

  function selectedQuote() {
    return quoteOptions[radios.findIndex((radio) => radio.checked)];
  }

  function updateQuoteNote() {
    const quote = selectedQuote();
    note.innerHTML = quote.fitsDeadline
      ? "<strong>Lia</strong> recomenda a Horizonte. É o menor preço com entrega até sexta."
      : "<strong>Atenção ao prazo.</strong> A entrega da Ponto Kraft fica para segunda.";
  }

  function updatePlay() {
    stage.dataset.playing = String(playing && visible && !document.hidden);
    playIcon.textContent = playing ? "Ⅱ" : current ? "↺" : "▶";
    playLabel.textContent = playing
      ? "Pausar"
      : current
        ? "Rever ligação"
        : elapsed
          ? "Continuar"
          : "Reproduzir";
  }

  function cancelFrame() {
    if (frame !== undefined) window.cancelAnimationFrame(frame);
    frame = undefined;
    previousTime = undefined;
  }

  function pause() {
    playing = false;
    cancelFrame();
    updatePlay();
  }

  function selectScene(index, focus = false) {
    pause();
    current = index;
    if (index === 0) elapsed = 0;
    panels.forEach((panel, position) => {
      panel.inert = position !== index;
      panel.setAttribute("aria-hidden", String(position !== index));
      if (position === index) steps[position].setAttribute("aria-current", "step");
      else steps[position].removeAttribute("aria-current");
      progress[position].style.transform = `scaleX(${position < index || index === 2 ? 1 : 0})`;
    });
    if (index === 0) updateCall();
    updatePlay();
    if (focus) panels[index].querySelector("h2").focus({ preventScroll: true });
  }

  function tick(timestamp) {
    frame = undefined;
    if (previousTime !== undefined) elapsed += timestamp - previousTime;
    previousTime = timestamp;
    if (elapsed >= callDuration) {
      selectScene(1);
      if (userPlayback)
        announcement.textContent = "Três orçamentos recebidos. Escolha uma proposta para aprovar.";
      return;
    }
    updateCall();
    frame = window.requestAnimationFrame(tick);
  }

  function resume() {
    if (!playing || !visible || document.hidden || frame !== undefined) return;
    frame = window.requestAnimationFrame(tick);
  }

  function playCall(fromUser) {
    userPlayback = fromUser;
    if (current) {
      steps[2].disabled = true;
      radios[0].checked = true;
      updateQuoteNote();
      selectScene(0);
    }
    playing = true;
    updatePlay();
    resume();
  }

  steps.forEach((button, index) => {
    button.addEventListener("click", () => {
      interacted = true;
      selectScene(index);
    });
  });

  play.addEventListener("click", () => {
    interacted = true;
    if (playing) pause();
    else playCall(true);
  });

  for (const radio of radios) radio.addEventListener("change", updateQuoteNote);

  host.querySelector(".cc-story-approve").addEventListener("click", () => {
    const quote = selectedQuote();
    host.querySelector("[data-approved-supplier]").textContent = quote.supplier;
    host.querySelector("[data-approved-price]").textContent = money.format(quote.amount);
    host.querySelector("[data-approved-delivery]").textContent = quote.delivery;
    steps[2].disabled = false;
    selectScene(2, true);
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          if (
            entry.intersectionRatio >= 0.35 &&
            host.hasAttribute("data-story-autoplay") &&
            !motion.matches &&
            !interacted
          ) {
            interacted = true;
            playCall(false);
          }
          resume();
        } else cancelFrame();
        updatePlay();
      },
      { threshold: [0, 0.35] },
    ).observe(stage);
  }

  motion.addEventListener("change", ({ matches }) => {
    if (matches && playing && !userPlayback) pause();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelFrame();
    else resume();
    updatePlay();
  });

  selectScene(0);
}

document.querySelectorAll("[data-cognus-story]").forEach(mountStory);
