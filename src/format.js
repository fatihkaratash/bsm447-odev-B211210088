// Türkçe küçük harfe çevirir: "İ" → "i", "I" → "ı" (telefonun dil ayarından bağımsız)
export function kucukHarf(metin) {
  return metin.replaceAll('İ', 'i').replaceAll('I', 'ı').toLowerCase();
}

// Arama için: "ı" ile "i"yi aynı sayar; İngilizce klavyeyle "NECATI" yazan da "Necati"yi bulur
export function aramaIcin(metin) {
  return kucukHarf(metin).replaceAll('ı', 'i');
}

// Büyük sayıyı kısaltır: 950 → "950", 12400 → "12,4 B", 1250000 → "1,25 Mn"
export function kisalt(sayi) {
  if (sayi >= 1000000) {
    return (sayi / 1000000).toFixed(2).replace('.', ',') + ' Mn';
  }
  if (sayi >= 1000) {
    return (sayi / 1000).toFixed(1).replace('.', ',') + ' B';
  }
  return String(sayi);
}
