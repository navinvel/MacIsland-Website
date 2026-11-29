const screenshots={
  island:{src:'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/island.png',title:'The Island',alt:'MacIsland The Island interface screenshot'},
  dashboard:{src:'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/dashboard.png',title:'Home Dashboard',alt:'MacIsland home dashboard screenshot'},
  music:{src:'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/music.png',title:'Music Player',alt:'MacIsland music player screenshot'},
  settings:{src:'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/settings.png',title:'Settings',alt:'MacIsland settings screenshot'}
};
const image=document.querySelector('#showcase-image');
const caption=document.querySelector('#image-caption-title');
document.querySelectorAll('.showcase-tab').forEach(button=>button.addEventListener('click',()=>{
  const item=screenshots[button.dataset.image]; if(!item)return;
  document.querySelectorAll('.showcase-tab').forEach(tab=>{const active=tab===button;tab.classList.toggle('active',active);tab.setAttribute('aria-selected',String(active));});
  image.style.opacity='0'; window.setTimeout(()=>{image.src=item.src;image.alt=item.alt;caption.textContent=item.title;image.style.opacity='1';},140);
}));
const menu=document.querySelector('.menu-toggle'); const nav=document.querySelector('.desktop-nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
