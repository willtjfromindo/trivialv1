import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store';

type FriendsStackParamList = {
  FriendsMain: undefined;
  FriendDetail: { friendId: string };
};

type FriendsScreenNavigationProp = NativeStackNavigationProp<FriendsStackParamList, 'FriendsMain'>;

export default function FriendsScreen() {
  const navigation = useNavigation<FriendsScreenNavigationProp>();
  const { friends } = useStore();

  const handleFriendPress = (friendId: string) => {
    navigation.navigate('FriendDetail', { friendId });
  };

  const renderFriend = ({ item }: { item: typeof friends[0] }) => (
    <TouchableOpacity
      style={styles.friendRow}
      onPress={() => handleFriendPress(item.id)}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.friendInfo}>
        <Text style={styles.friendName}>{item.name}</Text>
        <Text style={styles.friendSubtitle}>
          Met on walk to {item.lastWalkDestination}
        </Text>
        <Text style={styles.friendMeta}>
          Last walked: {item.lastWalkDaysAgo} {item.lastWalkDaysAgo === 1 ? 'day' : 'days'} ago
        </Text>
      </View>
      <TouchableOpacity
        style={styles.walkAgainButton}
        onPress={() => handleFriendPress(item.id)}
      >
        <Text style={styles.walkAgainText}>Walk again</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search friends..."
          placeholderTextColor="#999"
        />
      </View>
      <FlatList
        data={friends}
        renderItem={renderFriend}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
  },
  listContent: {
    padding: 16,
  },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  friendSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  friendMeta: {
    fontSize: 12,
    color: '#999',
  },
  walkAgainButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  walkAgainText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});


