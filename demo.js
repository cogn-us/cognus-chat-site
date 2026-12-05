const routines = {
  atendimento: {
    actor: "Lia · Atendimento",
    title: "O orçamento está pronto.",
    description:
      "Um cliente pediu os preços de 12 itens. A Lia usou a tabela da loja para preparar o PDF e deixou o e-mail pronto para sua revisão.",
    time1: "09:10",
    step1: "Pedido recebido por e-mail",
    time2: "09:12",
    step2: "Preços conferidos na tabela da loja",
    time3: "09:14",
    step3: "Orçamento e e-mail preparados",
    step4: "Envio aprovado na simulação",
    action: "Aprovar envio",
    done: "Envio aprovado",
  },
  comercial: {
    actor: "Rafa · Comercial",
    title: "Três propostas pedem retorno.",
    description:
      "O Rafa encontrou propostas sem retorno desde a semana passada. Leu o histórico de cada cliente e deixou três mensagens preparadas.",
    time1: "08:30",
    step1: "Rotina iniciada no horário marcado",
    time2: "08:34",
    step2: "Três propostas encontradas no CRM",
    time3: "08:38",
    step3: "Mensagens preparadas para revisão",
    step4: "Mensagens aprovadas na simulação",
    action: "Aprovar mensagens",
    done: "Mensagens aprovadas",
  },
  operacoes: {
    actor: "Caio · Operações",
    title: "A entrega ficou para amanhã.",
    description:
      "O Caio comparou a planilha da semana com os pedidos no sistema. Ligou para o fornecedor pelo WhatsApp e confirmou a chegada dos dois pedidos amanhã às 10h.",
    time1: "09:06",
    step1: "Planilha de entregas revisada",
    time2: "09:08",
    step2: "Dois pedidos em atraso no sistema",
    time3: "09:14",
    step3: "Nova data confirmada por ligação no WhatsApp",
    step4: "Atualização dos pedidos aprovada na simulação",
    action: "Aprovar atualização",
    done: "Atualização aprovada",
  },
};

const tabList = document.querySelector(".demo-options");
const tabs = [...tabList.querySelectorAll("[role=tab]")];
const panel = document.querySelector("#demo-panel");
const fields = panel.querySelectorAll("[data-field]");
const approve = panel.querySelector("[data-approve]");
const approveLabel = approve.querySelector("[data-approve-label]");
const reset = panel.querySelector("[data-reset]");
const completedStep = panel.querySelector("[data-completed]");
const approved = new Set();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let selectedTab = tabs[0];

function renderRoutine() {
  const key = selectedTab.dataset.routine;
  const routine = routines[key];
  const isApproved = approved.has(key);

  for (const field of fields) {
    const name = field.dataset.field;
    if (name in routine) {
      field.textContent = routine[name];
    }
  }

  panel.setAttribute("aria-labelledby", selectedTab.id);
  panel.dataset.state = isApproved ? "approved" : "waiting";
  panel.querySelector('[data-field="outcome"]').textContent = isApproved
    ? routine.step4
    : "Aguardando aprovação";
  approveLabel.textContent = isApproved ? routine.done : routine.action;
  approve.setAttribute("aria-disabled", String(isApproved));
  reset.hidden = !isApproved;
  completedStep.hidden = !isApproved;
}

function selectTab(tab) {
  if (tab === selectedTab) {
    return;
  }
  selectedTab.setAttribute("aria-selected", "false");
  selectedTab.tabIndex = -1;
  selectedTab = tab;
  tab.setAttribute("aria-selected", "true");
  tab.tabIndex = 0;
  renderRoutine();
  if (!reducedMotion.matches) {
    panel.animate([{ opacity: 0.6 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
  }
}

tabList.addEventListener("click", (event) => {
  const tab = event.target.closest("[role=tab]");
  if (tab) {
    selectTab(tab);
  }
});

tabList.addEventListener("keydown", (event) => {
  const index = tabs.indexOf(selectedTab);
  const nextIndex = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];

  if (nextIndex === undefined) {
    return;
  }
  event.preventDefault();
  selectTab(tabs[nextIndex]);
  selectedTab.focus();
});

approve.addEventListener("click", () => {
  if (!approved.has(selectedTab.dataset.routine)) {
    approved.add(selectedTab.dataset.routine);
    renderRoutine();
    if (!reducedMotion.matches) {
      completedStep.animate(
        [
          { opacity: 0, transform: "translateY(-4px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 240, easing: "ease-out" },
      );
    }
  }
});

reset.addEventListener("click", () => {
  approved.delete(selectedTab.dataset.routine);
  renderRoutine();
  approve.focus();
});
