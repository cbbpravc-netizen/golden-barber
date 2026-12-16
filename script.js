
// Golden Barber — interações do site

const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

// Menu mobile
if (menuToggle && nav) {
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
}

// Impede selecionar datas anteriores
const dateInput = document.querySelector("#date");

if (dateInput) {
  const today = new Date();

  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  dateInput.min = localToday;
}

// Atualiza o ano
const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// WhatsApp da barbearia
const WHATSAPP_NUMBER = "556294672128";

// Formulário de agendamento
const bookingForm = document.querySelector("#bookingForm");
const formNote = document.querySelector("#formNote");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const name = document.querySelector("#clientName").value.trim();
    const service = document.querySelector("#service").value;
    const date = document.querySelector("#date").value;
    const message = document.querySelector("#message").value.trim();

    const formattedDate = new Date(`${date}T12:00:00`)
      .toLocaleDateString("pt-BR");

    const text = [
      "Olá! Gostaria de solicitar um agendamento na Golden Barber.",
      "",
      `Nome: ${name}`,
      `Serviço: ${service}`,
      `Data desejada: ${formattedDate}`,
      message ? `Observação: ${message}` : ""
    ].filter(Boolean).join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    // Abre o WhatsApp
    window.open(whatsappUrl, "_blank");
    
    if (formNote) {
      formNote.textContent = "Abrindo o WhatsApp...";
      formNote.classList.remove("warning");
    }
  });
}
