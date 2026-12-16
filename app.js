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

showPlans("gestao");
planSwitcher.hidden = false;

const form = document.getElementById("briefing");
const business = document.getElementById("empresa");
const interest = document.getElementById("interesse");
const objective = document.getElementById("objetivo");
const whatsappContact = document.getElementById("whatsapp-contact");

form.hidden = false;

business.addEventListener("input", () => {
  business.setCustomValidity("");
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
  const destination = new URL(whatsappContact.href);
  destination.searchParams.set("text", lines.join("\n"));
  window.location.assign(destination);
});
