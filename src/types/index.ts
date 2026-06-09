export type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
};

export type Routine = {
  id: string;
  user_id: string;
  title: string;
  division: string;   // "3분할" | "5분할" | "무분할" 등
  goal: string;       // "보디빌딩" | "파워리프팅" | "다이어트" 등
  exercises: Exercise[];
  total_volume: number;
  total_sets: number;
  duration_minutes: number;
  created_at: string;
};

export type FeedPost = {
  id: string;
  user_id: string;
  routine_id: string;
  image_url: string;
  caption: string | null;
  takers_count: number;
  created_at: string;
  routine: Routine;
  user: {
    id: string;
    display_name: string;
    avatar_url: string | null;
  };
};
