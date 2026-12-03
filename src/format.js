// Türkçe küçük harfe çevirir: "İ" → "i", "I" → "ı" (telefonun dil ayarından bağımsız)
export function kucukHarf(metin) {
  return metin.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
}
