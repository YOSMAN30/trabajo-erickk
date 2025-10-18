import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() { 
  return ( 
    <ParallaxScrollView 
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }} 
      headerImage={ 
        <Image 
          source={{ uri: 'assets/images/mifoto.jpg' }} 
          style={styles.profileImage}
        />
      }> 
      <ThemedView style={styles.titleContainer}> 
        <ThemedText type="title">Yosman Fernando Espinosa Ruiz</ThemedText>
        <ThemedText type="subtitle">Tecnólogo en Análisis y Desarrollo de Software</ThemedText>
        <ThemedText type="defaultSemiBold">Email: yosmansena31@gmail.com</ThemedText>
        <ThemedText type="defaultSemiBold">Teléfono: +57 3208659803</ThemedText>
        <ThemedText type="defaultSemiBold">Ubicación: Calle de Prueba</ThemedText>
      </ThemedView>

      <ThemedView style={styles.descriptionContainer}>
        <ThemedText type="subtitle">Sobre mí:</ThemedText>
        <ThemedText>
          Soy un tecnólogo apasionado por la programación, me considero una persona social, amable y respetuosa. 
          Me encanta jugar al fútbol y, además, disfruto aprender cada día más cosas en el mundo de la tecnología.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText>
        <ThemedText type="defaultSemiBold">
          </ThemedText>{' '}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle"></ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{''}
          <ThemedText type="defaultSemiBold"></ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  descriptionContainer: {
    marginVertical: 16,
    gap: 8,
  },
  profileImage: {
    height: 150,
    width: 150,
    borderRadius: 75,
    marginBottom: 16,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
});
