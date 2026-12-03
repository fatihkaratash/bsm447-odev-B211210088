import { kucukHarf } from './format';

// Vikipedi dili: "en" yapılırsa İngilizce Vikipedi gelir
const DIL = 'tr';

// Vikipedi kimliği belirsiz istekleri reddeder (403); veri ve görsel isteklerinde uygulamanın adını gönderiyoruz
export const ISTEK_BASLIGI = { 'User-Agent': 'Vikigundem/1.0 (BSM447 odev)' };

// Başlığı ya da açıklaması bunlarla başlayan bir kelime içeren makaleler gösterilmez
const YASAKLI_KOKLER = ['porn', 'cinsel', 'zoofili', 'erotik', 'mastürbasyon', 'orgazm', 'fetiş', 'fahişe', 'genelev', 'sevişme'];
// Bunlar tam kelime olarak aranır ("seksen" gibi kelimeler süzülmesin diye)
const YASAKLI_KELIMELER = ['seks', 'seksi', 'sex'];

// Bugünden "gunGeri" gün önceki tarihi 2026/12/12 biçiminde verir
function tarihYolu(gunGeri) {
  const tarih = new Date();
  tarih.setDate(tarih.getDate() - gunGeri);
  const yil = tarih.getFullYear();
  const ay = String(tarih.getMonth() + 1).padStart(2, '0');
  const gun = String(tarih.getDate()).padStart(2, '0');
  return `${yil}/${ay}/${gun}`;
}

// Türkçe harfler; bunların dışındaki her karakter (boşluk, nokta, parantez, rakam...) kelimeyi bitirir
const HARFLER = 'abcçdefgğhıijklmnoöpqrsştuüvwxyzâîû';

// Başlık ve açıklamayı kelimelere ayırır; yasaklı bir kelime bulursa false döner
function uygunMu(makale) {
  const metin = kucukHarf(makale.titles.normalized + ' ' + (makale.description ?? ''));

  // Harf harf ilerle: harfse kelimeye ekle, değilse kelime bitti
  const kelimeler = [];
  let kelime = '';
  for (const harf of metin + ' ') {
    if (HARFLER.includes(harf)) {
      kelime = kelime + harf;
    } else if (kelime !== '') {
      kelimeler.push(kelime);
      kelime = '';
    }
  }

  for (const k of kelimeler) {
    if (YASAKLI_KELIMELER.includes(k)) {
      return false;
    }
    for (const kok of YASAKLI_KOKLER) {
      if (k.startsWith(kok)) {
        return false;
      }
    }
  }
  return true;
}

// Dünün en çok okunanlarını getirir; liste boşsa bir önceki güne bakar (en çok 3 gün)
export async function gundemiGetir() {
  let sunucuCevapVerdi = false;

  for (let gunGeri = 1; gunGeri <= 3; gunGeri++) {
    const adres = `https://${DIL}.wikipedia.org/api/rest_v1/feed/featured/${tarihYolu(gunGeri)}`;
    // no-cache: telefon eski cevabı saklamış olsa bile internete sorulur; internet yoksa hata ekranı çıkar
    const cevap = await fetch(adres, { headers: { ...ISTEK_BASLIGI, 'Cache-Control': 'no-cache' } });
    if (!cevap.ok) continue;

    sunucuCevapVerdi = true;
    const veri = await cevap.json();
    const makaleler = veri.mostread?.articles ?? [];
    if (makaleler.length > 0) {
      return makaleler.filter(uygunMu);
    }
  }

  // Üç günün hiçbirinde sunucu düzgün cevap vermediyse hata ekranı çıksın
  if (!sunucuCevapVerdi) {
    throw new Error('Sunucu hatası');
  }
  return [];
}
