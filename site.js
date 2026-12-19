const menu = document.getElementById('nav');
const toggle = document.getElementById('toggle');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('show', open);
}
toggle.addEventListener('click', () => showMenu(!menu.classList.contains('show')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('show')) {
    showMenu(false);
    toggle.focus();
  }
});
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-kind]');
const dialog = document.querySelector('dialog');
const story = document.getElementById('story');
for (const item of filters) {
  item.addEventListener('click', () => {
    for (const button of filters) button.setAttribute('aria-pressed',String(item===button));
    for (const project of projects) project.hidden = item.dataset.filter !== 'all' && project.dataset.kind !== item.dataset.filter;
  });
}
for (const project of projects) {
  const details = project.querySelector('details');
  const article = details.querySelector('div');
  const image = project.querySelector('img');
  const link = project.querySelector('.game-link');
  const button = document.createElement('button');
  button.className='open';
  button.textContent = 'Project details';
  button.setAttribute('aria-label','Project details for '+project.querySelector('h3').textContent);
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click', () => {
    const content = article.cloneNode(true);
    content.querySelector('h4').id = 'dialog-title';
    if (link) {
      const external = link.cloneNode(true);
      external.className='btn violet';
      content.append(external);
    }
    story.replaceChildren(image.cloneNode(true),content);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  details.replaceWith(button);
}
document.getElementById('dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
