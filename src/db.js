import * as SQLite from 'expo-sqlite';

// Veritabanı dosyası telefonda kalır; uygulama kapanınca silinmez
const db = SQLite.openDatabaseSync('vikigundem.db');

// saved.json: makalenin API'den gelen hâli (Detay ekranı aynı nesneyle açılsın diye)
// searches: son aramalar (ek kural 8)
db.execSync(`
  CREATE TABLE IF NOT EXISTS saved (
    pageid INTEGER PRIMARY KEY,
    title TEXT,
    json TEXT,
    saved_at INTEGER
  );
  CREATE TABLE IF NOT EXISTS searches (
    text TEXT PRIMARY KEY,
    searched_at INTEGER
  );
`);

export async function kaydet(makale) {
  await db.runAsync(
    'INSERT OR REPLACE INTO saved (pageid, title, json, saved_at) VALUES (?, ?, ?, ?)',
    makale.pageid,
    makale.titles.normalized,
    JSON.stringify(makale),
    Date.now()
  );
}

export async function sil(pageid) {
  await db.runAsync('DELETE FROM saved WHERE pageid = ?', pageid);
}

export async function kayitliMi(pageid) {
  const satir = await db.getFirstAsync('SELECT pageid FROM saved WHERE pageid = ?', pageid);
  return satir !== null;
}

export async function kaydedilenleriGetir() {
  const satirlar = await db.getAllAsync('SELECT json FROM saved ORDER BY saved_at ASC');
  return satirlar.map((satir) => JSON.parse(satir.json));
}

// Aramayı kaydeder; aynı arama varsa zamanı güncellenir (en başa geçer), en yeni 5 tanesi kalır
export async function aramaEkle(metin) {
  await db.runAsync('INSERT OR REPLACE INTO searches (text, searched_at) VALUES (?, ?)', metin, Date.now());

  // Yeniden eskiye sırala; ilk 5'ten sonrakileri sil
  const satirlar = await db.getAllAsync('SELECT text FROM searches ORDER BY searched_at DESC');
  for (const satir of satirlar.slice(5)) {
    await db.runAsync('DELETE FROM searches WHERE text = ?', satir.text);
  }
}

export async function sonAramalariGetir() {
  const satirlar = await db.getAllAsync('SELECT text FROM searches ORDER BY searched_at DESC LIMIT 5');
  return satirlar.map((satir) => satir.text);
}
