import './style.css';
import { config } from './config';
import { parisToday, staySummary, validateStay } from './stay';

const $ = <T extends HTMLElement>(selector: string) => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing element: ${selector}`);
  return element;
};
const menu = $<HTMLButtonElement>('.menu-toggle');
const mobileNav = $('#mobile-nav');
function closeMenu() { mobileNav.hidden = true; menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Ouvrir le menu'); }
menu.addEventListener('click', () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menu.focus(); } });
matchMedia('(min-width: 851px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
const header = $('.header');
const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 25);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

document.querySelectorAll<HTMLDialogElement>('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});

const cards = [...document.querySelectorAll<HTMLButtonElement>('[data-gallery]')];
const gallery = $<HTMLDialogElement>('#gallery-dialog');
let current = 0;
function showImage(index: number) {
  const visible = cards.filter(card => !card.hidden);
  current = (index + visible.length) % visible.length;
  const card = visible[current];
  const source = card.querySelector('img')!;
  const image = $<HTMLImageElement>('#lightbox-image');
  image.src = source.currentSrc || source.src;
  image.alt = source.alt;
  $('#lightbox-caption').textContent = source.alt;
  $('#lightbox-counter').textContent = `${current + 1} / ${visible.length}`;
}
cards.forEach(card => card.addEventListener('click', () => {
  showImage(cards.filter(item => !item.hidden).indexOf(card));
  gallery.showModal();
}));
$('.gallery-prev').addEventListener('click', () => showImage(current - 1));
$('.gallery-next').addEventListener('click', () => showImage(current + 1));
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); showImage(current + (event.key === 'ArrowRight' ? 1 : -1)); }
});
document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(filter => {
    filter.setAttribute('aria-pressed', String(filter === button));
    filter.classList.toggle('active', filter === button);
  });
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  $('.gallery-grid').classList.toggle('is-filtered', category !== 'all');
  $('.gallery-count').textContent = `${cards.filter(card => !card.hidden).length} images`;
}));

const filmDialog = $<HTMLDialogElement>('#film-dialog');
const video = $<HTMLVideoElement>('#villa-film');
document.querySelectorAll('[data-open-film]').forEach(button => button.addEventListener('click', () => {
  if (!video.getAttribute('src')) video.src = config.film;
  filmDialog.showModal();
  void video.play().catch(() => { /* Native controls remain available if playback requires another gesture. */ });
}));
filmDialog.addEventListener('close', () => video.pause());
video.addEventListener('error', () => { $('.video-error').hidden = false; });

const arrival = $<HTMLInputElement>('#arrival');
const departure = $<HTMLInputElement>('#departure');
const guests = $<HTMLSelectElement>('#guests');
arrival.min = parisToday();
departure.min = parisToday();
arrival.addEventListener('change', () => {
  if (arrival.value) {
    const next = new Date(`${arrival.value}T12:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    departure.min = next.toISOString().slice(0, 10);
  } else departure.min = parisToday();
});
const summary = $<HTMLTextAreaElement>('#stay-summary');
$('#stay-form').addEventListener('submit', event => {
  event.preventDefault();
  const stay = { arrival: arrival.value, departure: departure.value, guests: guests.value };
  const error = validateStay(stay);
  $('#stay-error').textContent = error || '';
  [arrival, departure, guests].forEach(field => field.removeAttribute('aria-invalid'));
  if (error) {
    const field = !arrival.value || arrival.value < parisToday() ? arrival : !departure.value || departure.value <= arrival.value ? departure : guests;
    field.setAttribute('aria-invalid', 'true'); field.focus(); return;
  }
  summary.value = staySummary(stay);
  $('#copy-status').textContent = '';
  $<HTMLDialogElement>('#stay-dialog').showModal();
});
$('#copy-summary').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(summary.value); $('#copy-status').textContent = 'Récapitulatif copié.'; }
  catch { summary.focus(); summary.select(); $('#copy-status').textContent = 'Le texte est sélectionné. Copiez-le avec le raccourci de votre appareil.'; }
});
$('#privacy-open').addEventListener('click', () => $<HTMLDialogElement>('#privacy-dialog').showModal());
$('#year').textContent = String(new Date().getFullYear());
