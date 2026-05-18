"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { APUnit, CompletionStatus, PracticeItem, ResourceSeed, StudyTask } from "@/types/ap";

export const TOPIC_PROGRESS_KEY = "ap-calc-bc-topic-progress";
export const RESOURCE_PROGRESS_KEY = "ap-calc-bc-resource-progress";
export const PRACTICE_PROGRESS_KEY = "ap-calc-bc-practice-progress";
export const STUDY_TASKS_KEY = "ap-calc-bc-study-tasks";
const STORAGE_CHANGE_EVENT = "ap-calc-bc-progress-storage-change";

export type TopicProgress = Record<string, CompletionStatus>;
export type ResourceProgress = Record<string, boolean>;
export type PracticeProgress = Record<string, CompletionStatus>;

export type ProgressSnapshot = {
  topicProgress: TopicProgress;
  resourceProgress: ResourceProgress;
  practiceProgress: PracticeProgress;
  studyTasks: StudyTask[];
};

const emptySnapshot: ProgressSnapshot = {
  topicProgress: {},
  resourceProgress: {},
  practiceProgress: {},
  studyTasks: [],
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Invalid localStorage payload for ${key}`, error);
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
}

export function getTopicProgress(): TopicProgress {
  return readJson<TopicProgress>(TOPIC_PROGRESS_KEY, {});
}

export function getResourceProgress(): ResourceProgress {
  return readJson<ResourceProgress>(RESOURCE_PROGRESS_KEY, {});
}

export function getPracticeProgress(): PracticeProgress {
  return readJson<PracticeProgress>(PRACTICE_PROGRESS_KEY, {});
}

export function getStudyTasks(): StudyTask[] {
  return readJson<StudyTask[]>(STUDY_TASKS_KEY, []);
}

export function getProgressSnapshot(): ProgressSnapshot {
  return {
    topicProgress: getTopicProgress(),
    resourceProgress: getResourceProgress(),
    practiceProgress: getPracticeProgress(),
    studyTasks: getStudyTasks(),
  };
}

export function markTopicComplete(topicId: string, complete = true): TopicProgress {
  const next: TopicProgress = { ...getTopicProgress(), [topicId]: complete ? "complete" : "not_started" };
  writeJson(TOPIC_PROGRESS_KEY, next);
  return next;
}

export function markResourceWatched(resourceId: string, watched = true): ResourceProgress {
  const next = { ...getResourceProgress(), [resourceId]: watched };
  writeJson(RESOURCE_PROGRESS_KEY, next);
  return next;
}

export function markPracticeAttempted(practiceItemId: string): PracticeProgress {
  const next: PracticeProgress = { ...getPracticeProgress(), [practiceItemId]: "in_progress" };
  writeJson(PRACTICE_PROGRESS_KEY, next);
  return next;
}

export function markPracticeComplete(practiceItemId: string, complete = true): PracticeProgress {
  const next: PracticeProgress = { ...getPracticeProgress(), [practiceItemId]: complete ? "complete" : "in_progress" };
  writeJson(PRACTICE_PROGRESS_KEY, next);
  return next;
}

export function saveStudyTasks(tasks: StudyTask[]): StudyTask[] {
  writeJson(STUDY_TASKS_KEY, tasks);
  return tasks;
}

export function updateTaskStatus(taskId: string, status: CompletionStatus): StudyTask[] {
  const next = getStudyTasks().map((task) => (task.id === taskId ? { ...task, status } : task));
  writeJson(STUDY_TASKS_KEY, next);
  return next;
}

export function updateTask(taskId: string, patch: Partial<StudyTask>): StudyTask[] {
  const next = getStudyTasks().map((task) => (task.id === taskId ? { ...task, ...patch } : task));
  writeJson(STUDY_TASKS_KEY, next);
  return next;
}

export function addStudyTask(task: StudyTask): StudyTask[] {
  const next = [...getStudyTasks(), task];
  writeJson(STUDY_TASKS_KEY, next);
  return next;
}

export function deleteStudyTask(taskId: string): StudyTask[] {
  const next = getStudyTasks().filter((task) => task.id !== taskId);
  writeJson(STUDY_TASKS_KEY, next);
  return next;
}

export function calculateUnitProgress(unit: APUnit, topicProgress: TopicProgress): number {
  if (unit.topics.length === 0) return 0;
  const complete = unit.topics.filter((topic) => topicProgress[topic.id] === "complete").length;
  return Math.round((complete / unit.topics.length) * 100);
}

export function calculateTotalProgress(units: APUnit[], topicProgress: TopicProgress): number {
  const topics = units.flatMap((unit) => unit.topics);
  if (topics.length === 0) return 0;
  const complete = topics.filter((topic) => topicProgress[topic.id] === "complete").length;
  return Math.round((complete / topics.length) * 100);
}

export function calculateResourceProgress(resources: ResourceSeed[], resourceProgress: ResourceProgress): number {
  if (resources.length === 0) return 0;
  const complete = resources.filter((resource) => resourceProgress[resource.id]).length;
  return Math.round((complete / resources.length) * 100);
}

export function calculatePracticeProgress(practiceItems: PracticeItem[], practiceProgress: PracticeProgress): number {
  if (practiceItems.length === 0) return 0;
  const complete = practiceItems.filter((item) => practiceProgress[item.id] === "complete").length;
  return Math.round((complete / practiceItems.length) * 100);
}

export function useProgressStorage() {
  const snapshotRaw = useSyncExternalStore(subscribeToStorage, getSnapshotString, getServerSnapshotString);
  const snapshot = useMemo(() => JSON.parse(snapshotRaw) as ProgressSnapshot, [snapshotRaw]);

  const actions = useMemo(
    () => ({
      setTopicComplete(topicId: string, complete: boolean) {
        markTopicComplete(topicId, complete);
      },
      setResourceWatched(resourceId: string, watched: boolean) {
        markResourceWatched(resourceId, watched);
      },
      setPracticeAttempted(practiceItemId: string) {
        markPracticeAttempted(practiceItemId);
      },
      setPracticeComplete(practiceItemId: string, complete: boolean) {
        markPracticeComplete(practiceItemId, complete);
      },
      setStudyTasks(tasks: StudyTask[]) {
        saveStudyTasks(tasks);
      },
      setTaskStatus(taskId: string, status: CompletionStatus) {
        updateTaskStatus(taskId, status);
      },
      patchTask(taskId: string, patch: Partial<StudyTask>) {
        updateTask(taskId, patch);
      },
      createTask(task: StudyTask) {
        addStudyTask(task);
      },
      removeTask(taskId: string) {
        deleteStudyTask(taskId);
      },
    }),
    [],
  );

  return { snapshot, actions };
}

function subscribeToStorage(callback: () => void): () => void {
  if (!canUseStorage()) return () => undefined;
  window.addEventListener(STORAGE_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORAGE_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshotString(): string {
  return JSON.stringify(getProgressSnapshot());
}

function getServerSnapshotString(): string {
  return JSON.stringify(emptySnapshot);
}
