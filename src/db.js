import * as SQLite from 'expo-sqlite';

// Veritabanı dosyası telefonda kalır; uygulama kapanınca silinmez
const db = SQLite.openDatabaseSync('vikigundem.db');

// json: makalenin API'den gelen hâli (Detay ekranı aynı nesneyle açılsın diye)
db.execSync(`
  CREATE TABLE IF NOT EXISTS saved (
    pageid INTEGER PRIMARY KEY,
    title TEXT,
    json TEXT,
    saved_at INTEGER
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
