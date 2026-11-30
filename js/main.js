const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

// Primary navigation: accessible toggle, close on link selection, and close on desktop resize.
menuToggle?.addEventListener('click', () => {
  const isOpen = navigation?.classList.toggle('is-open') ?? false;
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});
document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  });
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    navigation?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
});

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}
const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

// Use the supplied brand artwork in the fixed masthead and footer.
document.querySelectorAll('.brand img, .footer__logo').forEach((logo) => {
  logo.src = 'assets/images/logo-prive.jpg';
  logo.alt = 'Logo PRIVÈ Barber On-Call';
});

// Editorial lookbook: portrait artwork carries its own typography, so preserve the full image.
const galleryGrid = document.querySelector('.gallery__grid');
const lookbookImages = [
  { src:'craft.png', alt:'CRAFT — editorial portrait menampilkan detail potongan rambut dan karakter PRIVÈ.' },
  { src:'silhouette.png', alt:'SILHOUETTE — potret monokrom dengan siluet dan bentuk rambut yang tegas.' },
  { src:'blending-is-an-art.png', alt:'BLENDING IS AN ART — editorial tentang gradasi dan teknik blending rambut.' },
  { src:'sovereign.png', alt:'SOVEREIGN — potret editorial PRIVÈ dengan gaya klasik dan karakter berwibawa.' },
  { src:'age-refines.png', alt:'AGE REFINES — editorial potret yang merayakan ketegasan dan keanggunan lintas usia.' },
  { src:'worth-every-unhurried-moment.png', alt:'WORTH EVERY UNHURRIED MOMENT — editorial tentang waktu dan pengalaman grooming privat.' },
  { src:'composure.png', alt:'COMPOSURE — potret monokrom yang menampilkan komposisi dan grooming yang tenang.' },
  { src:'not-every-cut.jpg', alt:'NOT EVERY CUT — editorial potret hasil tata rambut dengan karakter khas PRIVÈ.' }
];
if (galleryGrid) {
  galleryGrid.replaceChildren(...lookbookImages.map((item, index) => {
    const figure = document.createElement('figure');
    figure.className = `gallery__item gallery__item--editorial gallery__item--${index + 1}`;
    const frame = document.createElement('div');
    frame.className = 'gallery__image gallery__image--editorial';
    const image = document.createElement('img');
    image.src = `assets/images/${item.src}`;
    image.alt = item.alt;
    image.loading = index < 2 ? 'eager' : 'lazy';
    image.decoding = 'async';
    frame.append(image);
    figure.append(frame);
    return figure;
  }));
  galleryGrid.setAttribute('aria-label', 'Galeri editorial PRIVÈ Barber On-Call');
}

// Keep partnership content visible after FAQ, with a direct route in the footer.
const partnership = document.querySelector('#investors');
const faq = document.querySelector('#faq');
if (partnership) {
  partnership.hidden = false;
  partnership.removeAttribute('aria-hidden');
  ['display', 'visibility', 'opacity', 'height'].forEach((property) => partnership.style.removeProperty(property));
  if (faq && partnership.previousElementSibling !== faq) faq.insertAdjacentElement('afterend', partnership);
}
const footerMeta = document.querySelector('.footer__meta');
if (footerMeta) {
  const footerLinks = [
    ['#investors', 'Pengembangan & Kemitraan'],
    ['#policy', 'Ketentuan Layanan'],
    ['#privacy', 'Pemberitahuan Privasi']
  ];
  footerLinks.forEach(([href, label]) => {
    if (!footerMeta.querySelector(`a[href="${href}"]`)) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      footerMeta.append(link);
    }
  });
}

// Remove the former named sub-area reference while retaining the general service coverage.
document.querySelectorAll('.faq-list p').forEach((paragraph) => {
  paragraph.textContent = paragraph.textContent
    .replace('PRIVÈ melayani wilayah Malang dan sekitarnya, termasuk area seperti Pakis, sesuai jangkauan serta ketersediaan.', 'PRIVÈ melayani wilayah Malang dan sekitarnya, sesuai jangkauan serta ketersediaan.')
    .replace('PRIVÈ melayani wilayah Malang dan sekitarnya, termasuk area seperti Pakis, sesuai jangkauan dan ketersediaan.', 'PRIVÈ melayani wilayah Malang dan sekitarnya, sesuai jangkauan dan ketersediaan.');
});

// Accessible legal drawer. Content remains reachable from the footer and booking consent.
const legalDialog = document.createElement('dialog');
legalDialog.className = 'legal-drawer';
legalDialog.setAttribute('aria-label', 'Ketentuan layanan dan pemberitahuan privasi PRIVÈ');
legalDialog.innerHTML = `
  <div class="legal-drawer__panel">
    <header class="legal-drawer__header"><div><p class="eyebrow">PRIVÈ · INFORMASI</p><h2 class="legal-drawer__title">Ketentuan Layanan</h2></div><button class="legal-drawer__close" type="button" aria-label="Tutup panel">×</button></header>
    <div class="legal-drawer__tabs" role="tablist" aria-label="Informasi legal"><button type="button" id="legal-tab-terms" role="tab" aria-controls="legal-panel-terms" aria-selected="true">Ketentuan Layanan</button><button type="button" id="legal-tab-privacy" role="tab" aria-controls="legal-panel-privacy" aria-selected="false">Pemberitahuan Privasi</button></div>
    <div class="legal-drawer__body">
      <section id="legal-panel-terms" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-terms" tabindex="0">
        <p class="legal-drawer__lead">Panduan agar setiap sesi berlangsung jelas, aman, dan saling menghormati.</p>
        <article class="legal-drawer__article"><h3>Reservasi & jadwal</h3><div><p>Formulir atau pesan WhatsApp adalah pengajuan jadwal, bukan konfirmasi. Reservasi berlaku setelah PRIVÈ mengonfirmasi paket, tanggal, sesi, waktu, lokasi, dan biaya perjalanan bila berlaku. Kapasitas harian maksimal enam sesi (Sesi 1–6). Perubahan jadwal mengikuti ketersediaan dan harus dikonfirmasi.</p></div></article>
        <article class="legal-drawer__article"><h3>Tarif & lokasi</h3><div><p>Reguler Rp100.000 dan VIP Styling Rp150.000. Biaya perjalanan, bila ada, disepakati sebelum reservasi dikonfirmasi. Klien menyiapkan area kerja yang aman, cukup terang, dan kondusif. PRIVÈ dapat menjadwalkan ulang atau menghentikan sesi bila kondisi lokasi tidak memungkinkan layanan yang aman.</p></div></article>
        <article class="legal-drawer__article"><h3>Dokumentasi & hak cipta</h3><div><p>Foto, video, dan konten hasil produksi PRIVÈ adalah karya berhak cipta PRIVÈ. Dokumentasi yang menampilkan klien atau ruang privat hanya dilakukan dengan persetujuan. Klien dapat menolak dokumentasi tanpa memengaruhi layanan. Penggunaan komersial oleh pihak lain memerlukan izin tertulis.</p></div></article>
        <article class="legal-drawer__article"><h3>Tanggung jawab</h3><div><p>PRIVÈ bertanggung jawab atas pengerjaan sesuai paket dan kebersihan alat. Hasil dipengaruhi kondisi rambut awal serta preferensi yang disepakati. Klien diminta menyampaikan alergi atau sensitivitas yang diketahui. PRIVÈ tidak bertanggung jawab atas kondisi yang tidak diinformasikan, barang pribadi di luar pengawasan langsung, atau keadaan di luar kendali yang wajar.</p></div></article>
      </section>
      <section id="legal-panel-privacy" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-privacy" tabindex="0" hidden>
        <p class="legal-drawer__lead">Informasi reservasi digunakan secara terbatas untuk mengatur layanan.</p>
        <article class="legal-drawer__article"><h3>Data & penggunaan</h3><div><p>Data yang Anda masukkan meliputi nama, alamat/lokasi, paket, tanggal, sesi, dan catatan. Data digunakan untuk memeriksa ketersediaan dan mengoordinasikan kunjungan serta biaya perjalanan bila berlaku.</p></div></article>
        <article class="legal-drawer__article"><h3>Penyimpanan & permintaan</h3><div><p>Data tidak diperjualbelikan dan disimpan selama diperlukan untuk menangani reservasi atau kewajiban yang berlaku. WhatsApp dan penyedia hosting dapat memproses data sesuai kebijakan mereka. Untuk permintaan akses, koreksi, atau penghapusan, hubungi <a href="mailto:privebarberoncall@gmail.com">privebarberoncall@gmail.com</a>.</p></div></article>
        <article class="legal-drawer__article"><h3>Penafian</h3><div><p>Informasi situs bersifat informatif. Bagian Pengembangan & Kemitraan bukan penawaran investasi maupun jaminan imbal hasil.</p></div></article>
      </section>
    </div>
  </div>`;
document.body.append(legalDialog);
const legalTitle = legalDialog.querySelector('.legal-drawer__title');
const termsTab = legalDialog.querySelector('#legal-tab-terms');
const privacyTab = legalDialog.querySelector('#legal-tab-privacy');
const termsPanel = legalDialog.querySelector('#legal-panel-terms');
const privacyPanel = legalDialog.querySelector('#legal-panel-privacy');
let lastLegalTrigger = null;
function selectLegalPanel(type) {
  const isPrivacy = type === 'privacy';
  termsPanel.hidden = isPrivacy;
  privacyPanel.hidden = !isPrivacy;
  termsTab.setAttribute('aria-selected', String(!isPrivacy));
  privacyTab.setAttribute('aria-selected', String(isPrivacy));
  termsTab.tabIndex = isPrivacy ? -1 : 0;
  privacyTab.tabIndex = isPrivacy ? 0 : -1;
  legalTitle.textContent = isPrivacy ? 'Pemberitahuan Privasi' : 'Ketentuan Layanan';
  legalDialog.querySelector('.legal-drawer__body').scrollTop = 0;
}
termsTab.addEventListener('click', () => selectLegalPanel('terms'));
privacyTab.addEventListener('click', () => selectLegalPanel('privacy'));
legalDialog.querySelector('.legal-drawer__close').addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', (event) => { if (event.target === legalDialog) legalDialog.close(); });
legalDialog.addEventListener('close', () => lastLegalTrigger?.focus({ preventScroll:true }));
legalDialog.querySelectorAll('[role="tab"]').forEach((tab) => tab.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const next = tab === termsTab ? privacyTab : termsTab;
  next.click();
  next.focus();
}));
document.addEventListener('click', (event) => {
  const trigger = event.target.closest('a[href="#policy"], a[href="#privacy"]');
  if (!trigger) return;
  event.preventDefault();
  lastLegalTrigger = trigger;
  const isPrivacy = trigger.getAttribute('href') === '#privacy';
  selectLegalPanel(isPrivacy ? 'privacy' : 'terms');
  if (!legalDialog.open) legalDialog.showModal();
  (isPrivacy ? privacyTab : termsTab).focus({ preventScroll:true });
});

// Booking details become a readable WhatsApp request; legal consent is explicit.
const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  if (!bookingForm.querySelector('[name="legalConsent"]')) {
    const consent = document.createElement('label');
    consent.className = 'legal-consent';
    consent.innerHTML = '<input type="checkbox" name="legalConsent" required><span>Saya telah membaca <a href="#policy">Ketentuan Layanan</a> dan <a href="#privacy">Pemberitahuan Privasi</a>.</span>';
    const submit = bookingForm.querySelector('button[type="submit"]');
    bookingForm.insertBefore(consent, submit || null);
  }
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const formData = new FormData(bookingForm);
    const notes = String(formData.get('notes') || '').trim();
    const message = [
      'Halo PRIVÈ Barber On-Call, saya ingin mengajukan reservasi.', '',
      `Nama: ${formData.get('name')}`,
      `Alamat/Lokasi: ${formData.get('location')}`,
      `Paket: ${formData.get('service')}`,
      `Tanggal: ${formData.get('date')}`,
      `Sesi: ${formData.get('session')}`,
      `Catatan: ${notes || 'Tidak ada'}`, '',
      'Mohon konfirmasi jadwal dan biaya perjalanan apabila berlaku. Terima kasih.'
    ].join('\n');
    window.open(`https://wa.me/6288972690260?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

if (!document.querySelector('link[data-refinements]')) {
  const refinementStyles = document.createElement('link');
  refinementStyles.rel = 'stylesheet';
  refinementStyles.href = 'css/refinements.css';
  refinementStyles.dataset.refinements = 'true';
  document.head.append(refinementStyles);
}
if (!document.querySelector('link[data-lookbook]')) {
  const lookbookStyles = document.createElement('link');
  lookbookStyles.rel = 'stylesheet';
  lookbookStyles.href = 'css/lookbook.css';
  lookbookStyles.dataset.lookbook = 'true';
  document.head.append(lookbookStyles);
}
