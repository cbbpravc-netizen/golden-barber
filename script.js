
// Golden Barber — interações do site

const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// Impede selecionar datas anteriores ao dia atual

const dateInput = document.querySelector("#date");

const today = new Date();

const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
)
  .toISOString()
  .split("T")[0];

dateInput.min = localToday;

// Atualiza o ano automaticamente

document.querySelector("#year").textContent =
  new Date().getFullYear();

// Número de WhatsApp da barbearia
// Substitua pelo número real, somente dígitos.
// Exemplo fictício: 5562999999999

const WHATSAPP_NUMBER = "556294672128";

const bookingForm = document.querySelector("#bookingForm");

const formNote = document.querySelector("#formNote");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  if (WHATSAPP_NUMBER === "556294672128") {
    formNote.textContent =
      "Demonstração: configure o número de WhatsApp no arquivo script.js antes de usar os agendamentos.";

    formNote.classList.add("warning");

    return;
  }

  const name = document
    .querySelector("#clientName")
    .value.trim();

  const service = document.querySelector("#service").value;

  const date = document.querySelector("#date").value;

  const message = document
    .querySelector("#message")
    .value.trim();

  const formattedDate = new Date(`${date}T12:00:00`)
    .toLocaleDateString("pt-BR");

  const text = [
    "Olá! Gostaria de solicitar um agendamento na Golden Barber.",
    "",
    `Nome: ${name}`,
    `Serviço: ${service}`,
    `Data desejada: ${formattedDate}`,
    message ? `Observação: ${message}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?556294672128
    =${encodeURIComponent(text)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
