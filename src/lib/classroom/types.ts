// Future classroom feature — not yet implemented
// Requires a central database and authentication

export interface Classroom {
  id: string;
  name: string;
  instructorId: string;
  createdAt: string;
  simulationIds: string[];
}

export interface ClassroomMember {
  id: string;
  classroomId: string;
  userId: string;
  role: "instructor" | "student";
  joinedAt: string;
}

export interface Assignment {
  id: string;
  classroomId: string;
  simulationId: string;
  dueAt?: string;
  mode: "quick" | "practice";
}

export interface Attempt {
  id: string;
  assignmentId: string;
  userId: string;
  simulationId: string;
  score: number;
  outcome: string;
  decisionPersonality: string;
  completionTimeMs?: number;
  completedAt: string;
}

export interface CohortSummary {
  assignmentId: string;
  totalAttempts: number;
  averageScore: number;
  outcomeDistribution: Record<string, number>;
  personalityDistribution: Record<string, number>;
  averageTimeMs?: number;
}
