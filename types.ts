export type TriviaProfile = {
  coreValuesRanked: string[];  // e.g. ["Freedom", "Impact", "Fun"]
  caresAbout: string[];        // e.g. ["Health & fitness", "Career & ambition"]
  interests: string[];         // e.g. ["MMA", "coding", "EDM"]
  media: {
    favoriteShows: string[];
    creators: string[];
  };
  exercise: string[];          // e.g. ["BJJ", "lifting"]
  vibeSliders: {
    depth: "Deep talks" | "Light banter";
    energy: "Chill" | "Chaotic";
  };
  oneLinePurpose: string;      // short text
};

export type User = {
  id: string;
  name: string;
  campus: string;              // e.g. "UCLA"
  triviaUnlocked: boolean;
  triviaProfile?: TriviaProfile;
  useTriviaInWalks?: boolean;
};

export type WalkIntent = {
  id: string;
  userId: string;
  userName: string;
  fromArea: "The Hill" | "Westwood" | "On campus";
  toArea: "Gym" | "Library" | "Class" | "Dining";
  leaveInMinutes: number;
  major?: string;
  year?: string;
};

export type Friend = {
  id: string;
  name: string;
  lastWalkDestination: string;
  lastWalkDaysAgo: number;
};

export type TriviaQuestion = {
  id: string;
  question: string;
  favorited?: boolean;
};


