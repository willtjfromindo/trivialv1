import { create } from 'zustand';
import { User, Friend, WalkIntent, TriviaProfile, TriviaQuestion } from './types';

interface AppState {
  user: User;
  friends: Friend[];
  walkIntents: WalkIntent[];
  favoriteQuestions: TriviaQuestion[];
  
  // Actions
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  setTriviaProfile: (profile: TriviaProfile) => void;
  unlockTrivia: () => void;
  addFriend: (friend: Friend) => void;
  addWalkIntent: (intent: WalkIntent) => void;
  removeWalkIntent: (id: string) => void;
  addFavoriteQuestion: (question: TriviaQuestion) => void;
  removeFavoriteQuestion: (id: string) => void;
}

const initialUser: User = {
  id: '1',
  name: 'Alex Chen',
  campus: 'UCLA',
  triviaUnlocked: false,
  useTriviaInWalks: true,
};

const initialFriends: Friend[] = [
  {
    id: 'f1',
    name: 'Jordan Martinez',
    lastWalkDestination: 'Gym',
    lastWalkDaysAgo: 2,
  },
  {
    id: 'f2',
    name: 'Sam Kim',
    lastWalkDestination: 'Library',
    lastWalkDaysAgo: 5,
  },
  {
    id: 'f3',
    name: 'Taylor Johnson',
    lastWalkDestination: 'Class',
    lastWalkDaysAgo: 7,
  },
];

const initialWalkIntents: WalkIntent[] = [
  {
    id: 'w1',
    userId: 'u2',
    userName: 'Morgan Lee',
    fromArea: 'The Hill',
    toArea: 'Gym',
    leaveInMinutes: 5,
    major: 'Computer Science',
    year: 'Sophomore',
  },
  {
    id: 'w2',
    userId: 'u3',
    userName: 'Casey Brown',
    fromArea: 'Westwood',
    toArea: 'Library',
    leaveInMinutes: 10,
    major: 'Psychology',
    year: 'Junior',
  },
  {
    id: 'w3',
    userId: 'u4',
    userName: 'Riley Davis',
    fromArea: 'On campus',
    toArea: 'Class',
    leaveInMinutes: 15,
    major: 'Business',
    year: 'Senior',
  },
];

export const useStore = create<AppState>((set) => ({
  user: initialUser,
  friends: initialFriends,
  walkIntents: initialWalkIntents,
  favoriteQuestions: [],

  setUser: (user) => set({ user }),
  updateUser: (updates) => set((state) => ({ user: { ...state.user, ...updates } })),
  setTriviaProfile: (profile) => set((state) => ({
    user: { ...state.user, triviaProfile: profile, triviaUnlocked: true }
  })),
  unlockTrivia: () => set((state) => ({
    user: { ...state.user, triviaUnlocked: true }
  })),
  addFriend: (friend) => set((state) => ({
    friends: [...state.friends, friend]
  })),
  addWalkIntent: (intent) => set((state) => ({
    walkIntents: [...state.walkIntents, intent]
  })),
  removeWalkIntent: (id) => set((state) => ({
    walkIntents: state.walkIntents.filter((w) => w.id !== id)
  })),
  addFavoriteQuestion: (question) => set((state) => ({
    favoriteQuestions: [...state.favoriteQuestions, question]
  })),
  removeFavoriteQuestion: (id) => set((state) => ({
    favoriteQuestions: state.favoriteQuestions.filter((q) => q.id !== id)
  })),
}));


