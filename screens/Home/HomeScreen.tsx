import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store';
import MapView, { Marker } from 'react-native-maps';

type HomeStackParamList = {
  HomeMain: undefined;
  StartWalk: undefined;
  WalkDetails: { walkIntentId: string };
  WalkChat: { walkIntentId: string; userName: string; destination: string };
};

type HomeScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { walkIntents, user } = useStore();

  const handleMarkerPress = (walkIntentId: string) => {
    navigation.navigate('WalkDetails', { walkIntentId });
  };

  const handleStartWalk = () => {
    navigation.navigate('StartWalk');
  };

  // Mock UCLA campus coordinates
  const uclaRegion = {
    latitude: 34.0689,
    longitude: -118.4452,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.logo}>Trivial</Text>
        <View style={styles.topBarRight}>
          <Ionicons name="notifications-outline" size={24} color="#000" style={styles.icon} />
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
        </View>
      </View>

      {/* Map Area */}
      <View style={styles.mapContainer}>
        <MapView
          style={styles.map}
          initialRegion={uclaRegion}
          showsUserLocation={true}
        >
          {walkIntents.map((intent) => (
            <Marker
              key={intent.id}
              coordinate={{
                latitude: uclaRegion.latitude + (Math.random() - 0.5) * 0.005,
                longitude: uclaRegion.longitude + (Math.random() - 0.5) * 0.005,
              }}
              onPress={() => handleMarkerPress(intent.id)}
            />
          ))}
        </MapView>
      </View>

      {/* Bottom Action Panel */}
      <View style={styles.bottomPanel}>
        <View style={styles.panelContent}>
          <Text style={styles.panelTitle}>Walk with someone</Text>
          <Text style={styles.panelSubtitle}>Heading out in the next 15 minutes?</Text>
          <TouchableOpacity style={styles.startButton} onPress={handleStartWalk}>
            <Text style={styles.startButtonText}>Start a walk</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    marginRight: 4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  bottomPanel: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingBottom: 8,
  },
  panelContent: {
    padding: 16,
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  panelSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  startButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});


