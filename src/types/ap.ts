export type CourseTrack = "CALC_BC" | "PRECALC_READINESS";

export type CompletionStatus = "not_started" | "in_progress" | "complete";

export type APUnit = {
  id: string;
  courseTrack: CourseTrack;
  unitNumber: number;
  title: string;
  examWeight?: string;
  estimatedClassPeriods?: string;
  assessedOnExam?: boolean;
  description?: string;
  topics: APTopic[];
};

export type APTopic = {
  id: string;
  unitNumber: number;
  title: string;
  bcOnly?: boolean;
  readinessOnly?: boolean;
  skillFocus?: string[];
  description?: string;
};

export type ResourceKind =
  | "youtube_playlist"
  | "youtube_channel"
  | "course_site"
  | "practice_site"
  | "official_frq"
  | "review_playlist"
  | "pdf_reference";

export type ResourceSeed = {
  id: string;
  title: string;
  provider: string;
  kind: ResourceKind;
  url: string;
  embedUrl?: string;
  courseTrack: CourseTrack;
  unitTags?: number[];
  topicTags?: string[];
  appUseCase: string;
  redditRecommended?: boolean;
  redditSourceNotes?: string;
  apAligned: boolean;
};

export type PracticeSource =
  | "PDF_SAMPLE"
  | "COLLEGE_BOARD_PAST_FRQ"
  | "FLIPPED_MATH"
  | "CALCPREP"
  | "MATH_MEDIC"
  | "TURKVIDS";

export type PracticeItem = {
  id: string;
  title: string;
  courseTrack: CourseTrack;
  type: "MCQ" | "FRQ" | "PRACTICE_SET" | "EXAM_REVIEW";
  source: PracticeSource;
  sourceUrl?: string;
  pdfPageStart?: number;
  pdfPageEnd?: number;
  unitTags: number[];
  topicTags?: string[];
  skillTags?: string[];
  calculatorRequired?: boolean;
  answerAvailable?: boolean;
  scoringGuidelinesAvailable?: boolean;
  notes?: string;
};

export type StudyTask = {
  id: string;
  title: string;
  courseTrack: CourseTrack;
  date: string;
  estimatedMinutes: number;
  taskType: "learn_topic" | "watch_resource" | "practice_mcq" | "practice_frq" | "review" | "buffer";
  unitTags: number[];
  topicId?: string;
  resourceId?: string;
  practiceItemId?: string;
  status: CompletionStatus;
};

export type StudyPlanInput = {
  startDate: string;
  examDate: string;
  studyDays: number[];
  hoursPerWeek: number;
  includeReadiness: boolean;
  readinessLevel: "weak" | "moderate" | "strong";
  targetScore: "3" | "4" | "5";
};
