const { jsPDF } = window.jspdf;

const checkpoints = [
  { id: 1, title: "1 – O Início da Jornada", desc: "Quem é você como empreendedor?", badge: "Primeiro Passo", file: "checkpoint1.html" },
  { id: 2, title: "2 – Explorando o Território do Mercado", desc: "Qual o ambiente do seu negócio?", badge: "Explorador de Oportunidades", file: "checkpoint2.html" },
  { id: 3, title: "3 – Construindo o Modelo de Negócio", desc: "Como seu negócio gera valor?", badge: "Arquiteto do Negócio", file: "checkpoint3.html" },
  { id: 4, title: "4 – Gerenciando os Recursos", desc: "Seu negócio é sustentável financeiramente?", badge: "Guardião dos Recursos", file: "checkpoint4.html" },
  { id: 5, title: "Final Boss – A Grande Decisão", desc: "Seu negócio está pronto para investidores?", badge: "Empreendedor Visionário", file: "final-boss.html", isFinal: true }
];

let progress = JSON.parse(localStorage.getItem('empreendedorismo-progress')) || {};

function saveProgress(checkpointId, data = {}) {
  progress[checkpointId] = { completed: true, ...data };
  localStorage.setItem('empreendedorismo-progress', JSON.stringify(progress));
  if (window.location.pathname.includes('index.html')) renderCheckpoints();
}

function renderCheckpoints() {
  const container = document.getElementById('checkpoints-container');
  container.innerHTML = '';
  checkpoints.forEach(cp => {
    const isCompleted = progress[cp.id]?.completed;
    const el = document.createElement('div');
    el.className = `checkpoint ${isCompleted ? 'completed' : ''} ${cp.isFinal ? 'final-boss' : ''}`;
    el.innerHTML = `<h3>${cp.title}</h3><p>${cp.desc}</p><div class="badge">${cp.badge}${isCompleted ? ' ✅' : ''}</div>`;
    el.onclick = () => window.location.href = cp.file;
    container.appendChild(el);
  });
}

document.getElementById('accessibility-btn')?.addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
});

function goBack() {
  window.history.back();
}

function generateFinalPDF() {
  const doc = new jsPDF();
  doc.setFontSize(20);
  doc.text("Plano de Negócio Final", 20, 20);
  doc.setFontSize(12);
  doc.text("Projeto Empreendedorismo – Versão Local", 20, 30);
  let y = 50;
  checkpoints.forEach(cp => {
    const data = progress[cp.id];
    doc.setFontSize(14);
    doc.text(`${cp.title}`, 20, y);
    y += 10;
    if (data && data.notes) {
      doc.setFontSize(10);
      const split = doc.splitTextToSize(data.notes || "Não preenchido.", 170);
      split.forEach(line => {
        if (y > 280) { doc.addPage(); y = 20; }
        doc.text(line, 20, y); y += 6;
      });
    } else {
      doc.text("Status: Não concluído.", 20, y);
      y += 10;
    }
    y += 10;
  });
  doc.save("Plano_de_Negocio_Projeto_Empreendedorismo.pdf");
}

if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '/ProjetoEmpreendedorismo/') {
  renderCheckpoints();
}