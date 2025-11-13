// src/lib/utils/stats.ts
import { Lesson } from "../models/Lesson";
import { Task } from "../models/Task";

export function calculateLessonProgress(tasks: Task[], lessons: Lesson[]) {
  const progressMap: Record<string, number> = {};

  lessons.forEach((lesson) => {
    const related = tasks.filter((t) => t.lessonId === lesson.id);
    const total = related.reduce((sum, t) => sum + t.duration, 0);
    progressMap[lesson.name] = total;
  });

  return progressMap;
}

export function getDailyStats(tasks: Task[]) {
  const today = new Date().toISOString().split("T")[0];
  const todayTasks = tasks.filter((t) => t.date.startsWith(today));

  const totalHours = todayTasks.reduce((s, t) => s + t.duration, 0);
  const avgFocus = todayTasks.length
    ? todayTasks.reduce((s, t) => s + t.focusLevel, 0) / todayTasks.length
    : 0;

  return { totalHours, avgFocus };
}

export function calculateOverallProgress(tasks: Task[], lessons: Lesson[]) {
  if (!tasks.length) return 0;

  const totalLessons = lessons.length;
  const totalProgress = lessons.reduce((sum, lesson) => {
    const related = tasks.filter((t) => t.lessonId === lesson.id);
    const total = related.reduce((s, t) => s + t.duration, 0);
    return sum + total;
  }, 0);

  return Math.min((totalProgress / (totalLessons * 10)) * 100, 100); // حدس پیشرفت کلی
}
