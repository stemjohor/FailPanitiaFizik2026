/**
 * SISTEM FAIL PANITIA FIZIK
 * Senarai semak FAIL 3.1.2.1 – 3.1.2.4, fail eviden bagi setiap item KANDUNGAN,
 * dan jana dokumen senarai semak (Google Doc + PDF) ke folder FAIL masing-masing.
 */

const ROOT_FOLDER_ID = '1LpHjdVfe2wQ-eihVtd0ToM455AKcKDfC'; // FILE PANITIA FIZIK
const SUBJEK = 'FIZIK';
const TAHUN = '2026';
const ZON = 'Asia/Kuala_Lumpur';
const SEKOLAH = {
  nama: 'SEKOLAH MENENGAH KEBANGSAAN SERI MENANTI',
  alamat: 'KM 21, Parit Kedondong, 84150 Parit Jawa, Muar, Johor.',
  hubungan: 'Tel: 06-9882823   Faks: 069882989   E-mel: jea5021@moe.edu.my'
};

// Senarai semak (ikut borang FAIL PANITIA). nilaiAsal: 1/2/3/'TB'/'' bagi setiap item.
const FAILS = [
  {
    kod: '3.1.2.1',
    tajuk: 'PELAKSANAAN MATA PELAJARAN DIURUS SECARA PROFESIONAL DAN TERANCANG',
    bahagian: [
      { nama: 'MAKLUMAT', item: [
        'CARTA ORGANISASI PANITIA', 'DATA PERIBADI GURU', 'JADUAL WAKTU MENGAJAR GURU',
        'SURAT PENUBUHAN PANITIA MATA PELAJARAN', 'SURAT PERLANTIKAN KETUA PANITIA',
        'SURAT PANGGILAN MESYUARAT', 'MINIT MESYUARAT 1, 2, 3', 'MAKLUM BALAS MESYUARAT'] },
      { nama: 'ANALISIS DATA PENGURUSAN DAN KEMENJADIAN MURID DALAM AKADEMIK', item: [
        'ANALISIS DATA MURID (PSIKOMETRIK/IKP)', 'HEADCOUNT',
        'ANALISA PEPERIKSAAN PERTENGAHAN TAHUN (UPSA)', 'ANALISA PEPERIKSAAN AKHIR TAHUN (UASA)',
        'ANALISA PEPERIKSAAN PERCUBAAN', 'ANALISA SPM', 'ANALISIS PBD'] },
      { nama: 'RUJUKAN KURIKULUM', item: [
        'DOKUMEN STANDARD KURIKULUM PENTAKSIRAN', 'DOKUMEN PENJAJARAN KURIKULUM (DPK)',
        'SPI BIL 6 2019: PELAKSANAAN KSSM (MEN ATAS) DAN PELAKSANAAN PAKEJ MATA PELAJARAN MULAI TAHUN 2020',
        'SPI BIL 12 2004: GARIS PANDUAN KERJA RUMAH MURID'] },
      { nama: 'RANCANGAN PELAJARAN TAHUNAN', item: [
        'JADUAL PENYEDIAAN RPT', 'RPT', 'PENGESANAN SUKATAN'] },
      { nama: 'MENYELARAS PENTAKSIRAN', item: [
        'JADUAL PENGGUBAL SOALAN', 'JADUAL PENTAKSIRAN', 'LAPORAN TAKLIMAT PENTAKSIRAN BILIK DARJAH (PBD)'] },
      { nama: 'MENYELARAS TUGASAN MURID', item: [
        'JADUAL PEMERIKSAAN BUKU RAMPAIAN', 'LAPORAN PEMERIKSAAN BUKU RAMPAIAN / BUKU / KERJA / BUKU NOTA'] },
      { nama: 'MENGANALISIS DATA DAN MAKLUMAT PENTAKSIRAN', item: [
        'ANALISIS ITEM', 'LAPORAN DIALOG PRESTASI', 'LAPORAN PBD'] }
    ],
    nilaiAsal: [3,3,3,3,3,3,3,2, 3,3,3,3,3,3,3, 3,3,3,3, 3,3,3, 3,3,3, 3,3, 3,3,3]
  },
  {
    kod: '3.1.2.2',
    tajuk: 'PROGRAM PENINGKATAN KUALITI PENGAJARAN GURU DIURUS SECARA TERANCANG',
    bahagian: [{ nama: '', item: [
      'PELAN STRATEGIK/TAKTIKAL/OPERASI', 'TAKWIM LDP/PLC', 'KERTAS KERJA', 'LAPORAN PROGRAM',
      'LAPORAN KOMPETENSI GURU: HRMIS', 'PENCERAPAN PDPC (FAIL RUJUK PKP/GKMP)',
      'ANALISIS PENCERAPAN (FAIL RUJUK PKP/GKMP)', 'COACHING MENTORING (FAIL RUJUK PKP/GKMP)'] }],
    nilaiAsal: [3,3,2,3,3,3,3,3]
  },
  {
    kod: '3.1.2.3',
    tajuk: 'PROGRAM PENINGKATAN PENCAPAIAN MURID DIURUS SECARA PROFESIONAL DAN TERANCANG',
    bahagian: [{ nama: '', item: [
      'PELAN STRATEGIK/TAKTIKAL/OPERASI', 'KERTAS KERJA', 'LAPORAN PROGRAM KELAS INTERVENSI/LINUS/PEMULIHAN',
      'LAPORAN PROGRAM KEM MOTIVASI AKADEMIK', 'LAPORAN PROGRAM BIMBINGAN AKADEMIK',
      'LAPORAN HARI PEMUAFAKATAN PERINGKAT SEKOLAH', 'JADUAL KELAS TAMBAHAN/INTENSIF/INTERVENSI',
      'PELAN INTERVENSI MURID YANG MENCAPAI TP1 DAN TP2'] }],
    nilaiAsal: [3,3,3,2,3,3,3,3]
  },
  {
    kod: '3.1.2.4',
    tajuk: 'BANTUAN GERAN PERKAPITA MATA PELAJARAN DIMANFAATKAN SECARA SISTEMATIK DAN TERANCANG',
    bahagian: [{ nama: '', item: [
      'MESYUARAT KEWANGAN', 'AGIHAN GERAN KEPADA SETIAP PANITIA', 'ANGGARAN BELANJA MENGURUS',
      'KERTAS KERJA', 'NOTA MINTA, BAUCER PEMBAYARAN DAN PESANAN SEKOLAH', 'REKOD PENERIMAAN',
      'REKOD PINJAMAN DAN PEMULANGAN'] }],
    nilaiAsal: [2,3,3,3,3,3,'TB']
  }
];

/* ---------------- Web app ---------------- */

// Pautan paparan awam (deployment "Anyone"): digunakan untuk kod QR dan pautan paparan lihat sahaja.
const URL_AWAM = 'https://script.google.com/macros/s/AKfycbz6Gd8KbADkdCyHMKBEZN1Yojbv1zL4yD_Psu1XOj6vYrUuCRwH2LqcUVKK9qIP5xh0wQ/exec';

// Fail eviden dikongsi "sesiapa yang ada pautan boleh lihat" supaya sesiapa yang mengimbas
// kod QR boleh membukanya. Tukar kepada false untuk hadkan kepada domain sekolah sahaja.
const KONGSI_AWAM = true;
const SAIZ_MAKS_MB = 20;
const JENIS_DIBENARKAN = /\.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png)$/i;

// Akaun yang boleh menyunting (tanda senarai semak, muat naik, tambah pautan, jana dokumen).
// Pengguna lain hanya boleh melihat. Tambah e-mel guru lain di sini jika perlu.
const PENYUNTING = ['g-55005277@moe-dl.edu.my'];

function emelPengguna_() { return (Session.getActiveUser().getEmail() || '').toLowerCase(); }
function bolehSunting_() {
  const e = emelPengguna_();
  return !!e && PENYUNTING.map(x => x.toLowerCase()).indexOf(e) >= 0;
}
function pastikanSunting_() {
  if (!bolehSunting_()) throw new Error('Akses lihat sahaja. Hubungi Ketua Panitia untuk menyunting.');
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.fail && p.item !== undefined) return halamanItem_(p.fail, Number(p.item));
  const t = HtmlService.createTemplateFromFile('Index');
  t.bacaSahaja = p.mod === 'lihat' || !bolehSunting_();
  return t.evaluate()
    .setTitle((t.bacaSahaja ? 'Paparan ' : 'Sistem ') + 'Fail Panitia ' + SUBJEK)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Halaman paparan item (dibuka melalui kod QR). */
function halamanItem_(kod, item) {
  const t = HtmlService.createTemplateFromFile('Lihat');
  try {
    const d = getFail(kod);
    if (!(item >= 0 && item < d.items.length)) throw new Error('Item tidak wujud.');
    const v = d.markah[item];
    t.ralat = '';
    t.kod = kod; t.tajuk = d.tajuk; t.bil = item + 1; t.nama = d.items[item];
    t.status = v === 3 ? 'Lengkap' : v === 2 ? 'Ada tetapi tidak lengkap' : v === 1 ? 'Tiada' : v === 'TB' ? 'Tidak berkaitan' : 'Belum ditanda';
    t.statusKod = String(v);
    t.fail = d.fail.filter(x => x.item === item);
    t.pautan = d.pautan[item] || [];
  } catch (err) {
    t.ralat = err.message; t.kod = kod; t.tajuk = ''; t.bil = ''; t.nama = ''; t.status = ''; t.statusKod = ''; t.fail = []; t.pautan = [];
  }
  t.subjek = SUBJEK; t.sekolah = SEKOLAH.nama; t.tahun = TAHUN; t.appUrl = URL_AWAM || (ScriptApp.getService().getUrl() + '?mod=lihat');
  return t.evaluate().setTitle('Eviden FAIL ' + kod + ' — ' + SUBJEK)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Jalankan sekali dari editor untuk mencipta folder FAIL 3.1.2.1 – 3.1.2.4. */
function setup() {
  const peta = folderFail_();
  Object.keys(peta).forEach(k => Logger.log('FAIL ' + k + ' -> ' + DriveApp.getFolderById(peta[k]).getUrl()));
}

/* ---------------- Data untuk antara muka ---------------- */

function getDashboard() {
  const peta = folderFail_();
  return {
    subjek: SUBJEK, tahun: TAHUN, sekolah: SEKOLAH.nama,
    pengguna: Session.getActiveUser().getEmail() || '',
    rootUrl: DriveApp.getFolderById(ROOT_FOLDER_ID).getUrl(),
    appUrl: ScriptApp.getService().getUrl(),
    urlAwam: URL_AWAM,
    bolehSunting: bolehSunting_(),
    saizMaksMB: SAIZ_MAKS_MB,
    fails: FAILS.map(f => dataFail_(f, peta[f.kod]))
  };
}

function getFail(kod) {
  const f = cariFail_(kod);
  return dataFail_(f, folderFail_()[kod]);
}

function simpanMarkah(kod, markah) {
  pastikanSunting_();
  const f = cariFail_(kod);
  const n = senaraiItem_(f).length;
  if (!Array.isArray(markah) || markah.length !== n) throw new Error('Data senarai semak tidak lengkap.');
  const bersih = markah.map(v => (v === 1 || v === 2 || v === 3 || v === 'TB') ? v : (v == '1' || v == '2' || v == '3') ? Number(v) : '');
  kunci_(() => {
    const props = PropertiesService.getScriptProperties();
    props.setProperty('markah_' + kod, JSON.stringify(bersih));
    props.setProperty('kemaskini_' + kod, JSON.stringify({ oleh: Session.getActiveUser().getEmail() || '', pada: sekarang_() }));
  });
  return getFail(kod);
}

/** Padankan (atau nyahpadan, item = -1) satu fail dalam folder FAIL dengan item KANDUNGAN. */
function padankanFail(kod, fileId, item) {
  pastikanSunting_();
  const f = cariFail_(kod);
  const n = senaraiItem_(f).length;
  item = Number(item);
  if (!(item >= -1 && item < n)) throw new Error('Item tidak sah.');
  kunci_(() => {
    const peta = petaFail_(kod);
    if (item < 0) delete peta[fileId]; else peta[fileId] = item;
    PropertiesService.getScriptProperties().setProperty('peta_' + kod, JSON.stringify(peta));
  });
  return getFail(kod);
}

/** Muat naik satu fail (doc/xls/pdf/jpeg...) terus ke folder FAIL dan padankan dengan item. */
function muatNaikFail(kod, item, nama, mime, base64) {
  pastikanSunting_();
  const f = cariFail_(kod);
  item = Number(item);
  if (!(item >= 0 && item < senaraiItem_(f).length)) throw new Error('Item tidak sah.');
  nama = String(nama || '').trim();
  if (!JENIS_DIBENARKAN.test(nama)) throw new Error('Jenis fail tidak dibenarkan. Guna PDF, Word (doc/docx), Excel (xls/xlsx) atau gambar (jpg/jpeg/png).');
  const bytes = Utilities.base64Decode(base64);
  if (bytes.length > SAIZ_MAKS_MB * 1024 * 1024) throw new Error('Saiz fail melebihi ' + SAIZ_MAKS_MB + ' MB.');
  const folder = DriveApp.getFolderById(folderFail_()[kod]);
  const file = folder.createFile(Utilities.newBlob(bytes, mime || 'application/octet-stream', nama));
  file.setDescription('FAIL ' + kod + ' | Item ' + (item + 1) + ': ' + senaraiItem_(f)[item] +
    ' | Dimuat naik oleh ' + (Session.getActiveUser().getEmail() || '-') + ' pada ' + sekarang_());
  kongsiItem_(file);
  kunci_(() => {
    const peta = petaFail_(kod);
    peta[file.getId()] = item;
    PropertiesService.getScriptProperties().setProperty('peta_' + kod, JSON.stringify(peta));
  });
  return getFail(kod);
}

/** Tambah pautan (Google Drive, laman web, dll.) sebagai eviden bagi item. */
function tambahPautan(kod, item, tajuk, url) {
  pastikanSunting_();
  const f = cariFail_(kod);
  item = Number(item);
  if (!(item >= 0 && item < senaraiItem_(f).length)) throw new Error('Item tidak sah.');
  url = String(url || '').trim();
  if (!/^https?:\/\/\S+$/i.test(url)) throw new Error('Pautan mesti bermula dengan http:// atau https://');
  tajuk = String(tajuk || '').trim() || url;
  kunci_(() => {
    const kunci = 'pautan_' + kod + '_' + item;
    const props = PropertiesService.getScriptProperties();
    const senarai = JSON.parse(props.getProperty(kunci) || '[]');
    senarai.push({ id: Utilities.getUuid().slice(0, 8), tajuk: tajuk.slice(0, 150), url: url.slice(0, 1500),
      oleh: Session.getActiveUser().getEmail() || '', pada: sekarang_() });
    const json = JSON.stringify(senarai);
    if (json.length > 8500) throw new Error('Terlalu banyak pautan untuk item ini.');
    props.setProperty(kunci, json);
  });
  return getFail(kod);
}

function buangPautan(kod, item, id) {
  pastikanSunting_();
  cariFail_(kod);
  kunci_(() => {
    const kunci = 'pautan_' + kod + '_' + Number(item);
    const props = PropertiesService.getScriptProperties();
    const senarai = JSON.parse(props.getProperty(kunci) || '[]').filter(x => x.id !== id);
    props.setProperty(kunci, JSON.stringify(senarai));
  });
  return getFail(kod);
}

/** Padam fail yang dipilih: dipindahkan ke Trash Google Drive (boleh dipulihkan 30 hari) dan dibuang daripada sistem. */
function padamFail(kod, ids) {
  pastikanSunting_();
  cariFail_(kod);
  if (!Array.isArray(ids) || !ids.length) throw new Error('Tiada fail dipilih.');
  const folderId = folderFail_()[kod];
  const berjaya = [], gagal = [];
  ids.forEach(id => {
    try {
      let el;
      try { el = DriveApp.getFileById(id); } catch (e) { el = DriveApp.getFolderById(id); }
      // Keselamatan: hanya fail yang berada dalam folder FAIL ini boleh dipadam.
      let dalam = false;
      const p = el.getParents();
      while (p.hasNext()) if (p.next().getId() === folderId) dalam = true;
      if (!dalam) throw new Error('Bukan dalam folder FAIL ' + kod);
      el.setTrashed(true);
      berjaya.push(id);
    } catch (e) {
      gagal.push(id);
    }
  });
  kunci_(() => {
    const peta = petaFail_(kod);
    berjaya.forEach(id => delete peta[id]);
    PropertiesService.getScriptProperties().setProperty('peta_' + kod, JSON.stringify(peta));
  });
  const d = getFail(kod);
  d.dipadam = berjaya.length;
  d.gagalPadam = gagal.length;
  return d;
}

/* ---------------- Jana dokumen senarai semak ---------------- */

function janaSenaraiSemak(kod) {
  pastikanSunting_();
  const f = cariFail_(kod);
  const folder = DriveApp.getFolderById(folderFail_()[kod]);
  const markah = markah_(f);
  const r = kira_(markah);
  const nama = 'SENARAI SEMAK FAIL ' + kod + ' ' + SUBJEK;
  const A = DocumentApp.Attribute, H = DocumentApp.HorizontalAlignment;

  const doc = DocumentApp.create(nama);
  const fileDoc = DriveApp.getFileById(doc.getId());
  try {
    const body = doc.getBody();
    body.setMarginTop(36).setMarginBottom(36).setMarginLeft(50).setMarginRight(50);
    const asas = {}; asas[A.FONT_FAMILY] = 'Arial'; asas[A.FONT_SIZE] = 10;
    body.setAttributes(asas);

    const p0 = body.getParagraphs()[0];
    p0.setText(SEKOLAH.nama);
    gaya_(p0, { b: true, s: 13, al: H.CENTER });
    gaya_(body.appendParagraph(SEKOLAH.alamat), { b: false, s: 10, al: H.CENTER });
    gaya_(body.appendParagraph(SEKOLAH.hubungan), { b: false, s: 8, al: H.CENTER });
    body.appendHorizontalRule();
    gaya_(body.appendParagraph('SENARAI SEMAK FAIL PANITIA ' + TAHUN), { b: true, s: 11, al: H.LEFT });
    gaya_(body.appendParagraph('SUBJEK : ' + SUBJEK), { b: true, s: 11 });
    gaya_(body.appendParagraph('FAIL ' + kod + '    ' + f.tajuk).setSpacingBefore(6), { b: true, s: 10 });
    gaya_(body.appendParagraph('SILA TANDAKAN DI RUANGAN PENCAPAIAN:  1 - TIADA   2 - ADA TETAPI TIDAK LENGKAP   3 - LENGKAP   TB - TIDAK BERKAITAN')
      .setSpacingBefore(6).setSpacingAfter(6), { b: false, s: 8 });

    const baris = [['BIL', 'KANDUNGAN', '1', '2', '3']];
    const jenis = ['kepala'];
    let i = 0;
    f.bahagian.forEach((b, bi) => {
      if (b.nama) { baris.push([(bi + 1) + '.', b.nama, '', '', '']); jenis.push('bahagian'); }
      b.item.forEach((nm, j) => {
        const v = markah[i];
        baris.push([b.nama ? '' : String(j + 1), nm, v === 1 ? '/' : '', v === 2 ? '/' : '', v === 3 ? '/' : (v === 'TB' ? 'TB' : '')]);
        jenis.push('item');
        i++;
      });
    });
    baris.push(['', 'JUM A', String(r.c1), String(r.c2), String(r.c3)]); jenis.push('jum');
    baris.push(['', 'JUM A x 1  /  JUM A x 2  /  JUM A x 3', String(r.c1), String(r.c2 * 2), String(r.c3 * 3)]); jenis.push('jum');
    baris.push(['', 'JUM B', '', '', String(r.jumB)]); jenis.push('jum');
    baris.push(['', 'PERATUS = JUM B/' + r.maks + ' X 100', '', '', r.peratusTeks]); jenis.push('jum');

    const t = body.appendTable(baris);
    t.setBorderWidth(0.75);
    const lebar = [32, 330, 38, 38, 38];
    for (let x = 0; x < t.getNumRows(); x++) {
      const row = t.getRow(x);
      for (let y = 0; y < 5; y++) {
        const c = row.getCell(y);
        c.setWidth(lebar[y]).setPaddingTop(2).setPaddingBottom(2);
        const tebal = jenis[x] !== 'item';
        gaya_(c.getChild(0).asParagraph(), { b: tebal, s: 9, al: (y === 1 && jenis[x] !== 'kepala') ? H.LEFT : H.CENTER });
        if (jenis[x] === 'kepala' || jenis[x] === 'bahagian') c.setBackgroundColor('#E8EEF7');
      }
    }

    body.appendParagraph('').setSpacingAfter(12);
    const garis = '\n\n____________________\n(                              )';
    const tt = body.appendTable([
      ['*Semakan 1: Ketua Panitia', '*Semakan 2: GKMP', '*Semakan 3: GPK 1 / Pengetua'],
      [garis, garis, garis]
    ]);
    tt.setBorderWidth(0);
    for (let x = 0; x < 2; x++) for (let y = 0; y < 3; y++) gaya_(tt.getCell(x, y).getChild(0).asParagraph(), { b: false, s: 8, i: x === 0 });
    gaya_(body.appendParagraph('Dijana oleh Sistem Fail Panitia ' + SUBJEK + ' pada ' + sekarang_()), { b: false, s: 7, c: '#888888' });
    doc.saveAndClose();
  } catch (e) {
    fileDoc.setTrashed(true);
    throw e;
  }

  // Ganti versi lama yang dijana sistem (ke Trash, boleh dipulihkan).
  [nama, nama + '.pdf'].forEach(n => {
    const it = folder.getFilesByName(n);
    while (it.hasNext()) it.next().setTrashed(true);
  });
  fileDoc.moveTo(folder);
  const pdf = folder.createFile(fileDoc.getAs(MimeType.PDF)).setName(nama + '.pdf');
  kongsiItem_(fileDoc); kongsiItem_(pdf);
  return { docUrl: fileDoc.getUrl(), pdfUrl: pdf.getUrl(), fail: getFail(kod) };
}

function gaya_(el, o) {
  const A = DocumentApp.Attribute, a = {};
  if ('b' in o) a[A.BOLD] = o.b;
  if ('i' in o) a[A.ITALIC] = o.i;
  if (o.s) a[A.FONT_SIZE] = o.s;
  if (o.c) a[A.FOREGROUND_COLOR] = o.c;
  if (o.al) a[A.HORIZONTAL_ALIGNMENT] = o.al;
  el.setAttributes(a);
  return el;
}

/**
 * Jalankan dari editor: kongsi folder FAIL 3.1.2.1 – 3.1.2.4 dan semua fail di dalamnya
 * sebagai "sesiapa yang ada pautan boleh lihat" (atau domain sahaja jika KONGSI_AWAM = false).
 */
function kongsiSemuaEviden() {
  const peta = folderFail_();
  let ok = 0, gagal = 0;
  const jalan = folder => {
    if (kongsiItem_(folder)) ok++; else gagal++;
    const f = folder.getFiles();
    while (f.hasNext()) { if (kongsiItem_(f.next())) ok++; else gagal++; }
    const s = folder.getFolders();
    while (s.hasNext()) jalan(s.next());
  };
  Object.keys(peta).forEach(k => jalan(DriveApp.getFolderById(peta[k])));
  Logger.log('Dikongsi: ' + ok + ' · Gagal: ' + gagal);
  return { ok: ok, gagal: gagal };
}

function kongsiItem_(item) {
  try {
    item.setSharing(KONGSI_AWAM ? DriveApp.Access.ANYONE_WITH_LINK : DriveApp.Access.DOMAIN_WITH_LINK, DriveApp.Permission.VIEW);
    return true;
  } catch (e) {
    Logger.log('Tidak dapat kongsi ' + item.getName() + ': ' + e.message);
    return false;
  }
}

/* ---------------- Fungsi dalaman ---------------- */

function dataFail_(f, folderId) {
  const folder = DriveApp.getFolderById(folderId);
  const items = senaraiItem_(f);
  const markah = markah_(f);
  const peta = petaFail_(f.kod);
  const fail = [];
  const it = folder.getFiles();
  while (it.hasNext()) {
    const x = it.next();
    const idx = Object.prototype.hasOwnProperty.call(peta, x.getId()) ? peta[x.getId()] : -1;
    fail.push({
      id: x.getId(), nama: x.getName(), url: x.getUrl(), jenis: x.getMimeType(),
      saiz: x.getSize(), tarikh: Utilities.formatDate(x.getLastUpdated(), ZON, 'dd/MM/yyyy HH:mm'),
      masa: x.getLastUpdated().getTime(), item: idx < items.length ? idx : -1
    });
  }
  const sub = folder.getFolders();
  while (sub.hasNext()) {
    const x = sub.next();
    const idx = Object.prototype.hasOwnProperty.call(peta, x.getId()) ? peta[x.getId()] : -1;
    fail.push({ id: x.getId(), nama: x.getName(), url: x.getUrl(), jenis: 'folder', saiz: 0,
      tarikh: Utilities.formatDate(x.getLastUpdated(), ZON, 'dd/MM/yyyy HH:mm'), masa: x.getLastUpdated().getTime(),
      item: idx < items.length ? idx : -1 });
  }
  fail.sort((a, b) => b.masa - a.masa);
  const semua = PropertiesService.getScriptProperties().getProperties();
  const kemaskini = JSON.parse(semua['kemaskini_' + f.kod] || 'null');
  const pautan = items.map((_, n) => JSON.parse(semua['pautan_' + f.kod + '_' + n] || '[]'));
  return {
    kod: f.kod, tajuk: f.tajuk,
    bahagian: f.bahagian.map(b => ({ nama: b.nama, bil: b.item.length })),
    items: items, markah: markah, ringkasan: kira_(markah), pautan: pautan,
    folderUrl: folder.getUrl(), fail: fail, kemaskini: kemaskini
  };
}

function kira_(markah) {
  let c1 = 0, c2 = 0, c3 = 0, tb = 0, kosong = 0;
  markah.forEach(v => { if (v === 1) c1++; else if (v === 2) c2++; else if (v === 3) c3++; else if (v === 'TB') tb++; else kosong++; });
  const jumB = c1 + c2 * 2 + c3 * 3;
  const maks = (markah.length - tb) * 3; // item TB tidak dikira
  const peratus = maks ? jumB / maks * 100 : 0;
  return { c1, c2, c3, tb, kosong, jumB, maks, peratus, peratusTeks: peratus.toFixed(2) + '%' };
}

function senaraiItem_(f) {
  return f.bahagian.reduce((a, b) => a.concat(b.item), []);
}

function markah_(f) {
  const s = PropertiesService.getScriptProperties().getProperty('markah_' + f.kod);
  const n = senaraiItem_(f).length;
  let m = s ? JSON.parse(s) : f.nilaiAsal.slice();
  if (m.length !== n) m = f.nilaiAsal.slice(0, n).concat(new Array(Math.max(0, n - f.nilaiAsal.length)).fill(''));
  return m;
}

function petaFail_(kod) {
  return JSON.parse(PropertiesService.getScriptProperties().getProperty('peta_' + kod) || '{}');
}

function cariFail_(kod) {
  const f = FAILS.filter(x => x.kod === kod)[0];
  if (!f) throw new Error('FAIL ' + kod + ' tidak wujud.');
  return f;
}

/** Pastikan folder "FAIL 3.1.2.x" wujud dalam folder utama; pulangkan {kod: folderId}. */
function folderFail_() {
  const props = PropertiesService.getScriptProperties();
  const simpan = JSON.parse(props.getProperty('folderFail') || '{}');
  let ubah = false;
  const root = DriveApp.getFolderById(ROOT_FOLDER_ID);
  FAILS.forEach(f => {
    let ok = false;
    if (simpan[f.kod]) {
      try { ok = !DriveApp.getFolderById(simpan[f.kod]).isTrashed(); } catch (e) { ok = false; }
    }
    if (!ok) {
      const nama = 'FAIL ' + f.kod;
      const it = root.getFoldersByName(nama);
      simpan[f.kod] = it.hasNext() ? it.next().getId() : root.createFolder(nama).getId();
      ubah = true;
    }
  });
  if (ubah) props.setProperty('folderFail', JSON.stringify(simpan));
  return simpan;
}

function kunci_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function sekarang_() {
  return Utilities.formatDate(new Date(), ZON, 'dd/MM/yyyy HH:mm');
}
