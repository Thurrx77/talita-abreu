/*
  CONFIGURAÇÃO:
  1. Coloque o número completo do WhatsApp abaixo, com código do país e DDD.
     Exemplo de formato: 5579999999999 (não use +, espaços ou traços).
  2. Salve a foto profissional da Talita nesta pasta com o nome foto-talita.jpg.
*/
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";

  themeToggle.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo escuro");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeColor?.setAttribute("content", isDark ? "#251f21" : "#f8f1f1");
}

const savedTheme = localStorage.getItem("talita-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("talita-theme", nextTheme);
});

const whatsappNumber = "5579991360038";
const message = "Olá, Talita! Vi seu site e gostaria de conversar sobre imóveis.";

const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappNumber && !whatsappNumber.includes("X")) {
  whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
} else {
  whatsappLink.href = "https://wa.me/";
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Adicione o número completo do WhatsApp da Talita no arquivo script.js.");
  });
}
