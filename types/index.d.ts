import type { QuizEngineManager } from "../../sentia-electron-backend/src/util/quizEngine.ts";
// import { QuizEngineManager } from "sentia-electron-backend/quiz-engine";
export type TTaskStatus =
  | "queued"
  | "running"
  | "paused"
  | "completed"
  | "failed"
  | "canceled";

export interface ITaskAction {
  type: "pause" | "resume" | "cancel" | "retry";
  taskId: string;
}

export interface IGeneratorsOutput {
  progress: number;
  message: string;
  error?: Error;
  data?: any;
}

export type TTaskPriority = "urgent" | "normal" | "late";

export type TTaskIntensity = "low" | "medium" | "high";

export type TTaskFeedbackScope =
  | "global"
  | `route:${string}`
  | `component:${string}`;

export interface ITaskInstance {
  id: string;
  name: string;
  feedbackScope: TTaskFeedbackScope;
  status: TTaskStatus;
  createdAt: Date;
  priority: TTaskPriority;
  intensity: TTaskIntensity;
  progress: number;
  retries: number;
  maxRetries: number;
  message: string;
  error: string | null;
  data: any | null;
  taskArgs?: any;
  taskModule: string;
  event: EventEmitter;
  taskFunction?: (
    taskArgs: any,
  ) => AsyncGenerator<IGeneratorsOutput, void, unknown>;
  businessFunction: (taskArgs: any) => Promise<void>;
  getData: () => Promise<any>;
}

export type TQuizQuestions = {
  id: string;
  v: number;
}[];

export type TQuizConfig = {
  name: string;

  allowed_sessionTime: boolean;
  sessionTimeValue: number;
  allowed_questionTime: boolean;
  questionTimeValue: number;

  allowed_reAttempt: boolean;
  allowed_earlyQuit: boolean;
  allowed_modifyQuestion: boolean;
  allowed_FlagQuestion: boolean;
  allowed_SuspendQuestion: boolean;
  allowed_pauseAndResume: boolean;
  allowed_questionExplanation: boolean;
  allowed_userNotes: boolean;
  allowed_realTimePerformance: boolean;

  allowed_previousNavigation: boolean;
  allowed_nextNavigation: boolean;
  allowed_jumpNavigation: boolean;
  allowed_autoAdvanceOnAttempt: boolean;
  allowed_blockNavigationUntilAnswered: boolean;
  allowed_randomizeQuestionOrder: boolean;
  allowed_randomizeOptionOrder: boolean;
  allowed_attemptAfterModification: boolean;

  allowed_recordingTimeMetric: boolean;
  allowed_scoringEvaluation: boolean;
  evaluationMarkValue: number;
  allowed_modifiedQuestionEvaluation: boolean;
  allowed_negativeMarking: boolean;
  negativeMarkValue: number;
  markPerQuestion: number;

  allowed_tagBasedDistribution: boolean;
  allowed_routeBasedDistribution: boolean;

  allowed_keyboardShortcuts: boolean;

  allowed_hapticsFeedback: boolean;
};

export const sessionStatus = [
  "initialized",
  "running",
  "paused",
  "completed",
] as const;

type FetchParams = {
  search: string;
  pageNumber: number;
  itemsPerPage: number;
  filter: "all" | "active" | "archived";
};

export type TQuizEngineManager = QuizEngineManager;
