// ===== YOUR PROJECTS =====
// Each project needs:
//   title       - the project's name (shown at the top of its gallery, and read out by screen readers)
//   description - a short summary, shown under the title when the gallery opens
//   folder - where its images are, inside images/gallery/
//   images - the file names, in the order visitors see them. The FIRST one is the cover box.
//
// To add a project: copy one { ... } block, paste it below, and change the details.
// To change a cover: move the image you want to the top of that project's list.

const projects = [
  {
    title: 'The Future Creative',
    description:
      'Event campaign for The Future Creative, a creative conference in Lagos: launch poster, ticket and partner announcements, a call for volunteers, a three-day countdown and a thank-you post.',
    folder: 'images/gallery/the-future-creative',
    images: [
      'cd-tfc-main.jpg',
      'cd-tfc-ticket.jpg',
      'cd-tfc-partnership-partners.jpg',
      'cd-tfc-partnership-selar-logo.jpg',
      'cd-tfc-volunteer.jpg',
      'countdown-3days.jpg',
      'countdown-2days.jpg',
      'countdown-1day.jpg',
      'thank-you.jpg'
    ]
  },
  {
    title: 'Jesus Fest 3.0',
    description:
      'Full campaign for Jesus Fest 3.0, “Metamorphosis”: the main event flyer, individual speaker and minister posters, sponsorship and volunteer calls, and a daily countdown series.',
    folder: 'images/gallery/jesus-fest',
    images: [
      'transfiguration.jpg',
      'transfiguration-pst-godson.jpg',
      'transfiguration-min-covener.jpg',
      'transfiguration-min-blessing.jpg',
      'transfiguration-sponsorship.jpg',
      'transfiguration-volunteers.jpg',
      'transfiguration-15days.jpg',
      'transfiguration-14days.jpg',
      'transfiguration-13days.jpg',
      'transfiguration-12days.jpg',
      'transfiguration-11days.jpg',
      'transfiguration-10days.jpg'
    ]
  },
  {
    title: 'Brand With AB',
    description:
      'Social media content for Brand With AB, a branding programme for business owners: promotional flyers, monthly posts and educational carousels.',
    folder: 'images/gallery/brand-with-ab',
    images: [
      '10biz.jpg',
      '6m-2weeks-i.jpg',
      'a-business-can-have-customers-and-still-be-badly-built-slide-2.jpg',
      'ad-ca-2.jpg',
      'oct-ind.jpg',
      'oct-new-month.jpg',
      'the-learning-exp.jpg',
      'while-some-biz.jpg'
    ]
  },
  {
    title: 'QFixr',
    description:
      'Advertising designs for QFixr, a home repair service: ads that show everyday household problems and present QFixr as the quick, professional fix.',
    folder: 'images/gallery/qfixer',
    images: [
      'qfixr-ad10.jpg',
      'qfixr-ad4.jpg',
      'qfixr-ad5.jpg',
      'qfixr-ad5-8i.jpg',
      'qfixr-ad-qanda.jpg'
    ]
  }
];

// ===== You don't need to change anything below this line =====

const stage = document.getElementById('carousel-stage');
const dialog = document.getElementById('gallery');
const dialogTitle = document.getElementById('gallery-title');
const dialogDesc = document.getElementById('gallery-desc');
const dialogCount = document.getElementById('gallery-count');
const dialogImage = document.getElementById('gallery-image');
const thumbs = document.getElementById('gallery-thumbs');

let currentProject = null;
let currentIndex = 0;

// 1. Build the fanned carousel of cover cards.
// With only a few projects, the list is repeated so both sides of the fan are full.
let activeCard = 0; // which card is in the middle
const slots = [];
do {
  projects.forEach((project) => slots.push(project));
} while (slots.length < 7);

const cards = slots.map((project, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'carousel-card';

  const cover = document.createElement('img');
  cover.src = `${project.folder}/${project.images[0]}`;
  cover.alt = '';

  card.appendChild(cover);
  card.addEventListener('click', () => {
    if (index === activeCard) {
      openGallery(project); // middle card: open its gallery
    } else {
      activeCard = index;   // side card: turn it to the middle
      arrangeCards();
    }
  });

  stage.appendChild(card);
  return card;
});

// Give every card a position: 0 = middle, -1 / 1 = next to it, -2 / 2 = outer edges.
// The CSS (search "data-pos" in style.css) decides how each position looks.
function arrangeCards() {
  const total = cards.length;

  cards.forEach((card, index) => {
    let pos = (index - activeCard + total) % total;
    if (pos > total / 2) pos -= total; // cards past halfway go on the left

    if (pos > 2) pos = 3;   // hidden, waiting on the right
    if (pos < -2) pos = -3; // hidden, waiting on the left
    card.dataset.pos = pos;

    // Only the middle card can be reached with the Tab key; the arrows move the others.
    const isMiddle = pos === 0;
    card.tabIndex = isMiddle ? 0 : -1;
    if (isMiddle) {
      const project = slots[index];
      card.removeAttribute('aria-hidden');
      card.setAttribute('aria-label', `Open ${project.title} gallery (${project.images.length} designs)`);
    } else {
      card.setAttribute('aria-hidden', 'true');
      card.removeAttribute('aria-label');
    }
  });
}

function moveCarousel(step) {
  activeCard = (activeCard + step + cards.length) % cards.length;
  arrangeCards();
}

document.querySelector('.carousel-nav.prev').addEventListener('click', () => moveCarousel(-1));
document.querySelector('.carousel-nav.next').addEventListener('click', () => moveCarousel(1));

document.getElementById('carousel').addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') moveCarousel(-1);
  if (event.key === 'ArrowRight') moveCarousel(1);
});

let carouselTouchX = 0;
stage.addEventListener('touchstart', (event) => {
  carouselTouchX = event.touches[0].clientX;
}, { passive: true });

stage.addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - carouselTouchX;
  if (distance > 50) moveCarousel(-1);  // swiped right
  if (distance < -50) moveCarousel(1);  // swiped left
});

arrangeCards();

// 2. Open a project's gallery
function openGallery(project) {
  currentProject = project;
  dialogTitle.textContent = project.title;
  dialogDesc.textContent = project.description;

  // Small preview strip of every design in this project
  thumbs.innerHTML = '';
  project.images.forEach((file, index) => {
    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'gallery-thumb';
    thumb.setAttribute('aria-label', `Show design ${index + 1}`);

    const img = document.createElement('img');
    img.src = `${project.folder}/${file}`;
    img.alt = '';
    img.loading = 'lazy';

    thumb.appendChild(img);
    thumb.addEventListener('click', () => showImage(index));
    thumbs.appendChild(thumb);
  });

  dialog.showModal();
  showImage(0);
}

// 3. Show one design large
function showImage(index) {
  const total = currentProject.images.length;
  currentIndex = (index + total) % total; // wraps around: after the last comes the first

  dialogImage.src = `${currentProject.folder}/${currentProject.images[currentIndex]}`;
  dialogImage.alt = `${currentProject.title}, design ${currentIndex + 1} of ${total}`;
  dialogCount.textContent = `${currentIndex + 1} / ${total}`;

  thumbs.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
    const isActive = i === currentIndex;
    thumb.classList.toggle('active', isActive);
    if (isActive) {
      thumb.setAttribute('aria-current', 'true');
      thumb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    } else {
      thumb.removeAttribute('aria-current');
    }
  });
}

// 4. Buttons, keyboard arrows and phone swipes
document.querySelector('.gallery-nav.prev').addEventListener('click', () => showImage(currentIndex - 1));
document.querySelector('.gallery-nav.next').addEventListener('click', () => showImage(currentIndex + 1));
document.querySelector('.gallery-close').addEventListener('click', () => dialog.close());

dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
  // The Escape key closes the gallery automatically.
});

let touchStartX = 0;
dialogImage.addEventListener('touchstart', (event) => {
  touchStartX = event.touches[0].clientX;
}, { passive: true });

dialogImage.addEventListener('touchend', (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (distance > 50) showImage(currentIndex - 1);  // swiped right
  if (distance < -50) showImage(currentIndex + 1); // swiped left
});
