const showcase = document.querySelector("[data-showcase]");
const tabs = showcase.querySelector(".showcase-tabs");
const deviceTabs = [...tabs.querySelectorAll("[role=tab]")];
const caption = showcase.querySelector("[data-showcase-caption]");
const zoom = showcase.querySelector("[data-showcase-zoom]");
const sceneButton = showcase.querySelector("[data-showcase-scene]");
const desktopScreens = [...showcase.querySelectorAll("[data-screen]")];
const dialog = showcase.querySelector(".showcase-dialog");
const dialogImage = dialog.querySelector("img");
const dialogTitle = dialog.querySelector("h3");
const narrow = window.matchMedia("(max-width: 720px)");

let current = "";
let selectedByVisitor = false;
let scene = "conversation";

function updateCaption(image) {
  caption.textContent = `${image.dataset.caption} Dados de demonstração.`;
  zoom.href = image.src;
  dialogImage.alt = image.alt;
  dialogTitle.textContent = image.alt;
}

function selectDevice(device) {
  if (current === device) return;
  current = device;
  showcase.dataset.device = device;
  sceneButton.hidden = device !== "desktop";

  for (const tab of deviceTabs) {
    const active = tab.dataset.device === device;
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    panel.inert = !active;
    panel.tabIndex = active ? 0 : -1;
    panel.setAttribute("aria-hidden", String(!active));

    if (active) updateCaption(panel.querySelector('img:not([aria-hidden="true"])'));
  }
}

function useViewportDefault() {
  if (!selectedByVisitor) selectDevice(narrow.matches ? "mobile" : "desktop");
}

for (const tab of deviceTabs) {
  tab.addEventListener("click", () => {
    selectedByVisitor = true;
    selectDevice(tab.dataset.device);
  });
}

tabs.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const index = deviceTabs.findIndex((tab) => tab.dataset.device === current);
  const nextIndex = {
    ArrowLeft: (index + deviceTabs.length - 1) % deviceTabs.length,
    ArrowRight: (index + 1) % deviceTabs.length,
    Home: 0,
    End: deviceTabs.length - 1,
  }[event.key];

  if (nextIndex === undefined) return;
  event.preventDefault();
  selectedByVisitor = true;
  deviceTabs[nextIndex].focus();
  selectDevice(deviceTabs[nextIndex].dataset.device);
});

sceneButton.addEventListener("click", () => {
  scene = scene === "conversation" ? "routines" : "conversation";
  sceneButton.textContent = scene === "routines" ? "Voltar à conversa" : "Ver rotinas";

  for (const image of desktopScreens) {
    const active = image.dataset.screen === scene;
    image.setAttribute("aria-hidden", String(!active));
    if (active) updateCaption(image);
  }
});

zoom.addEventListener("click", (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.showModal) return;
  event.preventDefault();
  dialog.dataset.device = current;
  dialogImage.src = zoom.href;
  dialog.showModal();
  dialog.querySelector(".showcase-dialog-view").scrollTo(0, 0);
});

dialog.querySelector(".showcase-close").addEventListener("click", () => dialog.close());

useViewportDefault();
narrow.addEventListener("change", useViewportDefault);
tabs.hidden = false;
