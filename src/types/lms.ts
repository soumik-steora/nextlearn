export type XPTransaction = {
  id: string;
  amount: number; // positive for earned, negative for spent
  reason: string;
  date: Date;
  orderTotal?: number; // if spent on purchase
};

export type User = {
  id: string;
  email: string;
  name: string;
  class: string;
  enrolledCourses: string[];
  completedCourses: string[];
  certificates: Certificate[];
  badges: Badge[];
  license?: License;
  xpHistory?: XPTransaction[];
};

export type License = {
  type: 'individual' | 'school' | 'institution';
  status: 'active' | 'expired' | 'trial';
  expiresAt: string;
  features: string[];
  organization?: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  class: string;
  price: number;
  thumbnail: string;
  subjects: Subject[];
  instructor: string;
  duration: string;
  type?: 'standard' | 'teacher-training';
};

export type Subject = {
  id: string;
  title: string;
  description: string;
  chapters: Chapter[];
  finalTest?: Test;
};

export type Chapter = {
  id: string;
  title: string;
  contents: Content[];
  test?: Test;
};

export type Content = {
  id: string;
  title: string;
  type: 'video' | 'text' | 'image' | 'pdf' | 'latex';
  url?: string;
  text?: string;
  duration?: string;
  practiceExam?: PracticeExam;
};

export type PracticeExam = {
  id: string;
  questions: Question[];
  maxAttempts: number;
};

export type ExamAttempt = {
  examId: string;
  attempts: number;
  questionAttempts: QuestionAttempt[];
  completedAt: string;
};

export type QuestionAttempt = {
  questionId: string;
  timeSpent: number; // in seconds
  correct: boolean;
};

export type Question = {
  id: string;
  type: 'single' | 'multiple' | 'fill';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  difficulty: 'easy' | 'medium' | 'hard';
};

export type Test = {
  id: string;
  title: string;
  questions: Question[];
  timeLimit?: number;
  passingScore: number;
};

export type TestResult = {
  id: string;
  testId: string;
  userId: string;
  score: number;
  answers: Record<string, string | string[]>;
  completedAt: Date;
  passed: boolean;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  earnedAt: Date;
};

export type Certificate = {
  id: string;
  courseId: string;
  courseName: string;
  issuedAt: Date;
};

export type Attachment = {
  id: string;
  name: string;
  type: string;
  url: string;
  size: number;
};

export type DiscussionThread = {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  title: string;
  content: string;
  replies: DiscussionReply[];
  createdAt: Date;
  attachments?: Attachment[];
};

export type DiscussionReply = {
  id: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: Date;
  attachments?: Attachment[];
};

export type Payment = {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  type: 'onetime' | 'emi';
  emiMonths?: number;
  status: 'pending' | 'completed';
  createdAt: Date;
};

export type TeacherAssessment = {
  id: string;
  courseId: string;
  studentId: string;
  studentName: string;
  title: string;
  description: string;
  files: Attachment[];
  submittedAt: string;
  grade?: string;
  feedback?: string;
  evaluatedAt?: string;
};

export type Leaderboard = {
  courseId: string;
  courseName: string;
  students: LeaderboardEntry[];
};

export type LeaderboardEntry = {
  userId: string;
  name: string;
  totalScore: number;
  completedChapters: number;
  averageTime: number;
  rank: number;
};

export type PerformanceReport = {
  userId: string;
  courseId: string;
  subjectReports: SubjectReport[];
  overallProgress: number;
};

export type SubjectReport = {
  subjectId: string;
  subjectName: string;
  chapterReports: ChapterReport[];
  averageDifficulty: string;
  totalTimeSpent: number;
};

export type ChapterReport = {
  chapterId: string;
  chapterName: string;
  timeSpent: number;
  questionsAttempted: number;
  correctAnswers: number;
  difficultyBreakdown: {
    easy: { attempted: number; correct: number };
    medium: { attempted: number; correct: number };
    hard: { attempted: number; correct: number };
  };
};
