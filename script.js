const commands = [
  { name: 'ban', desc: 'Prohíbe a un usuario', usage: ',ban @user 1h' },
  { name: 'timeout', desc: 'Silencia temporalmente', usage: ',timeout @user 10m' },
  // Añade tus comandos aquí
];

const $list = document.getElementById('cmd-list');
const $search = document.getElementById('search');

function render(list) {
  $list.innerHTML = list.map(cmd => `
    <div class="card">
      <h3>${cmd.name}</h3>
      <p>${cmd.desc}</p>
      <code>${cmd.usage}</code>
    </div>
  `).join('');
}

$search.addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  render(commands.filter(c => c.name.includes(q) || c.desc.includes(q)));
});

render(commands);
