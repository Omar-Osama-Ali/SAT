import { describe, expect, it } from 'vitest';
import { evaluateExpression } from '../lib/safeCalculator';
describe('safe calculator parser', () => {
  it('evaluates precedence, parentheses, powers, and functions', () => {
    expect(evaluateExpression('2 + 3 * 4')).toBe(14);
    expect(evaluateExpression('(2 + 3)^2')).toBe(25);
    expect(evaluateExpression('sqrt(81)')).toBe(9);
    expect(evaluateExpression('sin(30)')).toBe(0.5);
    expect(evaluateExpression('-2^2')).toBe(-4);
    expect(evaluateExpression('2^-2')).toBe(0.25);
  });
  it('rejects code and invalid expressions', () => {
    expect(() => evaluateExpression('alert(1)')).toThrow();
    expect(() => evaluateExpression('2 +')).toThrow();
  });
});
