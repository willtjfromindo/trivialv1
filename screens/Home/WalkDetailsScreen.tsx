import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useStore } from '../../store';

type HomeStackParamList = {
  HomeMain: undefined;
  StartWalk: undefined;
  WalkDetails: { walkIntentId: string };
  WalkChat: { walkIntentId: string; userName: string; destination: string };
};

type WalkDetailsScreenRouteProp = RouteProp<HomeStackParamList, 'WalkDetails'>;
type WalkDetailsScreenNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'WalkDetails'>;

export default function WalkDetailsScreen() {
  const route = useRoute<WalkDetailsScreenRouteProp>();
  const navigation = useNavigation<WalkDetailsScreenNavigationProp>();
  const { walkIntents } = useStore();
  const { walkIntentId } = route.params;

  const walkIntent = walkIntents.find((w) => w.id === walkIntentId);

  if (!walkIntent) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Walk not found</Text>
      </SafeAreaView>
    );
  }

  const handleWalkTogether = () => {
    navigation.navigate('WalkChat', {
      walkIntentId: walkIntent.id,
      userName: walkIntent.userName,
      destination: walkIntent.toArea,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{walkIntent.userName.charAt(0)}</Text>
          </View>
          <Text style={styles.name}>{walkIntent.userName}</Text>
          {walkIntent.major && walkIntent.year && (
            <Text style={styles.details}>
              {walkIntent.major} · {walkIntent.year}
            </Text>
          )}
          <Text style={styles.walkInfo}>
            Leaving in {walkIntent.leaveInMinutes} minutes from {walkIntent.fromArea}
          </Text>
          <TouchableOpacity style={styles.walkButton} onPress={handleWalkTogether}>
            <Text style={styles.walkButtonText}>Walk together</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  details: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  walkInfo: {
    fontSize: 16,
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  walkButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  walkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});


