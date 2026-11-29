const screenshotSet = {
  dashboard: {
    src: 'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/dashboard.png',
    title: 'Home Dashboard',
    alt: 'Real MacIsland home dashboard screenshot'
  },
  music: {
    src: 'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/music.png',
    title: 'Music & Audio',
    alt: 'Real MacIsland music and audio screenshot'
  },
  settings: {
    src: 'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/settings.png',
    title: 'Settings & Customization',
    alt: 'Real MacIsland settings screenshot'
  },
  battery: {
    src: 'https://raw.githubusercontent.com/navinvel/MacIsland-Releases/main/assets/screenshots/battery.png',
    title: 'Battery & Connected Devices',
    alt: 'Real MacIsland battery and connected devices screenshot'
  }
};

const previewImage = document.querySelector('#screen-image');
const previewTitle = document.querySelector('#screen-title');
const tabs = [...document.querySelectorAll('.showcase-tab')];

function selectScreenshot(key, button) {
  const item = screenshotSet[key];
  if (!item || !previewImage) return;
  tabs.forEach(tab => {
    const active = tab === button;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  previewImage.classList.add('is-loading');
  const nextImage = new Image();
  nextImage.onload = () => {
    previewImage.src = item.src;
    previewImage.alt = item.alt;
    previewTitle.textContent = item.title;
    previewImage.classList.remove('is-loading');
  };
  nextImage.onerror = () => {
    previewImage.classList.remove('is-loading');
  };
  nextImage.src = item.src;
}

tabs.forEach(tab => tab.addEventListener('click', () => selectScreenshot(tab.dataset.screen, tab)));

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));
}
