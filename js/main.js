const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  if (!navigation) return;
  const isOpen = navigation.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    navigation?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }
});

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split('T')[0];
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

// Ensure the partnership section is never affected by stale overlay or visibility rules.
const partnership = document.querySelector('#investors');
if (partnership) {
  partnership.hidden = false;
  partnership.removeAttribute('aria-hidden');
  partnership.style.removeProperty('display');
  partnership.style.removeProperty('opacity');
  partnership.style.removeProperty('visibility');
  partnership.style.removeProperty('height');
}

function addNavLegalLinks() {
  if (!navigation) return;
  const booking = navigation.querySelector('.nav__booking');
  [['legal-terms', 'Ketentuan'], ['legal-privacy', 'Privasi']].forEach(([id, label]) => {
    if (navigation.querySelector(`[data-legal="${id}"]`)) return;
    const link = document.createElement('a');
    link.href = `#${id}`;
    link.dataset.legal = id;
    link.textContent = label;
    navigation.insertBefore(link, booking || null);
  });
}

function addFooterLegalLinks() {
  const footerMeta = document.querySelector('.footer__meta');
  if (!footerMeta) return;
  [['legal-terms', 'Ketentuan Layanan'], ['legal-privacy', 'Pemberitahuan Privasi']].forEach(([id, label]) => {
    if (footerMeta.querySelector(`[data-legal="${id}"]`)) return;
    const link = document.createElement('a');
    link.href = `#${id}`;
    link.dataset.legal = id;
    link.textContent = label;
    footerMeta.append(link);
  });
}

addNavLegalLinks();
addFooterLegalLinks();

const termsContent = `
  <p class="legal-drawer__lead">Ketentuan singkat untuk memastikan setiap kunjungan berjalan tertib, aman, dan jelas.</p>
  <article class="legal-drawer__article"><h3>Reservasi & paket</h3><p>Pengiriman formulir atau pesan WhatsApp merupakan pengajuan jadwal, bukan konfirmasi resmi. Reservasi berlaku setelah PRIVÈ mengonfirmasi lokasi, tanggal, sesi, paket, waktu kunjungan, dan biaya perjalanan bila ada.</p><p>Reguler Rp100.000 mencakup potongan presisi dan perapian detail. VIP Styling Rp150.000 mencakup seluruh layanan Reguler dengan perhatian lebih pada tekstur, transisi, dan penataan akhir.</p></article>
  <article class="legal-drawer__article"><h3>Jadwal & kendala</h3><p>Operasional dibatasi maksimal enam sesi per hari (Sesi 1–6). Waktu pasti disampaikan saat konfirmasi. Perubahan atau pembatalan mohon disampaikan sesegera mungkin dan baru berlaku setelah dikonfirmasi.</p><p>Apabila terjadi kendala perjalanan atau kondisi di luar kendali, PRIVÈ akan mengabari klien secepatnya dan membicarakan penyesuaian yang wajar.</p></article>
  <article class="legal-drawer__article"><h3>Dokumentasi & hak cipta</h3><p>Foto dan video hasil produksi PRIVÈ merupakan hak cipta PRIVÈ. Dokumentasi yang menampilkan klien atau ruang privat dibuat dengan persetujuan; klien dapat menolak tanpa memengaruhi layanan. Klien boleh membagikan ulang untuk keperluan pribadi dengan kredit PRIVÈ; penggunaan komersial pihak ketiga memerlukan izin tertulis.</p></article>
  <article class="legal-drawer__article"><h3>Tanggung jawab</h3><p>PRIVÈ bertanggung jawab atas pengerjaan sesuai paket, kebersihan dan sterilisasi alat, serta komunikasi jadwal. Hasil dipengaruhi kondisi rambut awal dan preferensi yang disepakati. PRIVÈ tidak bertanggung jawab atas reaksi alergi atau sensitivitas yang tidak diketahui atau tidak disampaikan sebelumnya, barang pribadi di luar pengawasan langsung, dan force majeure.</p></article>
  <article class="legal-drawer__article"><h3>Lokasi & pembayaran</h3><p>Lokasi harus cukup terang, aman, dan kondusif. PRIVÈ dapat menunda atau membatalkan sesi apabila kondisi tidak aman. Tarif dan biaya perjalanan disepakati sebelum konfirmasi; pembayaran diselesaikan secara tertib sesuai rincian yang disampaikan.</p></article>`;

const privacyContent = `
  <p class="legal-drawer__lead">Informasi yang dibaca atau dikirim hanya digunakan untuk keperluan reservasi dan koordinasi kunjungan.</p>
  <article class="legal-drawer__article"><h3>Data yang dikumpulkan</h3><p>Nama, alamat/lokasi, paket, tanggal, sesi, dan catatan yang Anda masukkan pada formulir.</p></article>
  <article class="legal-drawer__article"><h3>Tujuan penggunaan</h3><p>Memeriksa ketersediaan jadwal, jangkauan Malang dan sekitarnya, biaya perjalanan bila berlaku, serta koordinasi kunjungan.</p></article>
  <article class="legal-drawer__article"><h3>Penggunaan & penyimpanan</h3><p>Data tidak diperjualbelikan kepada pihak ketiga. Penyimpanan dilakukan secara wajar hanya selama diperlukan untuk layanan reservasi atau kewajiban yang berlaku. WhatsApp dan penyedia hosting dapat memproses data sesuai kebijakannya.</p></article>
  <article class="legal-drawer__article"><h3>Hak klien</h3><p>Untuk koreksi atau penghapusan data, hubungi <a href="mailto:privebarberoncall@gmail.com">privebarberoncall@gmail.com</a> atau WhatsApp <a href="https://wa.me/6288972690260" target="_blank" rel="noopener noreferrer">+62 889-7269-0260</a>.</p></article>
  <article class="legal-drawer__article"><h3>Penafian</h3><p>Informasi situs bersifat informatif. Bagian kemitraan/pengembangan bukan penawaran investasi atau jaminan hasil. Pengiriman reservasi menyatakan persetujuan terhadap Ketentuan Layanan dan Pemberitahuan Privasi.</p></article>`;

let legalDialog = document.querySelector('.legal-drawer');
if (!legalDialog) {
  legalDialog = document.createElement('dialog');
  legalDialog.className = 'legal-drawer';
  legalDialog.setAttribute('aria-label', 'Informasi legal PRIVÈ');
  legalDialog.innerHTML = `
    <div class="legal-drawer__panel">
      <header class="legal-drawer__header">
        <div><p class="eyebrow">PRIVÈ · INFORMASI</p><h2 id="legal-drawer-title">Ketentuan Layanan</h2></div>
        <button type="button" class="legal-drawer__close" aria-label="Tutup panel">×</button>
      </header>
      <div class="legal-drawer__tabs" role="tablist" aria-label="Informasi legal">
        <button type="button" id="tab-terms" role="tab" aria-selected="true" aria-controls="panel-terms">Ketentuan Layanan</button>
        <button type="button" id="tab-privacy" role="tab" aria-selected="false" aria-controls="panel-privacy">Pemberitahuan Privasi</button>
      </div>
      <div class="legal-drawer__body">
        <section id="panel-terms" role="tabpanel" aria-labelledby="tab-terms">${termsContent}</section>
        <section id="panel-privacy" role="tabpanel" aria-labelledby="tab-privacy" hidden>${privacyContent}</section>
      </div>
    </div>`;
  document.body.append(legalDialog);
}

const title = legalDialog.querySelector('#legal-drawer-title');
const termsPanel = legalDialog.querySelector('#panel-terms');
const privacyPanel = legalDialog.querySelector('#panel-privacy');
const termsTab = legalDialog.querySelector('#tab-terms');
const privacyTab = legalDialog.querySelector('#tab-privacy');
let lastLegalTrigger = null;

function selectLegalPanel(panel) {
  const showingTerms = panel === 'terms';
  termsPanel.hidden = !showingTerms;
  privacyPanel.hidden = showingTerms;
  termsTab.setAttribute('aria-selected', String(showingTerms));
  privacyTab.setAttribute('aria-selected', String(!showingTerms));
  termsTab.tabIndex = showingTerms ? 0 : -1;
  privacyTab.tabIndex = showingTerms ? -1 : 0;
  title.textContent = showingTerms ? 'Ketentuan Layanan' : 'Pemberitahuan Privasi';
  legalDialog.querySelector('.legal-drawer__body')?.scrollTo({ top: 0, behavior: 'instant' });
}

termsTab?.addEventListener('click', () => selectLegalPanel('terms'));
privacyTab?.addEventListener('click', () => selectLegalPanel('privacy'));
legalDialog.querySelector('.legal-drawer__close')?.addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', (event) => {
  if (event.target === legalDialog) legalDialog.close();
});
legalDialog.addEventListener('close', () => lastLegalTrigger?.focus({ preventScroll: true }));
legalDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  legalDialog.close();
});

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-legal], a[href="#legal-terms"], a[href="#legal-privacy"]');
  if (!trigger) return;
  event.preventDefault();
  lastLegalTrigger = trigger;
  const type = trigger.dataset.legal || trigger.getAttribute('href').slice(1);
  selectLegalPanel(type === 'legal-privacy' ? 'privacy' : 'terms');
  if (!legalDialog.open) legalDialog.showModal();
  const activeTab = type === 'legal-privacy' ? privacyTab : termsTab;
  activeTab?.focus({ preventScroll: true });
});

const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  if (!bookingForm.querySelector('[name="legalConsent"]')) {
    const consent = document.createElement('label');
    consent.className = 'legal-consent';
    consent.innerHTML = '<input type="checkbox" name="legalConsent" required><span>Saya telah membaca <a href="#legal-terms" data-legal="legal-terms">Ketentuan Layanan</a> dan <a href="#legal-privacy" data-legal="legal-privacy">Pemberitahuan Privasi</a>.</span>';
    bookingForm.append(consent);
  }

  const submitButton = bookingForm.querySelector('button[type="submit"]');
  if (submitButton) bookingForm.insertBefore(submitButton, bookingForm.querySelector('.form-note') || null);

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const formData = new FormData(bookingForm);
    const notes = String(formData.get('notes') || '').trim();
    const message = [
      'Halo PRIVÈ Barber On-Call, saya ingin mengajukan reservasi.',
      '',
      `Nama: ${formData.get('name')}`,
      `Alamat/Lokasi: ${formData.get('location')}`,
      `Paket: ${formData.get('service')}`,
      `Tanggal: ${formData.get('date')}`,
      `Sesi: ${formData.get('session')}`,
      `Catatan: ${notes || 'Tidak ada'}`,
      '',
      'Saya telah membaca Ketentuan Layanan dan Pemberitahuan Privasi. Mohon konfirmasi ketersediaan jadwal dan biaya perjalanan apabila berlaku. Terima kasih.'
    ].join('\n');
    window.open(`https://wa.me/6288972690260?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

if (!document.querySelector('link[href="css/refinements.css"]')) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'css/refinements.css';
  document.head.append(css);
}
