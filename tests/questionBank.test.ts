import { describe, expect, it } from 'vitest';
import { questionBank, questionCounts } from '../lib/questionBank';
import { isAnswerCorrect } from '../lib/answerValidation';

const requiredSkills = [
  'Central Ideas and Details','Inferences','Command of Evidence','Words in Context',
  'Text Structure and Purpose','Cross-Text Connections','Rhetorical Synthesis','Transitions',
  'Boundaries','Form, Structure, and Sense','Linear equations','Linear inequalities',
  'Systems of equations','Linear functions','Equivalent expressions','Nonlinear equations',
  'Nonlinear functions','Quadratic relationships','Ratios','Percentages','Rates','Statistics',
  'Probability','Data interpretation','Area and volume','Angles','Triangles','Circles',
  'Right-triangle trigonometry'
];

describe('SATPilot Milestone 3 question bank', () => {
  it('contains exactly 500 questions split evenly by subject', () => {
    expect(questionCounts).toEqual({ total: 500, readingWriting: 250, math: 250 });
  });
  it('uses unique IDs and unique question prompts', () => {
    expect(new Set(questionBank.map(q => q.id)).size).toBe(questionBank.length);
    const prompts = questionBank.map(q => q.prompt.toLowerCase().replace(/\s+/g, ' ').trim());
    expect(new Set(prompts).size).toBe(prompts.length);
  });
  it('includes complete metadata and provenance for every item', () => {
    for (const q of questionBank) {
      expect(q.subject).toBeTruthy(); expect(q.domain).toBeTruthy(); expect(q.skill).toBeTruthy();
      expect(q.difficulty).toMatch(/Easy|Medium|Hard/); expect(q.type).toBeTruthy();
      expect(q.prompt.length).toBeGreaterThan(20); expect(q.answer).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(20); expect(q.estimatedSeconds).toBeGreaterThan(0);
      expect(q.tags.length).toBeGreaterThan(0); expect(q.source).toContain('SATPilot');
      expect(q.license).toContain('original'); expect(q.qualityStatus).toBe('automated-checks-passed');
      expect(q.humanReviewStatus).toBe('not-reviewed');
    }
  });
  it('covers all requested skills', () => {
    const skills = new Set(questionBank.map(q => q.skill));
    for (const skill of requiredSkills) expect(skills.has(skill), skill).toBe(true);
  });
  it('assigns skills to the correct SAT content domain', () => {
    const domainBySkill: Record<string, string> = {
      'Central Ideas and Details':'Information and Ideas','Inferences':'Information and Ideas','Command of Evidence':'Information and Ideas',
      'Words in Context':'Craft and Structure','Text Structure and Purpose':'Craft and Structure','Cross-Text Connections':'Craft and Structure',
      'Rhetorical Synthesis':'Expression of Ideas','Transitions':'Expression of Ideas','Boundaries':'Standard English Conventions','Form, Structure, and Sense':'Standard English Conventions',
      'Linear equations':'Algebra','Linear inequalities':'Algebra','Systems of equations':'Algebra','Linear functions':'Algebra',
      'Equivalent expressions':'Advanced Math','Nonlinear equations':'Advanced Math','Nonlinear functions':'Advanced Math','Quadratic relationships':'Advanced Math','Quadratic equations':'Advanced Math',
      'Ratios':'Problem-Solving and Data Analysis','Percentages':'Problem-Solving and Data Analysis','Rates':'Problem-Solving and Data Analysis','Statistics':'Problem-Solving and Data Analysis','Probability':'Problem-Solving and Data Analysis','Data interpretation':'Problem-Solving and Data Analysis',
      'Area and volume':'Geometry and Trigonometry','Angles':'Geometry and Trigonometry','Triangles':'Geometry and Trigonometry','Circles':'Geometry and Trigonometry','Right-triangle trigonometry':'Geometry and Trigonometry'
    };
    for (const q of questionBank) expect(q.domain, q.id).toBe(domainBySkill[q.skill]);
  });
  it('has four unique options with the answer included for every multiple-choice item', () => {
    for (const q of questionBank.filter(q => q.type === 'multiple-choice')) {
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      expect(q.choices).toContain(q.answer);
    }
  });
  it('accepts every canonical answer using the production validator', () => {
    for (const q of questionBank) expect(isAnswerCorrect(q, q.answer), q.id).toBe(true);
  });
  it('rejects every non-key multiple-choice option', () => {
    for (const q of questionBank.filter(q => q.type === 'multiple-choice')) {
      for (const option of q.choices ?? []) if (option !== q.answer) expect(isAnswerCorrect(q, option), q.id).toBe(false);
    }
  });
  it('rejects empty and incorrect responses', () => {
    const q = questionBank[0];
    expect(isAnswerCorrect(q, '')).toBe(false);
    expect(isAnswerCorrect(q, 'definitely incorrect')).toBe(false);
  });
});

describe('student-produced response validation', () => {
  it('accepts equivalent numeric fraction and decimal forms', () => {
    const fraction = questionBank.find(q => q.type === 'student-produced-response' && q.answer.includes('/'))!;
    expect(isAnswerCorrect(fraction, fraction.answer)).toBe(true);
    const [n, d] = fraction.answer.split('/').map(Number);
    expect(isAnswerCorrect(fraction, `${n * 2}/${d * 2}`)).toBe(true);
    expect(isAnswerCorrect(fraction, String(n / d))).toBe(true);
    expect(isAnswerCorrect(fraction, `${n}/0`)).toBe(false);
  });
});
