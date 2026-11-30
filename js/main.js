const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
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
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
}

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();

const policy = document.querySelector('#policy');
if (policy) {
  const heading = policy.querySelector('#policy-title');
  if (heading) heading.innerHTML = 'Ketentuan<br>layanan.';
  const intro = policy.querySelector('.policy__intro');
  if (intro) intro.textContent = 'Ketentuan berikut membantu setiap kunjungan berlangsung dengan jelas, aman, dan saling menghormati.';

  const list = policy.querySelector('.policy__list');
  if (list) {
    list.innerHTML = `
      <article class="policy-item"><span class="policy-item__number">01</span><div><h3>Reservasi, paket & pembayaran</h3><p>Pengiriman formulir atau pesan WhatsApp merupakan pengajuan jadwal, bukan konfirmasi. Reservasi berlaku setelah tim PRIVÈ mengonfirmasi paket, tanggal, sesi, waktu kunjungan, dan lokasi.</p><p>Paket Reguler tersedia dengan tarif Rp100.000 dan VIP Styling Rp150.000. Operasional dibatasi maksimal enam sesi per hari (Sesi 1–6). Biaya perjalanan di luar standar, bila berlaku, akan diinformasikan dan disepakati sebelum konfirmasi. Pembayaran diselesaikan sesuai nominal, metode, dan waktu yang disampaikan saat konfirmasi.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">02</span><div><h3>Ketepatan waktu & perubahan jadwal</h3><p>Waktu pasti disampaikan saat konfirmasi dan pembaruan diberikan menjelang kedatangan. Mohon siapkan lokasi pada waktu yang disepakati. Jika klien terlambat, waktu pengerjaan dapat menyesuaikan agar jadwal berikutnya tetap tertib.</p><p>Permintaan perubahan atau pembatalan mohon disampaikan sesegera mungkin melalui WhatsApp. Penjadwalan ulang mengikuti ketersediaan dan baru berlaku setelah dikonfirmasi oleh PRIVÈ. Jika terjadi kendala perjalanan atau kondisi di luar kendali, kami akan memberi kabar secepatnya dan mengupayakan penyesuaian yang wajar.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">03</span><div><h3>Dokumentasi & hak cipta</h3><p>Foto, video, dan konten yang diproduksi PRIVÈ merupakan karya berhak cipta PRIVÈ. Pengambilan gambar dilakukan dengan menghormati kenyamanan dan privasi klien. Dokumentasi yang menampilkan klien atau ruang privat hanya dibuat setelah memperoleh persetujuan terlebih dahulu; klien dapat menolak tanpa memengaruhi layanan.</p><p>Klien dapat membagikan ulang konten untuk keperluan pribadi dengan mencantumkan kredit PRIVÈ Barber On-Call. Penggunaan komersial oleh pihak ketiga memerlukan izin tertulis dari PRIVÈ.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">04</span><div><h3>Hasil & batas tanggung jawab</h3><p>PRIVÈ bertanggung jawab atas pengerjaan sesuai paket yang disepakati, kebersihan dan sterilisasi alat, serta komunikasi jadwal. Hasil dipengaruhi kondisi awal rambut dan preferensi yang disepakati sebelum pengerjaan; konsultasi dilakukan agar ekspektasi dipahami bersama.</p><p>Klien diminta menyampaikan sensitivitas atau alergi yang diketahui sebelum sesi. PRIVÈ tidak bertanggung jawab atas reaksi bawaan yang tidak diketahui atau tidak disampaikan sebelumnya, barang pribadi yang berada di luar pengawasan langsung, maupun keterlambatan atau kegagalan akibat keadaan di luar kendali yang wajar.</p></div></article>
      <article class="policy-item"><span class="policy-item__number">05</span><div><h3>Lokasi & keamanan</h3><p>Klien menyiapkan area yang cukup terang, ruang gerak yang layak, kursi stabil, serta akses listrik bila diperlukan. PRIVÈ dapat menunda, menghentikan, atau membatalkan sesi apabila kondisi lokasi tidak aman atau tidak kondusif. Jika memungkinkan, pilihan penjadwalan ulang akan dibicarakan.</p></div></article>`;
  }
}

if (policy && !document.querySelector('#privacy')) {
  policy.insertAdjacentHTML('afterend', `
    <section class="legal-section section" id="privacy" aria-labelledby="privacy-title">
      <div class="shell">
        <div class="policy__heading"><p class="eyebrow">Privasi & data</p><h2 id="privacy-title">Pemberitahuan<br>privasi.</h2><p class="policy__intro">Kami hanya meminta informasi yang diperlukan untuk mengatur kunjungan dan berkomunikasi dengan Anda.</p></div>
        <div class="policy__list">
          <article class="policy-item"><span class="policy-item__number">01</span><div><h3>Data yang Anda berikan</h3><p>Untuk pengajuan reservasi, kami menerima nama, alamat atau lokasi, paket pilihan, tanggal, sesi, dan catatan yang Anda tulis. Saat Anda melanjutkan melalui WhatsApp, informasi tersebut dimasukkan ke pesan yang Anda kirim kepada PRIVÈ.</p></div></article>
          <article class="policy-item"><span class="policy-item__number">02</span><div><h3>Tujuan penggunaan</h3><p>Informasi digunakan secara terbatas untuk memeriksa ketersediaan jadwal dan area layanan (termasuk wilayah Malang dan sekitarnya), menghitung atau mengomunikasikan biaya perjalanan bila berlaku, serta mengoordinasikan kunjungan dan tindak lanjut reservasi.</p></div></article>
          <article class="policy-item"><span class="policy-item__number">03</span><div><h3>Penyimpanan & pembagian</h3><p>PRIVÈ tidak memperjualbelikan data pribadi kepada pihak ketiga. Informasi disimpan secara wajar, hanya selama diperlukan untuk menangani reservasi, komunikasi layanan, atau kewajiban yang berlaku, serta dibatasi aksesnya sejauh dapat kami kendalikan. WhatsApp dan penyedia hosting dapat memproses data sesuai kebijakan mereka sendiri.</p></div></article>
          <article class="policy-item"><span class="policy-item__number">04</span><div><h3>Pilihan dan permintaan Anda</h3><p>Anda dapat meminta akses, koreksi, atau penghapusan informasi reservasi dengan menghubungi <a href="mailto:privebarberoncall@gmail.com">privebarberoncall@gmail.com</a> atau WhatsApp <a href="https://wa.me/6288972690260" target="_blank" rel="noopener noreferrer">+62 889-7269-0260</a>. Permintaan akan ditangani dengan mempertimbangkan kebutuhan layanan dan kewajiban penyimpanan yang berlaku.</p></div></article>
        </div>
        <p class="legal-disclaimer"><span class="eyebrow">Penafian</span><br>Informasi pada situs ini disediakan sebagai panduan layanan dan dapat diperbarui. Bagian kemitraan dan pengembangan bukan penawaran investasi atau jaminan hasil. Dengan mengirim pengajuan reservasi, Anda menyatakan telah membaca dan menyetujui <a href="#policy">Ketentuan Layanan</a> serta <a href="#privacy">Pemberitahuan Privasi</a>.</p>
      </div>
    </section>`);
}

const nav = document.querySelector('.nav');
if (nav && !nav.querySelector('a[href="#privacy"]')) {
  const link = document.createElement('a');
  link.href = '#privacy';
  link.textContent = 'Privasi';
  const bookingLink = nav.querySelector('.nav__booking');
  nav.insertBefore(link, bookingLink || null);
}

const footerMeta = document.querySelector('.footer__meta');
if (footerMeta) {
  [
    ['#policy', 'Ketentuan Layanan'],
    ['#privacy', 'Pemberitahuan Privasi']
  ].forEach(([href, text]) => {
    if (!footerMeta.querySelector(`a[href="${href}"]`)) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = text;
      footerMeta.append(link);
    }
  });
}

// Move legal copy into an accessible native dialog drawer and open it from every legal link.
const legalSections = [
  { id: 'policy', label: 'Ketentuan Layanan', tabId: 'legal-tab-terms', panelId: 'legal-panel-terms' },
  { id: 'privacy', label: 'Pemberitahuan Privasi', tabId: 'legal-tab-privacy', panelId: 'legal-panel-privacy' }
];
const legalDialog = document.createElement('dialog');
legalDialog.className = 'legal-drawer';
legalDialog.setAttribute('aria-label', 'Informasi legal dan privasi PRIVÈ');
legalDialog.innerHTML = `
  <div class="legal-drawer__panel">
    <header class="legal-drawer__header">
      <div><p class="eyebrow">PRIVÈ · INFORMASI</p><h2 class="legal-drawer__title">Layanan & privasi</h2></div>
      <button class="legal-drawer__close" type="button" aria-label="Tutup panel">×</button>
    </header>
    <div class="legal-drawer__tabs" role="tablist" aria-label="Pilih informasi">
      <button type="button" id="legal-tab-terms" role="tab" aria-controls="legal-panel-terms" aria-selected="true">Ketentuan Layanan</button>
      <button type="button" id="legal-tab-privacy" role="tab" aria-controls="legal-panel-privacy" aria-selected="false">Pemberitahuan Privasi</button>
    </div>
    <div class="legal-drawer__body">
      <section id="legal-panel-terms" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-terms"></section>
      <section id="legal-panel-privacy" class="legal-drawer__view" role="tabpanel" aria-labelledby="legal-tab-privacy" hidden></section>
    </div>
  </div>`;
document.body.append(legalDialog);

const drawerTitle = legalDialog.querySelector('.legal-drawer__title');
const drawerViews = new Map();
legalSections.forEach(({ id, label, panelId, tabId }) => {
  const source = document.getElementById(id);
  const view = legalDialog.querySelector(`#${panelId}`);
  const tab = legalDialog.querySelector(`#${tabId}`);
  const sourceContent = source?.querySelector('.shell');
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
}

legalDialog.querySelector('.legal-drawer__close')?.addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', (event) => {
  if (event.target === legalDialog) legalDialog.close();
});
legalDialog.querySelectorAll('[role="tab"]').forEach((tab) => {
  tab.addEventListener('click', () => showLegalView(tab.id === 'legal-tab-privacy' ? 'privacy' : 'policy'));
  tab.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = tab.id === 'legal-tab-terms' ? 'legal-tab-privacy' : 'legal-tab-terms';
      legalDialog.querySelector(`#${next}`)?.focus();
      legalDialog.querySelector(`#${next}`)?.click();
    }
  });
});

document.addEventListener('click', (event) => {
  const legalLink = event.target.closest('a[href="#policy"], a[href="#privacy"]');
  if (!legalLink || !drawerViews.size) return;
  event.preventDefault();
  const id = legalLink.getAttribute('href').slice(1);
  showLegalView(id);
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
      'Halo PRIVÈ Barber On-Call, saya ingin mengajukan reservasi.',
      '',
      `Nama: ${formData.get('name')}`,
      `Alamat/Lokasi: ${formData.get('location')}`,
      `Paket: ${formData.get('service')}`,
      `Tanggal: ${formData.get('date')}`,
      `Sesi: ${formData.get('session')}`,
      `Catatan: ${notes || 'Tidak ada'}`,
      '',
      'Saya telah membaca dan menyetujui Ketentuan Layanan serta Pemberitahuan Privasi. Mohon konfirmasi jadwal dan biaya perjalanan apabila berlaku.'
    ].join('\n');

    window.open(`https://wa.me/6288972690260?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}
