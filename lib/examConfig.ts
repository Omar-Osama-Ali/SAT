export type ExamSection = 'Reading & Writing' | 'Math';
export type ExamModuleConfig = { section: ExamSection; module: 1 | 2; questions: number; durationSeconds: number };

export const SATPILOT_EXAM_CONFIG = {
  breakSeconds: 10 * 60,
  sections: [
    { section: 'Reading & Writing', module: 1, questions: 27, durationSeconds: 32 * 60 },
    { section: 'Reading & Writing', module: 2, questions: 27, durationSeconds: 32 * 60 },
    { section: 'Math', module: 1, questions: 22, durationSeconds: 35 * 60 },
    { section: 'Math', module: 2, questions: 22, durationSeconds: 35 * 60 },
  ] satisfies ExamModuleConfig[],
} as const;

export const EXAM_TOTAL_QUESTIONS = SATPILOT_EXAM_CONFIG.sections.reduce((sum, item) => sum + item.questions, 0);
export const READING_WRITING_QUESTIONS = SATPILOT_EXAM_CONFIG.sections.filter(item => item.section === 'Reading & Writing').reduce((sum, item) => sum + item.questions, 0);
export const MATH_QUESTIONS = SATPILOT_EXAM_CONFIG.sections.filter(item => item.section === 'Math').reduce((sum, item) => sum + item.questions, 0);
export const READING_WRITING_MINUTES = SATPILOT_EXAM_CONFIG.sections.filter(item => item.section === 'Reading & Writing').reduce((sum, item) => sum + item.durationSeconds, 0) / 60;
export const MATH_MINUTES = SATPILOT_EXAM_CONFIG.sections.filter(item => item.section === 'Math').reduce((sum, item) => sum + item.durationSeconds, 0) / 60;
export const EXAM_TOTAL_TEST_SECONDS = SATPILOT_EXAM_CONFIG.sections.reduce((sum, item) => sum + item.durationSeconds, 0);

export function moduleDurationSeconds(moduleIndex: number, extendedTime = false): number {
  const config = SATPILOT_EXAM_CONFIG.sections[moduleIndex];
  if (!config) throw new Error(`Unknown SATPilot module index: ${moduleIndex}`);
  return Math.round(config.durationSeconds * (extendedTime ? 1.5 : 1));
}

export function breakDurationSeconds(extendedBreak = false): number {
  return SATPILOT_EXAM_CONFIG.breakSeconds * (extendedBreak ? 1.5 : 1);
}
