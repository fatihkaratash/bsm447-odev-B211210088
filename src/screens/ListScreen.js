import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { gundemiGetir, ISTEK_BASLIGI } from '../api';
import { kisalt } from '../format';

// Altın, gümüş, bronz
const ROZET_RENKLERI = ['#d4a017', '#9aa0a6', '#b87333'];

export default function ListScreen({ navigation }) {
  const [makaleler, setMakaleler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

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

  // Ekran ilk açıldığında veriyi bir kez çek
  useEffect(() => {
    yukle();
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

  return (
    <FlatList
      style={styles.list}
      data={makaleler}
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
    backgroundColor: '#fff',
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
