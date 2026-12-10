import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Image } from 'expo-image';
import { ISTEK_BASLIGI } from '../api';
import { kaydedilenleriGetir } from '../db';

export default function SavedScreen() {
  // null: veritabanından henüz okunmadı (bu sırada "Kayıt yok" yazmasın)
  const [kayitlar, setKayitlar] = useState(null);

  // Sekmeye her gelindiğinde veritabanından yeniden oku (Detay'da yapılan değişiklik görünsün)
  useFocusEffect(
    useCallback(() => {
      kaydedilenleriGetir().then(setKayitlar).catch(() => setKayitlar([]));
    }, [])
  );

  return (
    <FlatList
      style={styles.list}
      data={kayitlar ?? []}
      keyExtractor={(item) => String(item.pageid)}
      renderItem={({ item }) => (
        <View style={styles.row}>
          {item.thumbnail ? (
            <Image source={{ uri: item.thumbnail.source, headers: ISTEK_BASLIGI }} style={styles.image} />
          ) : (
            <View style={styles.image} />
          )}
          <View style={styles.content}>
            <Text style={styles.title}>{item.titles.normalized}</Text>
            {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
          </View>
        </View>
      )}
      ListEmptyComponent={kayitlar && <Text style={styles.info}>Kayıt yok</Text>}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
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
  image: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: '#eaecf0',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: '#202122',
  },
  description: {
    marginTop: 2,
    fontSize: 13,
    color: '#72777d',
  },
  info: {
    marginTop: 24,
    fontSize: 15,
    color: '#54595d',
    textAlign: 'center',
  },
});
