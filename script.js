const instagramUrl = "https://www.instagram.com/vuestro.brewlab/";
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
  nav.classList.toggle("is-open", !open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menú");
  nav.classList.remove("is-open");
}));

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;
document.querySelector("#year").textContent = today.getFullYear();

document.querySelector("#reservation-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const date = new Date(`${form.get("date")}T${form.get("time")}`);
  const formattedDate = new Intl.DateTimeFormat("es-GT", { dateStyle: "long" }).format(date);
  const notes = form.get("notes").trim();
  const message = [
    `Hola, Vuestro Brewlab. Quisiera consultar disponibilidad para una reserva:`,
    `Nombre: ${form.get("name")}`,
    `Personas: ${form.get("guests")}`,
    `Fecha: ${formattedDate}`,
    `Hora: ${form.get("time")}`,
    notes ? `Detalles: ${notes}` : "",
    "¿Me podrían confirmar si hay disponibilidad? Gracias."
  ].filter(Boolean).join("\n");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(message).catch(() => {});
  }
  const shareMessage = document.querySelector("#share-message");
  shareMessage.value = message;
  shareMessage.hidden = false;
  document.querySelector("#form-feedback").textContent = "Solicitud preparada. Si no se copió automáticamente, copia el mensaje de abajo y envíalo por Instagram para que el equipo confirme tu reserva.";
  window.open(instagramUrl, "_blank", "noopener,noreferrer");
});


