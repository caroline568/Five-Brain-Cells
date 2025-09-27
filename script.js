const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');
const links = document.querySelectorAll('#sidebar-links li');
const videoThumbs = document.querySelectorAll('.video-thumb');
const featuredSection = document.getElementById('featured-video-section');
const landingPage = document.getElementById('landing-page');
const backBtn = document.getElementById('back-btn');

// Sidebar toggle
menuBtn.addEventListener('click', () => {
  if (window.innerWidth <= 1024) {
    sidebar.classList.toggle('open');
  } else {
    sidebar.classList.toggle('collapsed');
  }
});

// Active sidebar link
links.forEach(link => {
  link.addEventListener('click', () => {
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Show featured video on thumbnail click
videoThumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    featuredSection.style.display = 'flex';
    landingPage.style.display = 'none';
  });
});

// Back button
backBtn.addEventListener('click', () => {
  featuredSection.style.display = 'none';
  landingPage.style.display = 'grid';
});









