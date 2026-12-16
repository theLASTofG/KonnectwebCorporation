const planSwitcher = document.querySelector(".plan-switch");
const planButtons = [...planSwitcher.querySelectorAll("[data-plans]")];

function showPlans(category) {
  for (const button of planButtons) {
    const selected = button.dataset.plans === category;
    button.setAttribute("aria-pressed", String(selected));
    document.getElementById(button.dataset.plans).hidden = !selected;
  }
}

for (const button of planButtons) {
  button.addEventListener("click", () => showPlans(button.dataset.plans));
}

for (const link of document.querySelectorAll("[data-show-plans]")) {
  link.addEventListener("click", () => showPlans(link.dataset.showPlans));
}

showPlans("gestao");
planSwitcher.hidden = false;

const form = document.getElementById("briefing");
const business = document.getElementById("empresa");
const interest = document.getElementById("interesse");
const objective = document.getElementById("objetivo");
const result = document.getElementById("briefing-result");
const message = document.getElementById("mensagem");
const status = document.getElementById("copy-status");
const copyButton = document.getElementById("copy-message");

form.hidden = false;

for (const link of document.querySelectorAll("[data-interest]")) {
  link.addEventListener("click", () => {
    interest.value = link.dataset.interest;
    result.hidden = true;
  });
}

form.addEventListener("input", () => {
  business.setCustomValidity("");
  result.hidden = true;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = business.value.trim();
  if (!name) {
    business.setCustomValidity("Informe o nome da sua empresa.");
    business.reportValidity();
    return;
  }

  const goal = objective.value.trim();
  const lines = [
    "Olá, Konnect Web! Gostaria de conversar sobre uma proposta.",
    `Empresa: ${name}`,
    `Interesse: ${interest.value}`,
  ];
  if (goal) lines.push(`Objetivo: ${goal}`);
  message.value = lines.join("\n");
  status.textContent = "";
  result.hidden = false;
  message.focus();
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = "Mensagem copiada. Abra o Instagram e cole na conversa.";
  } catch {
    message.focus();
    message.select();
    status.textContent = "O texto está selecionado. Use a opção de copiar do seu dispositivo.";
  }
});
