import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// Home Stack
import HomeScreen from '../screens/Home/HomeScreen';
import StartWalkScreen from '../screens/Home/StartWalkScreen';
import WalkDetailsScreen from '../screens/Home/WalkDetailsScreen';
import WalkChatScreen from '../screens/Home/WalkChatScreen';

// Friends Stack
import FriendsScreen from '../screens/Friends/FriendsScreen';
import FriendDetailScreen from '../screens/Friends/FriendDetailScreen';

// Trivia Stack
import TriviaScreen from '../screens/Trivia/TriviaScreen';
import TriviaQuestionnaireScreen from '../screens/Trivia/TriviaQuestionnaireScreen';
import TriviaUnlockedScreen from '../screens/Trivia/TriviaUnlockedScreen';

// Profile Stack
import ProfileScreen from '../screens/Profile/ProfileScreen';
import SettingsScreen from '../screens/Profile/SettingsScreen';
import SettingsDetailScreen from '../screens/Profile/SettingsDetailScreen';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const FriendsStack = createNativeStackNavigator();
const TriviaStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen 
        name="StartWalk" 
        component={StartWalkScreen}
        options={{ title: 'Start a walk' }}
      />
      <HomeStack.Screen 
        name="WalkDetails" 
        component={WalkDetailsScreen}
        options={{ title: 'Walk Details' }}
      />
      <HomeStack.Screen 
        name="WalkChat" 
        component={WalkChatScreen}
        options={{ title: 'Walk Chat' }}
      />
    </HomeStack.Navigator>
  );
}

function FriendsStackNavigator() {
  return (
    <FriendsStack.Navigator>
      <FriendsStack.Screen 
        name="FriendsMain" 
        component={FriendsScreen}
        options={{ title: 'Friends' }}
      />
      <FriendsStack.Screen 
        name="FriendDetail" 
        component={FriendDetailScreen}
        options={{ title: 'Friend Details' }}
      />
    </FriendsStack.Navigator>
  );
}

function TriviaStackNavigator() {
  return (
    <TriviaStack.Navigator>
      <TriviaStack.Screen 
        name="TriviaMain" 
        component={TriviaScreen}
        options={{ title: 'Trivia' }}
      />
      <TriviaStack.Screen 
        name="TriviaQuestionnaire" 
        component={TriviaQuestionnaireScreen}
        options={{ title: 'Build Your Profile' }}
      />
      <TriviaStack.Screen 
        name="TriviaUnlocked" 
        component={TriviaUnlockedScreen}
        options={{ title: 'Trivia Unlocked' }}
      />
    </TriviaStack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen 
        name="ProfileMain" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
      <ProfileStack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <ProfileStack.Screen 
        name="SettingsDetail" 
        component={SettingsDetailScreen}
        options={{ title: 'Settings Detail' }}
      />
    </ProfileStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Home') {
              iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Friends') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Trivia') {
              iconName = focused ? 'bulb' : 'bulb-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            } else {
              iconName = 'help-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeStackNavigator} />
        <Tab.Screen name="Friends" component={FriendsStackNavigator} />
        <Tab.Screen name="Trivia" component={TriviaStackNavigator} />
        <Tab.Screen name="Profile" component={ProfileStackNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}


