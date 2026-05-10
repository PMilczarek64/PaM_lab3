import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Button,
  FlatList,
  Text,
  TextInput,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('');

  const [filterUserId, setFilterUserId] = useState('');

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);

      const url = filterUserId
        ? `https://jsonplaceholder.typicode.com/posts?userId=${filterUserId}`
        : 'https://jsonplaceholder.typicode.com/posts'; // https://api.jsonplaceholder.dev nie odpowiadał, dlatego został zmaieniony

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Błąd HTTP: ${response.status}`);
      }

      const json = await response.json();

      setPosts(json);
    } catch (e: any) {
      setError(e.message || 'Wystąpił błąd');
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    if (!title || !body || !userId) {
      Alert.alert('Błąd', 'Uzupełnij wszystkie pola');
      return;
    }

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts', 
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title,
            body,
            userId: Number(userId),
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Błąd HTTP: ${response.status}`);
      }

      const json = await response.json();

      Alert.alert(
        'Sukces',
        `Dodano post o ID: ${json.id}`
      );

      setTitle('');
      setBody('');
      setUserId('');

    } catch (e: any) {
      Alert.alert(
        'Błąd',
        e.message || 'Próba dodania posta nieudana'
      );
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" />
        <Text>Ładowanie danych</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text>Błąd: {error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <FlatList
        ListHeaderComponent={
          <>
            <Text
              style={{
                fontSize: 24,
                fontWeight: 'bold',
                marginBottom: 16,
              }}
            >
              Lista postów
            </Text>

            <View
              style={{
                marginBottom: 16,
                padding: 12,
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 8,
              }}
            >
              <Text
                style={{
                  fontWeight: 'bold',
                  marginBottom: 10,
                  fontSize: 16,
                }}
              >
                Filtruj po userId
              </Text>

              <TextInput
                placeholder="filtruj po ID użytkownika"
                value={filterUserId}
                onChangeText={setFilterUserId}
                keyboardType="numeric"
                style={{
                  borderWidth: 1,
                  borderColor: '#ccc',
                  padding: 10,
                  borderRadius: 6,
                }}
              />

              <View style={{ marginTop: 10 }}>
                <Button
                  title="Filtruj"
                  onPress={fetchPosts}
                />
              </View>
            </View>

            <View
              style={{
                marginBottom: 20,
                padding: 12,
                borderWidth: 1,
                borderColor: '#ccc',
                borderRadius: 8,
              }}
            >
              <TextInput
                placeholder="Tytuł"
                value={title}
                onChangeText={setTitle}
                style={{
                  borderWidth: 1,
                  borderColor: '#ccc',
                  marginBottom: 10,
                  padding: 10,
                  borderRadius: 6,
                }}
              />

              <TextInput
                placeholder="Treść"
                value={body}
                onChangeText={setBody}
                multiline
                style={{
                  borderWidth: 1,
                  borderColor: '#ccc',
                  marginBottom: 10,
                  padding: 10,
                  borderRadius: 6,
                  minHeight: 80,
                }}
              />

              <TextInput
                placeholder="User ID"
                value={userId}
                onChangeText={setUserId}
                keyboardType="numeric"
                style={{
                  borderWidth: 1,
                  borderColor: '#ccc',
                  marginBottom: 10,
                  padding: 10,
                  borderRadius: 6,
                }}
              />

              <Button
                title="Wyślij post"
                onPress={createPost}
              />
            </View>
          </>
        }
        data={posts}
        keyExtractor={(item: any) => String(item.id)}
        renderItem={({ item }: any) => (
          <View
            style={{
              borderWidth: 1,
              borderColor: '#ccc',
              padding: 12,
              borderRadius: 8,
              marginBottom: 12,
            }}
          >
            <Text style={{ fontWeight: 'bold' }}>
              {item.id}. {item.title}
            </Text>

            <Text>{item.body}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}