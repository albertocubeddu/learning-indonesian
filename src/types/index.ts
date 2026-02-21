export type CategoryType = 
  | 'greetings'
  | 'food'
  | 'shopping'
  | 'directions'
  | 'conversation'
  | 'numbers'
  | 'verbs'
  | 'adjectives'
  | 'colors'
  | 'family';

export type Category = {
  id: CategoryType;
  title: string;
  icon: string; // emoji
  colors: [string, string]; // linear gradient colors
};

export type FlashCard = {
  indonesian: string;
  english: string;
  category: CategoryType;
};

export type LanguageMode = 'indonesian-to-english' | 'english-to-indonesian';
