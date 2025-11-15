import { Image, ImageStyle, SafeAreaView, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';


const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Image
          style={styles.avatar}
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          accessible
          accessibilityLabel="Аватар Анны Ивановой"
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>Анна Иванова</Text>
          <Text style={styles.title}>Senior Frontend Developer</Text>
          <Text style={styles.bio}>
            Люблю React Native, путешествия и кофе. Разрабатываю мобильные приложения уже 5 лет.
          </Text>
        </View>
        <View style={styles.skillsContainer}>
          {[
            'React Native',
            'TypeScript',
            'JavaScript',
            'UI/UX Design',
            'Mobile Development'
          ].map((skill, index) => (
            <View key={index} style={styles.skillItem}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Подписаться</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create<{
  container: ViewStyle;
  card: ViewStyle;
  avatar: ImageStyle;
  textContainer: ViewStyle;
  name: TextStyle;
  title: TextStyle;
  bio: TextStyle;
  skillsContainer: ViewStyle;
  skillItem: ViewStyle;
  skillText: TextStyle;
  button: ViewStyle;
  buttonText: TextStyle;
}>({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  textContainer: {
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  skillsContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center',
  marginTop: 16,
  },
  skillItem: {
    backgroundColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
  },
  skillText: {
    fontSize: 12,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF', // Классический синий iOS
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600', // Полужирный
    fontSize: 16,
  }
});

export default App;