import { apCalculusBCPractice } from "@/data/apCalculusBCPractice";
import { apCalculusBCResources } from "@/data/apCalculusBCResources";
import { apCalculusBCUnits } from "@/data/apCalculusBCCurriculum";
import { apPrecalculusReadinessUnits } from "@/data/apPrecalculusReadiness";
import type { APTopic, APUnit, CourseTrack, StudyPlanInput, StudyTask } from "@/types/ap";

type TaskDraft = Omit<StudyTask, "id" | "date" | "status"> & { priority?: "normal" | "heavy" };

export function defaultPlanInput(): StudyPlanInput {
  const now = new Date();
  const examYear = now.getMonth() >= 4 ? now.getFullYear() + 1 : now.getFullYear();
  return {
    startDate: toIsoDate(now),
    examDate: `${examYear}-05-01`,
    studyDays: [1, 3, 5],
    hoursPerWeek: 7,
    includeReadiness: true,
    readinessLevel: "moderate",
    targetScore: "5",
  };
}

export function generateStudyPlan(input: StudyPlanInput): StudyTask[] {
  const studyDates = getStudyDates(input.startDate, input.examDate, input.studyDays);
  if (studyDates.length === 0) return [];

  const minutesPerSession = Math.max(45, Math.round((input.hoursPerWeek * 60) / Math.max(input.studyDays.length, 1)));
  const drafts = buildDrafts(input);
  const finalReviewStart = addDays(parseIsoDate(input.examDate), -14);
  const scheduled: StudyTask[] = [];
  let dateIndex = 0;
  let minutesUsed = 0;
  let weekIndex = -1;
  let unit4Started = false;
  let unit8Complete = false;

  function addDraft(draft: TaskDraft) {
    const date = studyDates[Math.min(dateIndex, studyDates.length - 1)];
    const currentWeek = weekNumber(parseIsoDate(date));
    if (currentWeek !== weekIndex) {
      weekIndex = currentWeek;
      if (scheduled.length > 0 && scheduled.length % 8 === 0) {
        pushTask(bufferDraft("Two-week buffer and catch-up block"), date);
      }
    }

    if (minutesUsed + draft.estimatedMinutes > minutesPerSession && minutesUsed > 0) {
      dateIndex += 1;
      minutesUsed = 0;
    }

    const scheduledDate = studyDates[Math.min(dateIndex, studyDates.length - 1)];
    pushTask(draft, scheduledDate);
    minutesUsed += draft.estimatedMinutes;

    if (draft.unitTags.includes(4)) unit4Started = true;
    if (draft.unitTags.includes(8) && draft.taskType === "practice_frq") unit8Complete = true;
    if (unit4Started && draft.taskType === "practice_mcq") {
      addWeeklyFrqIfNeeded(scheduled, scheduledDate, input.targetScore);
    }
    if (unit8Complete && draft.taskType === "review") {
      addMixedReviewIfNeeded(scheduled, scheduledDate);
    }
    if (minutesUsed >= minutesPerSession) {
      dateIndex += 1;
      minutesUsed = 0;
    }
  }

  drafts.forEach(addDraft);

  const finalDates = studyDates.filter((date) => parseIsoDate(date) >= finalReviewStart);
  const reviewDates = finalDates.length > 0 ? finalDates : studyDates.slice(-Math.min(6, studyDates.length));
  addFinalReviewTasks(reviewDates);
  if (!scheduled.some((task) => task.title.startsWith("Final review"))) {
    addFinalReviewTasks(studyDates.slice(-Math.min(6, studyDates.length)));
  }

  return scheduled.sort((a, b) => a.date.localeCompare(b.date));

  function pushTask(draft: TaskDraft, date: string) {
    scheduled.push({
      id: `${draft.taskType}-${scheduled.length + 1}-${date}`,
      date,
      status: "not_started",
      ...draft,
    });
  }

  function addFinalReviewTasks(dates: string[]) {
    dates.forEach((date, index) => {
      const taskType = index % 3 === 0 ? "practice_frq" : index % 3 === 1 ? "practice_mcq" : "review";
      pushTask(
        {
          title:
            taskType === "practice_frq"
              ? "Final review: timed mixed FRQ set"
              : taskType === "practice_mcq"
                ? "Final review: mixed MCQ timing block"
                : "Final review: Unit 9 and Unit 10 error log",
          courseTrack: "CALC_BC",
          estimatedMinutes: taskType === "review" ? 75 : 90,
          taskType,
          unitTags: taskType === "review" ? [9, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
          practiceItemId: taskType === "practice_frq" ? "calc-bc-mixed-final-frq" : taskType === "practice_mcq" ? "calc-bc-mixed-final-mcq" : undefined,
        },
        date,
      );
    });
  }
}

function buildDrafts(input: StudyPlanInput): TaskDraft[] {
  const drafts: TaskDraft[] = [];
  if (input.includeReadiness) {
    drafts.push(...buildReadinessDrafts(input.readinessLevel));
  }

  apCalculusBCUnits.forEach((unit) => {
    const heavy = [6, 9, 10].includes(unit.unitNumber);
    const unitResource = pickResourceForUnit("CALC_BC", unit.unitNumber);
    unit.topics.forEach((topic) => {
      drafts.push(learnTopicDraft(topic, "CALC_BC", heavy));
      if (unitResource) drafts.push(watchResourceDraft(unitResource.id, unit.unitNumber, topic.title, heavy));
    });
    drafts.push(practiceDraft(unit, "practice_mcq", heavy));
    if (unit.unitNumber >= 4) drafts.push(practiceDraft(unit, "practice_frq", heavy));
    drafts.push(reviewDraft(unit, heavy));
    if (unit.unitNumber === 9 || unit.unitNumber === 10) {
      drafts.push(reviewDraft(unit, true, `Deep review: ${unit.title}`));
    }
  });

  return drafts;
}

function buildReadinessDrafts(readinessLevel: StudyPlanInput["readinessLevel"]): TaskDraft[] {
  if (readinessLevel === "strong") {
    return [
      {
        title: "AP Precalculus readiness diagnostic and skip list",
        courseTrack: "PRECALC_READINESS",
        estimatedMinutes: 60,
        taskType: "review",
        unitTags: [1, 2, 3, 4],
      },
    ];
  }

  const units = readinessLevel === "weak" ? apPrecalculusReadinessUnits : apPrecalculusReadinessUnits.slice(0, 3);
  return units.flatMap((unit) => {
    const unitResource = pickResourceForUnit("PRECALC_READINESS", unit.unitNumber);
    const topicDrafts = unit.topics.flatMap((topic) => [
      learnTopicDraft(topic, "PRECALC_READINESS", readinessLevel === "weak"),
      ...(unitResource ? [watchResourceDraft(unitResource.id, unit.unitNumber, topic.title, false, "PRECALC_READINESS")] : []),
    ]);
    return [
      ...topicDrafts,
      {
        title: `Readiness practice: Unit ${unit.unitNumber} ${unit.title}`,
        courseTrack: "PRECALC_READINESS",
        estimatedMinutes: readinessLevel === "weak" ? 75 : 45,
        taskType: "practice_mcq",
        unitTags: [unit.unitNumber],
      },
    ];
  });
}

function learnTopicDraft(topic: APTopic, courseTrack: CourseTrack, heavy: boolean): TaskDraft {
  return {
    title: `Learn: ${topic.title}`,
    courseTrack,
    estimatedMinutes: topic.bcOnly || heavy ? 60 : 45,
    taskType: "learn_topic",
    unitTags: [topic.unitNumber],
    topicId: topic.id,
    priority: heavy ? "heavy" : "normal",
  };
}

function watchResourceDraft(
  resourceId: string,
  unitNumber: number,
  topicTitle: string,
  heavy = false,
  courseTrack: CourseTrack = "CALC_BC",
): TaskDraft {
  return {
    title: `Watch matched playlist segment: ${topicTitle}`,
    courseTrack,
    estimatedMinutes: heavy ? 40 : 30,
    taskType: "watch_resource",
    unitTags: [unitNumber],
    resourceId,
    priority: heavy ? "heavy" : "normal",
  };
}

function practiceDraft(unit: APUnit, taskType: "practice_mcq" | "practice_frq", heavy: boolean): TaskDraft {
  const practice = apCalculusBCPractice.find(
    (item) =>
      item.courseTrack === unit.courseTrack &&
      item.unitTags.includes(unit.unitNumber) &&
      (taskType === "practice_frq" ? item.type === "FRQ" : item.type === "MCQ"),
  );
  return {
    title: `${taskType === "practice_frq" ? "FRQ" : "MCQ"} practice: Unit ${unit.unitNumber} ${unit.title}`,
    courseTrack: unit.courseTrack,
    estimatedMinutes: heavy ? 90 : 60,
    taskType,
    unitTags: [unit.unitNumber],
    practiceItemId: practice?.id,
    priority: heavy ? "heavy" : "normal",
  };
}

function reviewDraft(unit: APUnit, heavy: boolean, title?: string): TaskDraft {
  return {
    title: title ?? `Review and error log: Unit ${unit.unitNumber} ${unit.title}`,
    courseTrack: unit.courseTrack,
    estimatedMinutes: heavy ? 90 : 45,
    taskType: "review",
    unitTags: [unit.unitNumber],
    priority: heavy ? "heavy" : "normal",
  };
}

function bufferDraft(title: string): TaskDraft {
  return {
    title,
    courseTrack: "CALC_BC",
    estimatedMinutes: 45,
    taskType: "buffer",
    unitTags: [],
  };
}

function pickResourceForUnit(courseTrack: CourseTrack, unitNumber: number) {
  const resources = apCalculusBCResources.filter(
    (resource) => resource.courseTrack === courseTrack && resource.embedUrl && resource.unitTags?.includes(unitNumber),
  );
  return resources[0];
}

function addWeeklyFrqIfNeeded(tasks: StudyTask[], date: string, targetScore: StudyPlanInput["targetScore"]) {
  const sameWeekFrq = tasks.some((task) => task.taskType === "practice_frq" && sameWeek(task.date, date));
  if (sameWeekFrq) return;
  tasks.push({
    id: `weekly-frq-${tasks.length + 1}-${date}`,
    title: `Weekly FRQ practice for target score ${targetScore}`,
    courseTrack: "CALC_BC",
    date,
    estimatedMinutes: targetScore === "5" ? 75 : 55,
    taskType: "practice_frq",
    unitTags: [1, 2, 3, 4],
    practiceItemId: "calc-bc-mixed-final-frq",
    status: "not_started",
  });
}

function addMixedReviewIfNeeded(tasks: StudyTask[], date: string) {
  const alreadyAdded = tasks.some((task) => task.title.includes("Mixed review after Unit 8"));
  if (alreadyAdded) return;
  tasks.push({
    id: `mixed-after-u8-${tasks.length + 1}-${date}`,
    title: "Mixed review after Unit 8: derivatives, integrals, and applications",
    courseTrack: "CALC_BC",
    date,
    estimatedMinutes: 90,
    taskType: "review",
    unitTags: [1, 2, 3, 4, 5, 6, 7, 8],
    status: "not_started",
  });
}

function getStudyDates(startIso: string, endIso: string, studyDays: number[]): string[] {
  const dates: string[] = [];
  const cursor = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  while (cursor <= end) {
    if (studyDays.includes(cursor.getDay())) dates.push(toIsoDate(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function sameWeek(a: string, b: string): boolean {
  return weekNumber(parseIsoDate(a)) === weekNumber(parseIsoDate(b));
}

function weekNumber(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1);
  const diff = Number(date) - Number(start);
  return Math.floor(diff / (7 * 24 * 60 * 60 * 1000));
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function parseIsoDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
