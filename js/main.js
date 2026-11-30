const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

const bookingForm = document.querySelector('#booking-form');
bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  const message = [
    'Halo PRIVÈ Barber On-Call, saya ingin mengajukan reservasi.',
    `Nama: ${formData.get('name')}`,
    `Layanan: ${formData.get('service')}`,
    `Tanggal: ${formData.get('date')}`,
    `Lokasi: ${formData.get('location')}`,
    '',
    'Mohon informasikan ketersediaan dan konfirmasi jadwal. Terima kasih.'
  ].join('\n');

  window.open(`https://wa.me/6288972690260?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
