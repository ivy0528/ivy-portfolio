
/* Load projects and render grid with filtering + lazy loading images */
const grid = document.getElementById('grid');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

async function fetchProjects(){
  try{
    const res = await fetch('projects.json');
    const data = await res.json();
    renderCards(data.projects);
    setupFilters(data.projects);
  }catch(e){
    console.error('projects.json 載入失敗：', e);
  }
}

function renderCards(items){
  grid.innerHTML = '';
  const frag = document.createDocumentFragment();
  items.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('data-tags', p.tags.join(' ').toLowerCase());

    const a = document.createElement('a');
    a.href = p.caseStudy || p.link || '#';
    a.target = p.caseStudy ? '_self' : '_blank';
    a.rel = 'noopener';

    const cover = document.createElement('div');
    cover.className = 'cover';
    cover.style.backgroundImage = `url(${p.cover})`;
    cover.role = 'img';
    cover.ariaLabel = p.title;

    const meta = document.createElement('div');
    meta.className = 'meta';
    const title = document.createElement('h3');
    title.className = 'title';
    title.textContent = p.title;
    const sub = document.createElement('p');
    sub.className = 'sub';
    sub.textContent = `${p.role} · ${p.year}`;

    const tags = document.createElement('div');
    tags.className = 'tags';
    p.tags.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      tags.appendChild(span);
    });

    meta.appendChild(title);
    meta.appendChild(sub);
    meta.appendChild(tags);
    a.appendChild(cover);
    a.appendChild(meta);
    card.appendChild(a);
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

function setupFilters(all){
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.setAttribute('aria-pressed','false'));
      btn.setAttribute('aria-pressed','true');
      const val = btn.dataset.filter;
      if (val === 'all'){ renderCards(all); return; }
      const filtered = all.filter(p => p.tags.map(t=>t.toLowerCase()).includes(val));
      renderCards(filtered);
    });
  });
}

document.addEventListener('DOMContentLoaded', fetchProjects);
