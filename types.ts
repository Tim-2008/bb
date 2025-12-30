
export enum Category {
  MECHANICS = '力学',
  ELECTRICITY = '电磁学',
  THERMODYNAMICS = '热学',
  OPTICS = '光学',
  ACOUSTICS = '声学'
}

export interface Formula {
  id: string;
  name: string;
  formula: string;
  category: Category;
  description: string;
  variables: { symbol: string; meaning: string; unit: string }[];
  important?: boolean;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
