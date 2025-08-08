
const pool = [
  { title: 'Die Wilde', prompt: 'Erinnere dich an deine ungezähmte Kraft. Wo darf heute mehr Mut sein?' },
  { title: 'Der Sturm', prompt: 'Atme durch das Chaos. Was will gehen, damit Ruhe einzieht?' },
  { title: 'Die Quelle', prompt: 'Trinke aus deiner inneren Stille. Welches Bedürfnis ruft heute?' },
  { title: 'Die Hüterin', prompt: 'Setze eine sanfte Grenze. Was schützt heute deine Energie?' },
  { title: 'Die Gärtnerin', prompt: 'Kleine Pflege, große Wirkung. Was nährst du heute bewusst?' }
];
function drawCard(){
  const pick = pool[Math.floor(Math.random()*pool.length)];
  const out = document.getElementById('karte-out');
  out.innerHTML = `<div class="small subtle">Deine Karte</div>
  <div style="font-size:20px;font-weight:600;margin-top:2px">${pick.title}</div>
  <p class="subtle" style="margin-top:6px">${pick.prompt}</p>`;
}
