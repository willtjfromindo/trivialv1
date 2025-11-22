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

type FriendsStackParamList = {
  FriendsMain: undefined;
  FriendDetail: { friendId: string };
};

type FriendDetailScreenRouteProp = RouteProp<FriendsStackParamList, 'FriendDetail'>;
type FriendDetailScreenNavigationProp = NativeStackNavigationProp<FriendsStackParamList, 'FriendDetail'>;

export default function FriendDetailScreen() {
  const route = useRoute<FriendDetailScreenRouteProp>();
  const navigation = useNavigation<FriendDetailScreenNavigationProp>();
  const { friends } = useStore();
  const { friendId } = route.params;

  const friend = friends.find((f) => f.id === friendId);

  if (!friend) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Friend not found</Text>
      </SafeAreaView>
    );
  }

  const handleStartWalk = () => {
    // Navigate to StartWalk screen (in Home stack)
    // For simplicity, we'll just show an alert or navigate back
    // In a real app, you'd navigate to the Home tab's StartWalk screen
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{friend.name.charAt(0)}</Text>
        </View>
        <Text style={styles.name}>{friend.name}</Text>
        <Text style={styles.campus}>UCLA</Text>
        <Text style={styles.metInfo}>
          You met on a walk to {friend.lastWalkDestination}
        </Text>
        <TouchableOpacity style={styles.startWalkButton} onPress={handleStartWalk}>
          <Text style={styles.startWalkButtonText}>
            Start a walk with {friend.name}
          </Text>
        </TouchableOpacity>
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
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 8,
  },
  campus: {
    fontSize: 18,
    color: '#666',
    marginBottom: 24,
  },
  metInfo: {
    fontSize: 16,
    color: '#333',
    marginBottom: 32,
    textAlign: 'center',
  },
  startWalkButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  startWalkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});


