const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation?.classList.toggle('is-open') ?? false;
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split('T')[0];
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

// Keep the public service area wording concise and specific without naming a subdistrict.
const faqAreaText = document.querySelectorAll('.faq-list p');
faqAreaText.forEach((paragraph) => {
  if (paragraph.textContent.includes('termasuk area seperti Pakis')) {
    paragraph.textContent = paragraph.textContent
      .replace('PRIVÈ melayani wilayah Malang dan sekitarnya, termasuk area seperti Pakis, sesuai jangkauan serta ketersediaan.',
        'PRIVÈ melayani wilayah Malang dan sekitarnya, sesuai jangkauan serta ketersediaan.')
      .replace('PRIVÈ melayani Malang dan area sekitar, termasuk Pakis, sesuai jangkauan dan ketersediaan.',
        'PRIVÈ melayani Malang dan area sekitar, sesuai jangkauan dan ketersediaan.')
      .replace('PRIVÈ melayani wilayah Malang dan sekitarnya, termasuk area seperti Pakis, sesuai jangkauan dan ketersediaan.',
        'PRIVÈ melayani wilayah Malang dan sekitarnya, sesuai jangkauan dan ketersediaan.');
  }
});

// Refine each package with a clear, practical use case for comparison.
const packageUseCases = new Map([
  ['reguler', 'Pilihan tepat untuk menjaga potongan tetap rapi dan mudah dirawat sehari-hari.'],
  ['vip styling', 'Sesuai bagi Anda yang menginginkan tekstur, transisi, dan arahan penataan yang lebih menyeluruh.']
]);
document.querySelectorAll('#services .service').forEach((card) => {
  const title = card.querySelector('h3')?.textContent.trim().toLowerCase();
  const description = card.querySelector('.service__description');
  const useCase = packageUseCases.get(title);
  if (description && useCase && !description.querySelector('.service-fit')) {
    const note = document.createElement('p');
    note.className = 'service-fit';
    note.innerHTML = `<span>PALING SESUAI</span>${useCase}`;
    description.append(note);
  }
});

// Add an editorial, four-step account of the private appointment.
const servicesSection = document.querySelector('#services');
if (servicesSection && !document.querySelector('#session-flow')) {
  servicesSection.insertAdjacentHTML('afterend', `
    <section class="session-flow section" id="session-flow" aria-labelledby="session-flow-title">
      <div class="shell">
        <div class="session-flow__heading">
          <p class="eyebrow">The private experience</p>
          <h2 id="session-flow-title">Satu sesi.<br>Ruang untuk fokus.</h2>
          <p>Barber datang ke lokasi pilihan Anda di Malang dan sekitarnya. Tanpa antrean di tempat barber, dengan waktu kunjungan yang direncanakan dan perhatian pada satu klien dalam satu sesi.</p>
        </div>
        <ol class="session-flow__steps">
          <li><span>01 / KONFIRMASI</span><h3>Jadwal yang jelas</h3><p>Ajukan tanggal, lokasi, paket, dan sesi. Tim memeriksa jangkauan serta ketersediaan sebelum mengonfirmasi waktu kunjungan.</p></li>
          <li><span>02 / PERSIAPAN</span><h3>Peralatan siap di lokasi</h3><p>Peralatan dibersihkan dan disterilkan sebelum digunakan. Area kerja disiapkan dengan ringkas, tanpa mengubah ritme ruang Anda.</p></li>
          <li><span>03 / KONSULTASI & PENGERJAAN</span><h3>Berangkat dari kebutuhan Anda</h3><p>Preferensi dan kondisi rambut dibicarakan singkat, lalu pengerjaan dilakukan sesuai cakupan paket yang dipilih.</p></li>
          <li><span>04 / PENYELESAIAN</span><h3>Periksa, rapikan, selesai</h3><p>Hasil akhir diperiksa bersama. Area kerja dirapikan kembali sebelum sesi ditutup.</p></li>
        </ol>
        <div class="session-flow__capacity"><span class="eyebrow">Kapasitas harian</span><p>Maksimal <strong>6 sesi per hari</strong>, dari Sesi 1 hingga Sesi 6. Batas ini menjaga ketepatan waktu, presisi, dan ketenangan pada tiap kunjungan. Waktu pasti disampaikan saat konfirmasi, dengan pembaruan menjelang kedatangan.</p></div>
      </div>
    </section>`);
}

const policy = document.querySelector('#policy');
if (policy) {
  const heading = policy.querySelector('#policy-title');
  if (heading) heading.innerHTML = 'Ketentuan<br>layanan.';
  const intro = policy.querySelector('.policy__intro');
  if (intro) intro.textContent = 'Ketentuan berikut membantu setiap kunjungan berlangsung dengan jelas, aman, dan saling menghormati.';
  const list = policy.querySelector('.policy__list');
  if (list) {
    list.innerHTML = `
      <article class="policy-item"><span class="policy-item__number">01</span><div><h3>Reservasi, paket & pembayaran</h3><p>Pengiriman formulir atau pesan WhatsApp merupakan pengajuan jadwal, bukan konfirmasi. Reservasi berlaku setelah tim PRIVÈ mengonfirmasi paket, tanggal, sesi, waktu kunjungan, dan lokasi.</p><p>Paket Reguler tersedia dengan tarif Rp100.000 dan VIP Styling Rp150.000. Operasional dibatasi maksimal enam sesi per hari (Sesi 1–6). Biaya perjalanan tambahan, bila berlaku, diinformasikan dan disepakati sebelum konfirmasi. Pembayaran diselesaikan sesuai nominal, metode, dan waktu yang disampaikan saat konfirmasi.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">02</span><div><h3>Ketepatan waktu & perubahan jadwal</h3><p>Waktu kunjungan disampaikan saat konfirmasi dan dapat diperbarui menjelang kedatangan. Mohon siapkan lokasi pada waktu yang disepakati. Keterlambatan dapat memerlukan penyesuaian durasi agar jadwal berikutnya tetap tertib.</p><p>Permintaan perubahan atau pembatalan mohon disampaikan sesegera mungkin melalui WhatsApp. Penjadwalan ulang mengikuti ketersediaan dan berlaku setelah dikonfirmasi PRIVÈ. Jika ada kendala perjalanan atau kondisi di luar kendali, kami akan memberi kabar secepatnya dan membicarakan penyesuaian yang wajar.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">03</span><div><h3>Dokumentasi & hak cipta</h3><p>Foto, video, dan konten yang diproduksi PRIVÈ merupakan karya berhak cipta PRIVÈ. Pengambilan gambar menghormati kenyamanan dan privasi klien. Dokumentasi yang menampilkan klien atau ruang privat hanya dilakukan setelah mendapat persetujuan; klien dapat menolak tanpa memengaruhi layanan.</p><p>Klien dapat membagikan ulang konten untuk keperluan pribadi dengan mencantumkan kredit PRIVÈ Barber On-Call. Penggunaan komersial oleh pihak ketiga memerlukan izin tertulis dari PRIVÈ.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">04</span><div><h3>Hasil & batas tanggung jawab</h3><p>PRIVÈ bertanggung jawab atas pengerjaan sesuai paket yang disepakati, kebersihan dan sterilisasi alat, serta komunikasi jadwal. Hasil dipengaruhi kondisi awal rambut dan preferensi yang disepakati sebelum pengerjaan.</p><p>Mohon sampaikan sensitivitas atau alergi yang diketahui sebelum sesi. PRIVÈ tidak bertanggung jawab atas reaksi bawaan yang tidak diketahui atau tidak disampaikan sebelumnya, barang pribadi di luar pengawasan langsung, maupun keadaan di luar kendali yang wajar.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">05</span><div><h3>Lokasi & keamanan</h3><p>Klien menyiapkan area yang cukup terang, ruang gerak yang layak, kursi stabil, serta akses listrik bila diperlukan. PRIVÈ dapat menunda, menghentikan, atau membatalkan sesi apabila kondisi lokasi tidak aman atau tidak kondusif. Jika memungkinkan, opsi penjadwalan ulang akan dibicarakan.</p></div></article>`;
  }
}

if (policy && !document.querySelector('#privacy')) {
  policy.insertAdjacentHTML('afterend', `
    <section class="legal-section section" id="privacy" aria-labelledby="privacy-title">
      <div class="shell">
        <div class="policy__heading"><p class="eyebrow">Privasi & data</p><h2 id="privacy-title">Pemberitahuan<br>privasi.</h2><p class="policy__intro">Kami hanya meminta informasi yang diperlukan untuk mengatur kunjungan dan berkomunikasi dengan Anda.</p></div>
        <div class="policy__list">
          <article class="policy-item"><span class="policy-item__number">01</span><div><h3>Data yang Anda berikan</h3><p>Untuk pengajuan reservasi, kami menerima nama, alamat atau lokasi, paket pilihan, tanggal, sesi, dan catatan yang Anda tulis. Informasi tersebut dimasukkan ke pesan WhatsApp yang Anda pilih untuk dikirim kepada PRIVÈ.</p></div></article>
          <article class="policy-item"><span class="policy-item__number">02</span><div><h3>Penggunaan terbatas</h3><p>Informasi digunakan untuk memeriksa ketersediaan jadwal dan area layanan di Malang dan sekitarnya, mengomunikasikan biaya perjalanan bila berlaku, serta mengoordinasikan kunjungan dan tindak lanjut reservasi.</p></div></article>
          <article class="policy-item"><span class="policy-item__number">03</span><div><h3>Penyimpanan & pembagian</h3><p>PRIVÈ tidak memperjualbelikan data pribadi. Informasi disimpan secara wajar selama diperlukan untuk menangani reservasi, komunikasi layanan, atau kewajiban yang berlaku; akses dibatasi sejauh dapat kami kendalikan. WhatsApp dan penyedia hosting dapat memproses data sesuai kebijakan mereka sendiri.</p></div></article>
          <article class="policy-item"><span class="policy-item__number">04</span><div><h3>Permintaan Anda</h3><p>Anda dapat meminta akses, koreksi, atau penghapusan data dengan menghubungi <a href="mailto:privebarberoncall@gmail.com">privebarberoncall@gmail.com</a> atau WhatsApp <a href="https://wa.me/6288972690260" target="_blank" rel="noopener noreferrer">+62 889-7269-0260</a>. Permintaan ditangani dengan mempertimbangkan kebutuhan layanan dan kewajiban penyimpanan yang berlaku.</p></div></article>
        </div>
        <p class="legal-disclaimer"><span class="eyebrow">Penafian</span><br>Informasi situs bersifat informatif dan dapat diperbarui. Bagian kemitraan dan pengembangan bukan penawaran investasi atau jaminan hasil. Pengiriman formulir reservasi menyatakan bahwa Anda telah membaca Ketentuan Layanan dan Pemberitahuan Privasi.</p>
      </div>
    </section>`);
}

function ensureLink(container, href, label, before = null) {
  if (!container || container.querySelector(`a[href="${href}"]`)) return;
  const link = document.createElement('a');
  link.href = href;
  link.textContent = label;
  container.insertBefore(link, before);
}

const nav = document.querySelector('.nav');
ensureLink(nav, '#policy', 'Ketentuan');
ensureLink(nav, '#privacy', 'Privasi', nav?.querySelector('.nav__booking') || null);
const footerMeta = document.querySelector('.footer__meta');
ensureLink(footerMeta, '#policy', 'Ketentuan Layanan');
ensureLink(footerMeta, '#privacy', 'Pemberitahuan Privasi');

const legalSections = [
  { id: 'policy', label: 'Ketentuan Layanan', tabId: 'legal-tab-terms', panelId: 'legal-panel-terms' },
  { id: 'privacy', label: 'Pemberitahuan Privasi', tabId: 'legal-tab-privacy', panelId: 'legal-panel-privacy' }
];
const legalDialog = document.createElement('dialog');
legalDialog.className = 'legal-drawer';
legalDialog.setAttribute('aria-label', 'Informasi legal dan privasi PRIVÈ');
legalDialog.innerHTML = `
  <div class="legal-drawer__panel">
    <header class="legal-drawer__header"><div><p class="eyebrow">PRIVÈ · INFORMASI</p><h2 class="legal-drawer__title">Layanan & privasi</h2></div><button class="legal-drawer__close" type="button" aria-label="Tutup panel">×</button></header>
    <div class="legal-drawer__tabs" role="tablist" aria-label="Pilih informasi"><button type="button" id="legal-tab-terms" role="tab" aria-controls="legal-panel-terms" aria-selected="true">Ketentuan Layanan</button><button type="button" id="legal-tab-privacy" role="tab" aria-controls="legal-panel-privacy" aria-selected="false">Pemberitahuan Privasi</button></div>
    <div class="legal-drawer__body"><section id="legal-panel-terms" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-terms" tabindex="0"></section><section id="legal-panel-privacy" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-privacy" tabindex="0" hidden></section></div>
  </div>`;
document.body.append(legalDialog);

const drawerTitle = legalDialog.querySelector('.legal-drawer__title');
const drawerViews = new Map();
legalSections.forEach(({ id, label, panelId, tabId }) => {
  const source = document.getElementById(id);
  const sourceContent = source?.querySelector('.shell');
  const view = legalDialog.querySelector(`#${panelId}`);
  const tab = legalDialog.querySelector(`#${tabId}`);
  if (source && sourceContent && view && tab) {
    view.append(sourceContent);
    source.hidden = true;
    drawerViews.set(id, { label, view, tab });
  } else {
    tab?.setAttribute('hidden', '');
    view?.setAttribute('hidden', '');
  }
});

function showLegalView(id) {
  const selected = drawerViews.get(id) || drawerViews.get('policy');
  if (!selected) return;
  drawerViews.forEach(({ view, tab, label }) => {
    const active = view === selected.view;
    view.hidden = !active;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    if (active) drawerTitle.textContent = label;
  });
  legalDialog.querySelector('.legal-drawer__body')?.scrollTo({ top: 0 });
}

let lastLegalTrigger = null;
legalDialog.querySelector('.legal-drawer__close')?.addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', (event) => {
  if (event.target === legalDialog) legalDialog.close();
});
legalDialog.addEventListener('close', () => lastLegalTrigger?.focus());
legalDialog.querySelectorAll('[role="tab"]').forEach((tab) => {
  tab.addEventListener('click', () => showLegalView(tab.id === 'legal-tab-privacy' ? 'privacy' : 'policy'));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = tab.id === 'legal-tab-terms' ? 'legal-tab-privacy' : 'legal-tab-terms';
    const nextTab = legalDialog.querySelector(`#${next}`);
    nextTab?.click();
    nextTab?.focus();
  });
});

document.addEventListener('click', (event) => {
  const legalLink = event.target.closest('a[href="#policy"], a[href="#privacy"]');
  if (!legalLink || !drawerViews.size) return;
  event.preventDefault();
  lastLegalTrigger = legalLink;
  showLegalView(legalLink.getAttribute('href').slice(1));
  if (!legalDialog.open) legalDialog.showModal();
  legalDialog.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true });
});

const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
  const submitButton = bookingForm.querySelector('button[type="submit"]');
  if (submitButton && !bookingForm.querySelector('[name="legalConsent"]')) {
    const consent = document.createElement('label');
    consent.className = 'legal-consent';
    consent.innerHTML = '<input type="checkbox" name="legalConsent" required><span>Saya telah membaca dan menyetujui <a href="#policy">Ketentuan Layanan</a> serta <a href="#privacy">Pemberitahuan Privasi</a>.</span>';
    bookingForm.insertBefore(consent, submitButton);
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
      'Saya telah membaca Ketentuan Layanan dan Pemberitahuan Privasi. Mohon konfirmasi jadwal dan biaya perjalanan apabila berlaku.'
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
