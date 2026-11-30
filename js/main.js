const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

// Keep the primary navigation focused on the client journey and close it after selection.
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
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split('T')[0];
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

// Keep the full partnership section visible in the lower-page flow, immediately after FAQ.
const partnership = document.querySelector('#investors');
const faq = document.querySelector('#faq');
if (partnership) {
  partnership.hidden = false;
  partnership.removeAttribute('aria-hidden');
  partnership.style.removeProperty('display');
  partnership.style.removeProperty('visibility');
  partnership.style.removeProperty('opacity');
  partnership.style.removeProperty('height');
  if (faq && partnership.previousElementSibling !== faq) faq.insertAdjacentElement('afterend', partnership);
}

// Provide a direct, unobtrusive footer route to the partnership section.
const footerMeta = document.querySelector('.footer__meta');
if (footerMeta && partnership && !footerMeta.querySelector('a[href="#investors"]')) {
  const partnershipLink = document.createElement('a');
  partnershipLink.href = '#investors';
  partnershipLink.textContent = 'Pengembangan & Kemitraan';
  footerMeta.insertBefore(partnershipLink, footerMeta.firstChild);
}

// Legal access stays out of the primary menu; the footer offers the same drawer entry points.
const legalLinks = [
  ['#policy', 'Ketentuan Layanan'],
  ['#privacy', 'Pemberitahuan Privasi']
];
if (footerMeta) {
  legalLinks.forEach(([href, label]) => {
    if (!footerMeta.querySelector(`a[href="${href}"]`)) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = label;
      footerMeta.append(link);
    }
  });
}

const legalDialog = document.createElement('dialog');
legalDialog.className = 'legal-drawer';
legalDialog.setAttribute('aria-label', 'Informasi legal dan privasi PRIVÈ');
legalDialog.innerHTML = `
  <div class="legal-drawer__panel">
    <header class="legal-drawer__header">
      <div><p class="eyebrow">PRIVÈ · INFORMASI</p><h2 class="legal-drawer__title">Ketentuan Layanan</h2></div>
      <button class="legal-drawer__close" type="button" aria-label="Tutup panel">×</button>
    </header>
    <div class="legal-drawer__tabs" role="tablist" aria-label="Pilih informasi">
      <button type="button" id="legal-tab-terms" role="tab" aria-controls="legal-panel-terms" aria-selected="true">Ketentuan Layanan</button>
      <button type="button" id="legal-tab-privacy" role="tab" aria-controls="legal-panel-privacy" aria-selected="false">Pemberitahuan Privasi</button>
    </div>
    <div class="legal-drawer__body">
      <section id="legal-panel-terms" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-terms" tabindex="0">
        <p class="legal-drawer__lead">Ketentuan ini membantu setiap kunjungan berlangsung tertib, aman, dan jelas.</p>
        <article class="legal-drawer__article"><h3>Reservasi & paket</h3><div><p>Pengiriman formulir atau pesan WhatsApp merupakan pengajuan, bukan konfirmasi resmi. Reservasi berlaku setelah PRIVÈ mengonfirmasi lokasi, tanggal, sesi, paket, waktu kunjungan, dan biaya perjalanan bila ada.</p><p>Reguler Rp100.000 mencakup potongan presisi dan perapian detail. VIP Styling Rp150.000 mencakup layanan Reguler dengan perhatian tambahan pada tekstur, transisi, dan penataan akhir. Kapasitas maksimal enam sesi per hari, Sesi 1–6.</p></div></article>
        <article class="legal-drawer__article"><h3>Jadwal & lokasi</h3><div><p>Perubahan atau pembatalan mohon disampaikan sesegera mungkin dan mengikuti konfirmasi PRIVÈ. Jika ada kendala perjalanan atau keadaan di luar kendali, kami akan memberi kabar dan membicarakan penyesuaian yang wajar.</p><p>Lokasi perlu aman, cukup terang, dan kondusif. PRIVÈ dapat menjadwalkan ulang atau menghentikan sesi jika lokasi tidak memungkinkan layanan dilakukan dengan baik.</p></div></article>
        <article class="legal-drawer__article"><h3>Dokumentasi & tanggung jawab</h3><div><p>Konten foto/video yang diproduksi PRIVÈ merupakan karya PRIVÈ. Dokumentasi klien atau ruang privat hanya dilakukan dengan persetujuan. Klien boleh membagikan ulang untuk keperluan pribadi dengan kredit PRIVÈ Barber On-Call; penggunaan komersial pihak ketiga memerlukan izin tertulis.</p><p>Hasil menyesuaikan kondisi awal rambut dan preferensi yang disepakati. Mohon informasikan alergi atau sensitivitas yang diketahui. PRIVÈ tidak bertanggung jawab atas reaksi yang tidak diketahui sebelumnya, barang pribadi di luar pengawasan langsung, atau force majeure.</p></div></article>
      </section>
      <section id="legal-panel-privacy" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-privacy" tabindex="0" hidden>
        <p class="legal-drawer__lead">Kami menggunakan informasi secara terbatas untuk pengajuan dan koordinasi reservasi.</p>
        <article class="legal-drawer__article"><h3>Data & tujuan</h3><div><p>Data yang Anda berikan meliputi nama, alamat/lokasi, paket, tanggal, sesi, dan catatan. Informasi digunakan untuk memeriksa jadwal dan jangkauan layanan Malang, mengomunikasikan biaya perjalanan, serta mengoordinasikan kunjungan.</p></div></article>
        <article class="legal-drawer__article"><h3>Penyimpanan & hak Anda</h3><div><p>Data tidak diperjualbelikan. Informasi disimpan secara wajar selama diperlukan untuk layanan atau kewajiban yang berlaku; WhatsApp dan penyedia hosting dapat memproses data sesuai kebijakan mereka.</p><p>Untuk meminta koreksi atau penghapusan data, hubungi <a href="mailto:privebarberoncall@gmail.com">privebarberoncall@gmail.com</a> atau WhatsApp <a href="https://wa.me/6288972690260" target="_blank" rel="noopener noreferrer">+62 889-7269-0260</a>.</p></div></article>
        <article class="legal-drawer__article"><h3>Penafian</h3><div><p>Informasi situs bersifat informatif. Bagian Pengembangan & Kemitraan bukan penawaran investasi. Pengiriman formulir reservasi menyatakan bahwa Anda telah membaca Ketentuan Layanan dan Pemberitahuan Privasi.</p></div></article>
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

function showLegalPanel(which) {
  const isPrivacy = which === 'privacy';
  termsPanel.hidden = isPrivacy;
  privacyPanel.hidden = !isPrivacy;
  termsTab.setAttribute('aria-selected', String(!isPrivacy));
  privacyTab.setAttribute('aria-selected', String(isPrivacy));
  termsTab.tabIndex = isPrivacy ? -1 : 0;
  privacyTab.tabIndex = isPrivacy ? 0 : -1;
  legalTitle.textContent = isPrivacy ? 'Pemberitahuan Privasi' : 'Ketentuan Layanan';
  legalDialog.querySelector('.legal-drawer__body').scrollTop = 0;
}

termsTab.addEventListener('click', () => showLegalPanel('terms'));
privacyTab.addEventListener('click', () => showLegalPanel('privacy'));
legalDialog.querySelector('.legal-drawer__close').addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', (event) => {
  if (event.target === legalDialog) legalDialog.close();
});
legalDialog.addEventListener('close', () => lastLegalTrigger?.focus({ preventScroll: true }));

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('a[href="#policy"], a[href="#privacy"]');
  if (!trigger) return;
  event.preventDefault();
  lastLegalTrigger = trigger;
  const privacySelected = trigger.getAttribute('href') === '#privacy';
  showLegalPanel(privacySelected ? 'privacy' : 'terms');
  if (!legalDialog.open) legalDialog.showModal();
  (privacySelected ? privacyTab : termsTab).focus({ preventScroll: true });
});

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
      'Saya telah membaca Ketentuan Layanan dan Pemberitahuan Privasi. Mohon konfirmasi jadwal dan biaya perjalanan apabila berlaku. Terima kasih.'
    ].join('\n');
    window.open(`https://wa.me/6288972690260?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

if (!document.querySelector('link[data-refinements]')) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'css/refinements.css';
  stylesheet.dataset.refinements = 'true';
  document.head.append(stylesheet);
}
