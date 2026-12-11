import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { gundemiGetir, ISTEK_BASLIGI } from '../api';
import { aramaIcin, kisalt, kucukHarf } from '../format';
import { aramaEkle, sonAramalariGetir } from '../db';

// Altın, gümüş, bronz
const ROZET_RENKLERI = ['#d4a017', '#9aa0a6', '#b87333'];

export default function ListScreen({ navigation }) {
  const [makaleler, setMakaleler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');
  const [sonAramalar, setSonAramalar] = useState([]);

  async function yukle() {
    setYukleniyor(true);
    setHata(null);
    try {
      const gelen = await gundemiGetir();
      setMakaleler(gelen);
    } catch {
      setHata('Bağlantı kurulamadı. İnternetinizi kontrol edin.');
    } finally {
      setYukleniyor(false);
    }
  }

  // Klavyede "Ara"ya basınca arama son aramalara eklenir ("Iran" ve "iran" aynı çip olsun diye küçük harfle)
  async function aramayiKaydet() {
    const metin = kucukHarf(arama.trim());
    if (!metin) return;
    try {
      await aramaEkle(metin);
      setSonAramalar(await sonAramalariGetir());
    } catch {
      // Kaydedilemezse arama yine çalışır, sadece çip eklenmez
    }
  }

  // Ekran ilk açıldığında veriyi bir kez çek, son aramaları veritabanından oku
  useEffect(() => {
    yukle();
    sonAramalariGetir().then(setSonAramalar).catch(() => {});
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3366cc" />
        <Text style={styles.info}>Yükleniyor…</Text>
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>{hata}</Text>
        <Pressable style={styles.button} onPress={yukle}>
          <Text style={styles.buttonText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  // Çubukların uzunluğu en çok okunan makaleye göre oranlanır
  let enYuksek = 1;
  for (const makale of makaleler) {
    if (makale.views > enYuksek) {
      enYuksek = makale.views;
    }
  }

  // Arama büyük/küçük harfe duyarsız: iki taraf da küçük harfe çevrilir (boş arama hepsini gösterir)
  const aranan = aramaIcin(arama.trim());
  const gorunen = makaleler.filter((m) => aramaIcin(m.titles.normalized).includes(aranan));

  return (
    <View style={styles.list}>
      <TextInput
        style={styles.search}
        placeholder="Makale ara…"
        value={arama}
        onChangeText={setArama}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        onSubmitEditing={aramayiKaydet}
      />
      {sonAramalar.length > 0 && (
        <View style={styles.chips}>
          {sonAramalar.map((metin) => (
            <Pressable key={metin} style={styles.chip} onPress={() => setArama(metin)}>
              <Text style={styles.chipText}>{metin}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <FlatList
        data={gorunen}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(item) => String(item.pageid)}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => navigation.navigate('Detay', { article: item })}>
            {/* Listenin ilk 3 makalesi altın, gümüş, bronz rozetle gösterilir */}
            {makaleler.indexOf(item) < 3 ? (
              <View style={[styles.rozet, { backgroundColor: ROZET_RENKLERI[makaleler.indexOf(item)] }]}>
                <Text style={styles.rozetText}>{item.rank}</Text>
              </View>
            ) : (
              <Text style={styles.rank}>{item.rank}</Text>
            )}
            {item.thumbnail ? (
              <Image source={{ uri: item.thumbnail.source, headers: ISTEK_BASLIGI }} style={styles.image} />
            ) : (
              <View style={[styles.image, styles.placeholder]}>
                <Text style={styles.placeholderText}>{item.titles.normalized[0]}</Text>
              </View>
            )}
            <View style={styles.content}>
              <Text style={styles.title}>{item.titles.normalized}</Text>
              <View style={styles.barBack}>
                <View style={[styles.bar, { width: `${(item.views / enYuksek) * 100}%` }]} />
              </View>
              <Text style={styles.views}>{kisalt(item.views)} görüntülenme</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.info}>Kayıt yok</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  info: {
    marginTop: 12,
    fontSize: 15,
    color: '#54595d',
    textAlign: 'center',
  },
  button: {
    marginTop: 16,
    backgroundColor: '#3366cc',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#eaf3ff',
  },
  chipText: {
    fontSize: 14,
    color: '#3366cc',
  },
  search: {
    margin: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#a2a9b1',
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eaecf0',
  },
  rozet: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rozetText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#fff',
  },
  rank: {
    width: 32,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3366cc',
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: '#eaecf0',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#a2a9b1',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: '#202122',
  },
  barBack: {
    height: 6,
    marginTop: 6,
    borderRadius: 3,
    backgroundColor: '#eaecf0',
  },
  bar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3366cc',
  },
  views: {
    marginTop: 4,
    fontSize: 12,
    color: '#72777d',
  },
});
