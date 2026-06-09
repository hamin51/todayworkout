export type MockPost = {
  id: string;
  user: string;
  userIdx: number;
  handle: string;
  ago: string;
  tone: string;
  division: string;
  goal: string;
  routineTitle: string;
  routineId: string;
  volume: number;
  takers: number;
  date: string;
  exercises: { name: string; detail: string; sets: number }[];
  minutes: number;
  totalSets: number;
};

export const MOCK_FEED: MockPost[] = [
  {
    id: "1",
    user: "운동하는세진",
    userIdx: 0,
    handle: "@sejin_lift",
    ago: "12분 전",
    tone: "a",
    division: "3분할",
    goal: "보디빌딩",
    routineTitle: "가슴 + 삼두 Day 1",
    routineId: "a3f9",
    volume: 8420,
    takers: 234,
    date: "2025.06.02",
    exercises: [
      { name: "벤치프레스", detail: "80kg × 5 × 5", sets: 5 },
      { name: "인클라인 덤벨프레스", detail: "22kg × 10 × 4", sets: 4 },
      { name: "케이블 플라이", detail: "15kg × 15 × 4", sets: 4 },
      { name: "딥스", detail: "자중 × 12 × 4", sets: 4 },
      { name: "트라이셉스 푸시다운", detail: "25kg × 12 × 4", sets: 4 },
    ],
    minutes: 62,
    totalSets: 21,
  },
  {
    id: "2",
    user: "3대500가보자",
    userIdx: 1,
    handle: "@deadlift500",
    ago: "38분 전",
    tone: "f",
    division: "5분할",
    goal: "파워리프팅",
    routineTitle: "데드리프트 + 등 Day 3",
    routineId: "b7d2",
    volume: 11250,
    takers: 512,
    date: "2025.06.02",
    exercises: [
      { name: "데드리프트", detail: "140kg × 5 × 3", sets: 3 },
      { name: "바벨 로우", detail: "80kg × 8 × 4", sets: 4 },
      { name: "랫풀다운", detail: "60kg × 12 × 4", sets: 4 },
      { name: "시티드 케이블 로우", detail: "55kg × 12 × 4", sets: 4 },
      { name: "페이스풀", detail: "20kg × 15 × 4", sets: 4 },
    ],
    minutes: 70,
    totalSets: 19,
  },
  {
    id: "3",
    user: "미라클모닝벤치",
    userIdx: 2,
    handle: "@miracle_bench",
    ago: "1시간 전",
    tone: "c",
    division: "무분할",
    goal: "다이어트",
    routineTitle: "전신 서킷 + 유산소",
    routineId: "c2e1",
    volume: 5180,
    takers: 88,
    date: "2025.06.02",
    exercises: [
      { name: "스쿼트", detail: "60kg × 15 × 3", sets: 3 },
      { name: "푸쉬업", detail: "자중 × 20 × 3", sets: 3 },
      { name: "런지", detail: "자중 × 20 × 3", sets: 3 },
      { name: "케틀벨 스윙", detail: "16kg × 20 × 3", sets: 3 },
    ],
    minutes: 45,
    totalSets: 12,
  },
  {
    id: "4",
    user: "헬스왕김철수",
    userIdx: 3,
    handle: "@king_gym",
    ago: "2시간 전",
    tone: "d",
    division: "3분할",
    goal: "보디빌딩",
    routineTitle: "등 + 이두 Day 2",
    routineId: "d4c3",
    volume: 9870,
    takers: 178,
    date: "2025.06.02",
    exercises: [
      { name: "풀업", detail: "자중 × 10 × 5", sets: 5 },
      { name: "바벨 로우", detail: "70kg × 10 × 4", sets: 4 },
      { name: "원암 덤벨 로우", detail: "30kg × 12 × 3", sets: 3 },
      { name: "바벨 컬", detail: "35kg × 12 × 4", sets: 4 },
    ],
    minutes: 55,
    totalSets: 16,
  },
  {
    id: "5",
    user: "스쿼트여왕",
    userIdx: 4,
    handle: "@squat_queen",
    ago: "3시간 전",
    tone: "b",
    division: "5분할",
    goal: "보디빌딩",
    routineTitle: "하체 Day 4",
    routineId: "e5f6",
    volume: 14200,
    takers: 341,
    date: "2025.06.02",
    exercises: [
      { name: "스쿼트", detail: "100kg × 5 × 5", sets: 5 },
      { name: "레그프레스", detail: "160kg × 12 × 4", sets: 4 },
      { name: "루마니안 데드", detail: "80kg × 10 × 4", sets: 4 },
      { name: "레그 컬", detail: "50kg × 15 × 3", sets: 3 },
    ],
    minutes: 65,
    totalSets: 16,
  },
];
