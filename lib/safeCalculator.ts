/** Small recursive-descent calculator. No eval(), Function(), or dynamic code execution. */
type Token = { type: 'number' | 'name' | 'operator' | 'paren' | 'comma'; value: string };
function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const rest = input.slice(i);
    const ws = rest.match(/^\s+/); if (ws) { i += ws[0].length; continue; }
    const number = rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i);
    if (number) { tokens.push({ type: 'number', value: number[0] }); i += number[0].length; continue; }
    const name = rest.match(/^[a-zA-Z]+/);
    if (name) { tokens.push({ type: 'name', value: name[0].toLowerCase() }); i += name[0].length; continue; }
    const char = input[i];
    if ('+-*/^'.includes(char)) tokens.push({ type: 'operator', value: char });
    else if (char === '(' || char === ')') tokens.push({ type: 'paren', value: char });
    else if (char === ',') tokens.push({ type: 'comma', value: char });
    else throw new Error(`Unsupported character: ${char}`);
    i++;
  }
  return tokens;
}

export function evaluateExpression(input: string): number {
  const tokens = tokenize(input);
  let index = 0;
  const peek = () => tokens[index];
  const consume = () => tokens[index++];
  const expect = (value: string) => { if (consume()?.value !== value) throw new Error(`Expected ${value}`); };
  const primary = (): number => {
    const token = consume();
    if (!token) throw new Error('Incomplete expression');
    if (token.type === 'number') return Number(token.value);
    if (token.type === 'operator' && (token.value === '+' || token.value === '-')) { const v = expression(3); return token.value === '-' ? -v : v; }
    if (token.type === 'paren' && token.value === '(') { const v = expression(0); expect(')'); return v; }
    if (token.type === 'name') {
      if (token.value === 'pi') return Math.PI;
      if (token.value === 'e') return Math.E;
      if (['sqrt','sin','cos','tan','abs','log','ln'].includes(token.value)) {
        expect('('); const value = expression(0); expect(')');
        const result = token.value === 'sqrt' ? Math.sqrt(value) : token.value === 'sin' ? Math.sin(value * Math.PI / 180) : token.value === 'cos' ? Math.cos(value * Math.PI / 180) : token.value === 'tan' ? Math.tan(value * Math.PI / 180) : token.value === 'abs' ? Math.abs(value) : token.value === 'log' ? Math.log10(value) : Math.log(value);
        return result;
      }
    }
    throw new Error('Invalid expression');
  };
  const precedence = (op: string) => op === '+' || op === '-' ? 1 : op === '*' || op === '/' ? 2 : op === '^' ? 3 : -1;
  function expression(min: number): number {
    let left = primary();
    while (peek()?.type === 'operator' && precedence(peek()!.value) >= min) {
      const op = consume()!.value; const p = precedence(op);
      const right = expression(p + (op === '^' ? 0 : 1));
      if (op === '+') left += right; else if (op === '-') left -= right; else if (op === '*') left *= right; else if (op === '/') left /= right; else left = left ** right;
    }
    return left;
  }
  if (!tokens.length) throw new Error('Enter an expression');
  const result = expression(0);
  if (index !== tokens.length) throw new Error('Unexpected input');
  if (!Number.isFinite(result)) throw new Error('Result is not a finite number');
  return Number(result.toPrecision(12));
}
