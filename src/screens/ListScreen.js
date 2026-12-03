import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { gundemiGetir } from '../api';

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

  return (
    <FlatList
      style={styles.list}
      data={makaleler}
      keyExtractor={(item) => String(item.pageid)}
      renderItem={({ item }) => (
        <Pressable style={styles.row} onPress={() => navigation.navigate('Detay', { article: item })}>
          <Text style={styles.rank}>{item.rank}</Text>
          <Text style={styles.title}>{item.titles.normalized}</Text>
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
  rank: {
    width: 32,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#3366cc',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#202122',
  },
});
