
export interface CareerNode {
  id: string;
  label: string;
  type: 'category' | 'branch' | 'leaf';
  description?: string;
  image?: string;
  details?: CareerDetails;
  children?: CareerNode[];
  position?: { x: number; y: number };
}

export interface CareerDetails {
  overview: string;
  skills: string[];
  roadmap: string[];
  exams: string[];
  resources: string[];
  salary: string;
  stability: string;
  satisfaction: string;
  growthPotential: string;
  aiImpact: string;
  remoteFriendly: boolean;
  validationType: 'art' | 'code' | 'logic' | 'voice' | 'speed';
}

export interface UserBlueprint {
  strengths: string[];
  intelligences: string[];
  learningStyle: string;
  bestFit: string[];
}
