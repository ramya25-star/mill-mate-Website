// Shrink the menu bar a little once the page scrolls.
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// The APK only installs on Android. On an iPhone, explain instead of downloading a file it can't open.
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
document.querySelectorAll('[data-apk]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (isIOS) {
      e.preventDefault();
      alert('This download is for Android phones. The iPhone app is coming soon to the App Store.');
    }
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
