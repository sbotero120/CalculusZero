const functions = {
  sqrt: Math.sqrt,
  abs: Math.abs,
  ln: Math.log,
  log: Math.log10,
  log2: Math.log2,
  exp: Math.exp,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
};

export function calculateExpression(expression, { angleUnit = 'rad', ans = null } = {}) {
  const source = String(expression)
    .trim()
    .replace(/,/g, '.')
    .replace(/[×·]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–]/g, '-')
    .replace(/π/g, 'pi')
    .replace(/τ/g, 'tau');
  if (!source) throw new SyntaxError('Escribe una operación.');

  const tokens = [];
  const matcher = /\s*(\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?|[a-z]+\d*|[()+\-*/^!%])/iy;
  let position = 0;
  while (position < source.length) {
    matcher.lastIndex = position;
    const match = matcher.exec(source);
    if (!match) throw new SyntaxError('Revisa la expresión.');
    tokens.push(match[1].toLowerCase());
    position = matcher.lastIndex;
  }

  let cursor = 0;
  const peek = () => tokens[cursor];
  const take = () => tokens[cursor++];
  const finite = (value) => {
    if (!Number.isFinite(value)) throw new SyntaxError('El resultado no es un número real finito.');
    return value;
  };
  const toRadians = (value) => angleUnit === 'deg' ? value * Math.PI / 180 : value;
  const fromRadians = (value) => angleUnit === 'deg' ? value * 180 / Math.PI : value;
  const evaluateFunction = (name, value) => {
    if (name === 'sin') return Math.sin(toRadians(value));
    if (name === 'cos') return Math.cos(toRadians(value));
    if (name === 'tan') return Math.tan(toRadians(value));
    if (name === 'asin') return fromRadians(Math.asin(value));
    if (name === 'acos') return fromRadians(Math.acos(value));
    if (name === 'atan') return fromRadians(Math.atan(value));
    return functions[name](value);
  };

  function parsePrimary() {
    const token = take();
    if (!token) throw new SyntaxError('La operación está incompleta.');
    if (token === '(') {
      const value = parseExpression();
      if (take() !== ')') throw new SyntaxError('Falta cerrar el paréntesis.');
      return value;
    }
    if (/^(?:\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)$/i.test(token)) return Number(token);
    if (token === 'pi') return Math.PI;
    if (token === 'tau') return Math.PI * 2;
    if (token === 'e') return Math.E;
    if (token === 'ans' && Number.isFinite(ans)) return ans;
    if (Object.hasOwn(functions, token) || ['sin', 'cos', 'tan', 'asin', 'acos', 'atan'].includes(token)) {
      if (take() !== '(') throw new SyntaxError(`Escribe ${token} con paréntesis.`);
      const value = parseExpression();
      if (take() !== ')') throw new SyntaxError('Falta cerrar el paréntesis.');
      return finite(evaluateFunction(token, value));
    }
    throw new SyntaxError('Hay un símbolo que no reconozco.');
  }

  function parsePostfix(value) {
    while (peek() === '!' || peek() === '%') {
      const operator = take();
      if (operator === '%') {
        value /= 100;
      } else {
        if (!Number.isInteger(value) || value < 0 || value > 170) {
          throw new SyntaxError('El factorial requiere un entero entre 0 y 170.');
        }
        let factorial = 1;
        for (let factor = 2; factor <= value; factor += 1) factorial *= factor;
        value = factorial;
      }
    }
    return finite(value);
  }

  function parsePower() {
    const base = parsePostfix(parsePrimary());
    return peek() === '^' ? (take(), finite(base ** parseUnary())) : base;
  }

  function parseUnary() {
    if (peek() === '+') return (take(), parseUnary());
    if (peek() === '-') return (take(), -parseUnary());
    return parsePower();
  }

  function parseTerm() {
    let value = parseUnary();
    while (peek() === '*' || peek() === '/' || peek() === '(' || peek() === 'pi' || peek() === 'tau' || peek() === 'e' || Object.hasOwn(functions, peek()) || ['sin', 'cos', 'tan', 'asin', 'acos', 'atan'].includes(peek())) {
      const operator = peek() === '*' || peek() === '/' ? take() : '*';
      const next = parseUnary();
      if (operator === '/' && next === 0) throw new SyntaxError('No se puede dividir entre cero.');
      value = finite(operator === '*' ? value * next : value / next);
    }
    return value;
  }

  function parseExpression() {
    let value = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const operator = take();
      const next = parseTerm();
      value = finite(operator === '+' ? value + next : value - next);
    }
    return value;
  }

  const result = finite(parseExpression());
  if (cursor !== tokens.length) throw new SyntaxError('Revisa el orden de la operación.');
  return Math.round(result * 1e10) / 1e10;
}