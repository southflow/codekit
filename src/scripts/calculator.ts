// Safe math expression evaluator (no eval). Supports + - * / mod ^ !, postfix %,
// parentheses, implicit multiplication, unary minus, common functions and constants.

type Token =
  | { type: 'num'; value: number }
  | { type: 'op'; value: string }
  | { type: 'func'; value: string }
  | { type: 'const'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'fact' }
  | { type: 'percent' };

const FUNCTIONS = new Set([
  'sin', 'cos', 'tan',
  'asin', 'acos', 'atan',
  'sinh', 'cosh', 'tanh',
  'log', 'log2', 'ln',
  'sqrt', 'cbrt', 'exp', 'abs',
]);

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

// Operator precedence (higher = binds tighter). Unary minus handled separately.
const PRECEDENCE: Record<string, number> = {
  '+': 2,
  '-': 2,
  '*': 3,
  '/': 3,
  'mod': 3,
  '^': 4,
  'neg': 5,
};

const RIGHT_ASSOC = new Set(['^', 'neg']);

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const s = input.replace(/\s+/g, '');

  while (i < s.length) {
    const ch = s[i];

    // Number (incl. decimals and scientific notation)
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      // exponent
      if (j < s.length && /[eE]/.test(s[j])) {
        j++;
        if (j < s.length && /[+-]/.test(s[j])) j++;
        while (j < s.length && /[0-9]/.test(s[j])) j++;
      }
      const num = parseFloat(s.slice(i, j));
      if (Number.isNaN(num)) throw new Error(`Invalid number: ${s.slice(i, j)}`);
      tokens.push({ type: 'num', value: num });
      i = j;
      continue;
    }

    // Identifier → function or constant
    if (/[a-zA-Z]/.test(ch)) {
      let j = i;
      while (j < s.length && /[a-zA-Z0-9]/.test(s[j])) j++;
      const name = s.slice(i, j).toLowerCase();
      const modFollowedByNumber = name.startsWith('mod') && name.length > 3 && /[0-9]/.test(name[3]);
      if (name === 'mod' || modFollowedByNumber) {
        tokens.push({ type: 'op', value: 'mod' });
        if (modFollowedByNumber) {
          // Consume only "mod"; re-read the number that follows (e.g. "10mod3").
          i += 3;
          continue;
        }
      } else if (FUNCTIONS.has(name)) {
        tokens.push({ type: 'func', value: name });
      } else if (name in CONSTANTS) {
        tokens.push({ type: 'const', value: name });
      } else {
        throw new Error(`Unknown name: ${name}`);
      }
      i = j;
      continue;
    }

    if (ch === '(') { tokens.push({ type: 'lparen' }); i++; continue; }
    if (ch === ')') { tokens.push({ type: 'rparen' }); i++; continue; }
    if (ch === '!') { tokens.push({ type: 'fact' }); i++; continue; }
    if (ch === '%') { tokens.push({ type: 'percent' }); i++; continue; }
    if ('+-*/^'.includes(ch)) { tokens.push({ type: 'op', value: ch }); i++; continue; }

    throw new Error(`Unexpected character: ${ch}`);
  }

  return insertImplicitMult(tokens);
}

// Insert '*' where multiplication is implied, e.g. 2pi, 2(3), (2)(3), )2.
function insertImplicitMult(tokens: Token[]): Token[] {
  const out: Token[] = [];
  const isValueEnd = (t?: Token) =>
    !!t && (t.type === 'num' || t.type === 'const' || t.type === 'rparen' || t.type === 'fact' || t.type === 'percent');
  const isValueStart = (t?: Token) =>
    !!t && (t.type === 'num' || t.type === 'const' || t.type === 'func' || t.type === 'lparen');

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (out.length && isValueEnd(out[out.length - 1]) && isValueStart(t)) {
      out.push({ type: 'op', value: '*' });
    }
    out.push(t);
  }
  return out;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) throw new Error('Factorial needs a non-negative integer');
  if (n > 170) throw new Error('Factorial too large');
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

function applyFunction(name: string, x: number, useDeg: boolean): number {
  const toRad = (v: number) => (useDeg ? (v * Math.PI) / 180 : v);
  const fromRad = (v: number) => (useDeg ? (v * 180) / Math.PI : v);
  switch (name) {
    case 'sin': return Math.sin(toRad(x));
    case 'cos': return Math.cos(toRad(x));
    case 'tan': return Math.tan(toRad(x));
    case 'asin': return fromRad(Math.asin(x));
    case 'acos': return fromRad(Math.acos(x));
    case 'atan': return fromRad(Math.atan(x));
    case 'sinh': return Math.sinh(x);
    case 'cosh': return Math.cosh(x);
    case 'tanh': return Math.tanh(x);
    case 'log': return Math.log10(x);
    case 'log2': return Math.log2(x);
    case 'ln': return Math.log(x);
    case 'sqrt': return Math.sqrt(x);
    case 'cbrt': return Math.cbrt(x);
    case 'exp': return Math.exp(x);
    case 'abs': return Math.abs(x);
    default: throw new Error(`Unknown function: ${name}`);
  }
}

// Shunting-yard → RPN
function toRPN(tokens: Token[]): Token[] {
  const output: Token[] = [];
  const stack: Token[] = [];

  let prev: Token | null = null;
  for (const t of tokens) {
    switch (t.type) {
      case 'num':
      case 'const':
        output.push(t);
        break;
      case 'func':
        stack.push(t);
        break;
      case 'fact':
      case 'percent':
        // postfix operators go straight to output
        output.push(t);
        break;
      case 'op': {
        // unary minus / plus
        if ((t.value === '-' || t.value === '+') &&
            (!prev || prev.type === 'op' || prev.type === 'lparen')) {
          if (t.value === '-') stack.push({ type: 'op', value: 'neg' });
          // unary plus is a no-op
          break;
        }
        while (stack.length) {
          const top = stack[stack.length - 1];
          if (top.type === 'func') {
            output.push(stack.pop()!);
            continue;
          }
          if (top.type === 'op') {
            const topPrec = PRECEDENCE[top.value] ?? 0;
            const curPrec = PRECEDENCE[t.value] ?? 0;
            if (topPrec > curPrec || (topPrec === curPrec && !RIGHT_ASSOC.has(t.value))) {
              output.push(stack.pop()!);
              continue;
            }
          }
          break;
        }
        stack.push(t);
        break;
      }
      case 'lparen':
        stack.push(t);
        break;
      case 'rparen': {
        let found = false;
        while (stack.length) {
          const top = stack.pop()!;
          if (top.type === 'lparen') { found = true; break; }
          output.push(top);
        }
        if (!found) throw new Error('Mismatched parentheses');
        // If a function is on top, pop it to output
        if (stack.length && stack[stack.length - 1].type === 'func') {
          output.push(stack.pop()!);
        }
        break;
      }
    }
    prev = t;
  }

  while (stack.length) {
    const top = stack.pop()!;
    if (top.type === 'lparen' || top.type === 'rparen') throw new Error('Mismatched parentheses');
    output.push(top);
  }

  return output;
}

function evalRPN(rpn: Token[], useDeg: boolean): number {
  const stack: number[] = [];
  for (const t of rpn) {
    switch (t.type) {
      case 'num':
        stack.push(t.value);
        break;
      case 'const':
        stack.push(CONSTANTS[t.value]);
        break;
      case 'fact': {
        if (!stack.length) throw new Error('Invalid expression');
        stack.push(factorial(stack.pop()!));
        break;
      }
      case 'percent': {
        if (!stack.length) throw new Error('Invalid expression');
        stack.push(stack.pop()! / 100);
        break;
      }
      case 'func': {
        if (!stack.length) throw new Error('Invalid expression');
        stack.push(applyFunction(t.value, stack.pop()!, useDeg));
        break;
      }
      case 'op': {
        if (t.value === 'neg') {
          if (!stack.length) throw new Error('Invalid expression');
          stack.push(-stack.pop()!);
          break;
        }
        if (stack.length < 2) throw new Error('Invalid expression');
        const b = stack.pop()!;
        const a = stack.pop()!;
        switch (t.value) {
          case '+': stack.push(a + b); break;
          case '-': stack.push(a - b); break;
          case '*': stack.push(a * b); break;
          case '/':
            if (b === 0) throw new Error('Division by zero');
            stack.push(a / b);
            break;
          case 'mod':
            if (b === 0) throw new Error('Modulo by zero');
            stack.push(a % b);
            break;
          case '^': stack.push(Math.pow(a, b)); break;
          default: throw new Error(`Unknown operator: ${t.value}`);
        }
        break;
      }
      default:
        throw new Error('Invalid expression');
    }
  }
  if (stack.length !== 1) throw new Error('Invalid expression');
  const result = stack[0];
  if (!Number.isFinite(result)) throw new Error('Result is not finite');
  return result;
}

/** Evaluate a math expression. Throws Error on invalid input. */
export function evaluate(expression: string, useDeg = false): number {
  if (!expression.trim()) throw new Error('Empty expression');
  return evalRPN(toRPN(tokenize(expression)), useDeg);
}

/** Format a number for display: trim float noise, keep precision. */
export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  // Round to 12 significant digits to drop floating-point noise
  const rounded = Number(n.toPrecision(12));
  if (Math.abs(rounded) >= 1e15 || (Math.abs(rounded) < 1e-9 && rounded !== 0)) {
    return rounded.toExponential(6).replace(/\.?0+e/, 'e');
  }
  return String(rounded);
}
