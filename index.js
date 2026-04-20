// 📞 Substitua pelo número real (com código do país, sem + ou espaços)
const WHATSAPP_NUMBER = "244927549815";

const details = {
  buffet: {
    title: "Buffet Completo",
    tagline: "Experiência gastronómica memorável",
    price: "17.500 Kz / pessoa",
    items: [
      "Menu personalizado conforme o tema do evento",
      "Inclui louça, talheres e decoração de frutas",
      "Garçons",
      "Doce e salgados decoração de frutas",
      "Montagem e desmontagem incluídas",
    ],
  },
  rodizios: {
    title: "Rodízios",
    tagline: "Sabores servidos diretamente à sua mesa",
    price: "5.500 Kz / pessoa",
    items: [
      "Mais de 4 tipos de carnes selecionadas",
      "Inclui buffet de saladas e acompanhamentos",
      "Passadores treinados e uniformizados",
    ],
  },
  protocolo: {
    title: "Protocolo, Segurança & Assessoria da Noiva",
    tagline: "O cuidado completo para o seu grande dia",
    price: "400.000 Kz / pacote único",
    items: [
      "Recepção e acolhimento de convidados",
      "Equipa de segurança trajada e discreta",
      "Assessora pessoal da noiva durante todo o dia",
      "Cronograma e coordenação de fornecedores",
      "Gestão de imprevistos e contingências",
      "Reunião prévia de planeamento incluída",
      "Pacote único — não cobrado por pessoa",
    ],
  },
};

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

function openWhatsApp(text) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

function openModal(key) {
  const d = details[key];
  if (!d) return;
  modalBody.innerHTML = `
    <h3>${d.title}</h3>
    <p class="modal-tagline">${d.tagline}</p>
    <div class="modal-price"><strong>${d.price}</strong></div>
    <h4>O que está incluído</h4>
    <ul>${d.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    <button class="btn btn--primary" onclick="openWhatsApp('Olá Chimi Eventos! Gostaria de solicitar o serviço de *${d.title}* (${d.price}). Aguardo informações.'); closeModal();">
      💬 Solicitar via WhatsApp
    </button>
  `;
  modal.classList.add("is-open");
}

function closeModal() { modal.classList.remove("is-open"); }

// Eventos
document.querySelectorAll("[data-details]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.details));
});

document.querySelectorAll("[data-request]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const [name, price] = btn.dataset.request.split("|");
    openWhatsApp(`Olá Chimi Eventos! Gostaria de solicitar o serviço de *${name}* (${price}). Aguardo informações.`);
  });
});

document.getElementById("requestAll").addEventListener("click", () => {
  const message = `Olá Chimi Eventos! Tenho interesse em contratar *TODOS os serviços* para o meu evento:

• Buffet Completo — 17.500 Kz / pessoa
• Rodízios — 5.500 Kz / pessoa
• Protocolo, Segurança & Assessoria da Noiva — 400.000 Kz / pacote único

Gostaria de receber uma proposta personalizada com condições especiais. Aguardo o vosso contacto.`;
  openWhatsApp(message);
});

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});