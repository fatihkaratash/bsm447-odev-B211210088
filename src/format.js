// Türkçe küçük harfe çevirir: "İ" → "i", "I" → "ı" (telefonun dil ayarından bağımsız)
export function kucukHarf(metin) {
  return metin.replaceAll('İ', 'i').replaceAll('I', 'ı').toLowerCase();
}
