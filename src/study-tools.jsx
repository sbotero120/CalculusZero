import React, { useEffect, useRef, useState } from 'react';
import { getVideoLinks, levels, sessions } from './data.js';
import { calculateExpression } from './calculator.js';

function PageIntro({ eyebrow, title, description, children }) {
  return <div className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">{description}</p></div>{children}</div>;
}

const graphX = (value) => 24 + ((value + 2) / 4) * 272;
const graphY = (value) => 168 - ((value + 0.7) / 5.2) * 142;

export function InteractiveExplorer() {
  const [offset, setOffset] = useState(0.65);
  const slope = 2 + offset;
  const secondX = 1 + offset;
  const curve = Array.from({ length: 41 }, (_, index) => {
    const x = -2 + index * 0.1;
    return `${index ? 'L' : 'M'} ${graphX(x)} ${graphY(x * x)}`;
  }).join(' ');
  const tangent = `M ${graphX(-2)} ${graphY(-5)} L ${graphX(2)} ${graphY(3)}`;
  const secant = `M ${graphX(-2)} ${graphY(slope * -3 + 1)} L ${graphX(2)} ${graphY(slope + 1)}`;

  return <section className="interactive-explorer" aria-labelledby="explorer-title">
    <div className="explorer-heading"><span>↗</span><div><p className="eyebrow">PRUÉBALO TÚ</p><h3 id="explorer-title">Acerca la secante a la tangente</h3></div><span className="explorer-live">EN VIVO</span></div>
    <p>Mueve el punto <strong>B</strong>. Cuando se acerca a <strong>A</strong>, la pendiente de la secante se aproxima a la tangente.</p>
    <div className="explorer-layout">
      <svg className="explorer-graph" viewBox="0 0 320 190" role="img" aria-label={`Gráfica de x al cuadrado. La pendiente de la secante es ${slope.toFixed(2)} y la tangente es 2`}>
        <path d={`M ${graphX(-2)} ${graphY(0)} H ${graphX(2)}`} className="graph-axis" />
        <path d={`M ${graphX(0)} ${graphY(-0.7)} V ${graphY(4.5)}`} className="graph-axis" />
        <path d={curve} className="graph-curve" />
        <path d={tangent} className="graph-tangent" />
        <path d={secant} className="graph-secant" />
        <circle cx={graphX(1)} cy={graphY(1)} r="5" className="graph-point-a" />
        <circle cx={graphX(secondX)} cy={graphY(secondX * secondX)} r="5" className="graph-point-b" />
        <text x={graphX(1) - 13} y={graphY(1) + 18}>A</text>
        <text x={graphX(secondX) + 5} y={graphY(secondX * secondX) - 8}>B</text>
      </svg>
      <div className="explorer-controls"><label htmlFor="secant-distance">Distancia entre A y B <strong>{Math.abs(offset).toFixed(2)}</strong></label><input id="secant-distance" type="range" min="-1" max="1" step="0.01" value={offset} onChange={(event) => setOffset(Number(event.target.value))} /><div className="explorer-slope"><span>Pendiente secante</span><strong>{slope.toFixed(2)}</strong><small>La tangente en A siempre tiene pendiente 2.</small></div><div className="explorer-legend"><span><i className="legend-secant" />Secante</span><span><i className="legend-tangent" />Tangente</span></div></div>
    </div>
  </section>;
}

export function VideoLibrary({ progress, updateProgress }) {
  const [query, setQuery] = useState('');
  const [levelId, setLevelId] = useState('all');
  const visibleSessions = sessions.filter((session) => {
    const matchesText = `${session.title} ${levels[session.level].short}`.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es'));
    return matchesText && (levelId === 'all' || session.level === Number(levelId));
  });

  return <div className="page videos-page">
    <PageIntro eyebrow="REPASA CON OTRAS EXPLICACIONES" title="Videos para cada tema" description="Abre el video recomendado para el tema y márcalo como visto para llevar tu seguimiento."><span className="video-total-chip">{sessions.length} temas · 1 video por tema</span></PageIntro>
    <section className="video-library-tools"><label className="video-search"><span>⌕</span><input aria-label="Buscar tema" placeholder="Busca un tema, por ejemplo: factorización…" value={query} onChange={(event) => setQuery(event.target.value)} /></label><label className="video-level-filter"><span>Filtrar etapa</span><select value={levelId} onChange={(event) => setLevelId(event.target.value)}><option value="all">Todas las etapas</option>{levels.map((level) => <option value={level.id} key={level.id}>{level.short}</option>)}</select></label></section>
    <p className="video-results-count">{visibleSessions.length} temas encontrados · Tu seguimiento queda guardado en este dispositivo.</p>
    <div className="video-topic-grid">{visibleSessions.map((session) => {
      const level = levels[session.level];
      const links = getVideoLinks(session);
      const seenCount = links.filter((link) => progress.videoSeen?.[`${session.id}:${link.id}`]).length;
      return <details className="video-topic-card" key={session.id}><summary><span className={`video-topic-number level-color-${level.id}`}>{String(session.number).padStart(2, '0')}</span><span className="video-topic-copy"><small>{level.short}</small><strong>{session.title}</strong></span><span className="video-topic-count">{seenCount}/{links.length} vistos</span><span className="video-topic-chevron">⌄</span></summary><div className="video-topic-links">{links.map((link) => {
        const videoKey = `${session.id}:${link.id}`;
        const seen = Boolean(progress.videoSeen?.[videoKey]);
        return <div className="video-topic-link-row" key={link.label}><a href={link.href} target="_blank" rel="noreferrer"><span><i>▶</i>{link.label}</span><b>↗</b></a><button className={seen ? 'video-seen-button video-seen-button-active' : 'video-seen-button'} type="button" aria-pressed={seen} onClick={() => updateProgress((current) => ({ ...current, videoSeen: { ...current.videoSeen, [videoKey]: !seen } }))}>{seen ? 'Visto ✓' : 'Marcar visto'}</button></div>;
      })}</div></details>;
    })}</div>
    {!visibleSessions.length && <div className="empty-journal"><span>⌕</span><p>No encontramos ese tema. Prueba otras palabras o elige todas las etapas.</p></div>}
  </div>;
}

const calculatorKeys = [
  ['sin(', 'cos(', 'tan(', '⌫'],
  ['asin(', 'acos(', 'atan(', 'AC'],
  ['sqrt(', 'ln(', 'log(', 'log2('],
  ['exp(', 'π', 'e', 'Ans'],
  ['(', ')', '^', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '%', '='],
];

const calculatorFunctions = ['sinh(', 'cosh(', 'tanh(', 'abs(', 'floor(', 'ceil(', 'round(', 'τ', '!'];
const formulaKeys = [
  { label: 'x²', text: 'x^2' },
  { label: 'xⁿ', text: 'x^()', cursorOffset: 3 },
  { label: '√', text: 'sqrt()', cursorOffset: 5 },
  { label: '∫', text: '∫()', cursorOffset: 2 },
  { label: 'lim', text: 'lim_(x→)', cursorOffset: 7 },
  { label: 'f′(x)', text: 'f′(x)' },
  { label: 'π', text: 'π' },
  { label: 'θ', text: 'θ' },
  { label: 'Δ', text: 'Δ' },
  { label: '∞', text: '∞' },
  { label: '≤', text: '≤' },
  { label: '≥', text: '≥' },
  { label: '≠', text: '≠' },
  { label: '±', text: '±' },
  { label: '·', text: '·' },
  { label: '÷', text: '÷' },
];

export function NotebookView({ value, onChange, drawing = '', onDrawingChange }) {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [angleUnit, setAngleUnit] = useState('rad');
  const [lastAnswer, setLastAnswer] = useState(null);
  const [ink, setInk] = useState('#34435f');
  const notesRef = useRef(null);
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    if (!drawing) return;
    const image = new Image();
    image.onload = () => context.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.src = drawing;
  }, [drawing]);

  const enterKey = (key) => {
    if (key === 'AC') {
      setExpression('');
      setResult('');
      setError('');
      return;
    }
    if (key === '⌫') {
      setExpression((current) => current.slice(0, -1));
      setError('');
      return;
    }
    if (key === '=') {
      calculate();
      return;
    }
    setExpression((current) => current + ({ '×': '*', '÷': '/', '−': '-', 'π': 'pi', 'τ': 'tau', 'Ans': 'ans', '√': 'sqrt(' }[key] || key));
    setError('');
  };

  const calculate = () => {
    try {
      const answer = calculateExpression(expression, { angleUnit, ans: lastAnswer });
      setResult(String(answer));
      setLastAnswer(answer);
      setHistory((items) => [{ expression, answer }, ...items].slice(0, 5));
      setError('');
    } catch (issue) {
      setResult('');
      setError(issue.message);
    }
  };

  const addResultToNotes = () => {
    if (!result) return;
    onChange(`${value}${value && !value.endsWith('\n') ? '\n' : ''}${expression} = ${result}\n`);
  };

  const insertFormula = ({ text, cursorOffset = text.length }) => {
    const textarea = notesRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = value || '';
    onChange(`${current.slice(0, start)}${text}${current.slice(end)}`);
    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(start + cursorOffset, start + cursorOffset);
    });
  };

  const drawPointer = (event) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * canvas.width / bounds.width;
    const y = (event.clientY - bounds.top) * canvas.height / bounds.height;
    if (event.type === 'pointerdown') {
      drawingRef.current = true;
      canvas.setPointerCapture(event.pointerId);
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 0.1, y + 0.1);
      context.strokeStyle = ink;
      context.lineWidth = 4;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.stroke();
      return;
    }
    if (!drawingRef.current) return;
    context.lineTo(x, y);
    context.stroke();
    if (event.type === 'pointerup' || event.type === 'pointercancel') {
      drawingRef.current = false;
      onDrawingChange(canvas.toDataURL('image/png'));
    }
  };

  const clearDrawing = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    onDrawingChange('');
  };

  return <div className="page notebook-page">
    <PageIntro eyebrow="ESCRIBE, PRUEBA, DESCUBRE" title="Tu cuaderno de matemáticas" description="Guarda fórmulas, procedimientos y dudas. Todo se conserva automáticamente en este dispositivo."><span className="notebook-save-indicator"><i /> Guardado local</span></PageIntro>
    <div className="notebook-layout">
      <section className="notebook-paper panel"><div className="notebook-paper-heading"><span>✎</span><div><p className="eyebrow">MIS APUNTES</p><h2>Fórmulas y procedimientos</h2></div></div><label className="notebook-label" htmlFor="notebook-notes">Escribe lo que quieras recordar</label><div className="formula-toolbar" aria-label="Símbolos matemáticos">{formulaKeys.map((key) => <button type="button" key={key.label} title={`Insertar ${key.label}`} onClick={() => insertFormula(key)}>{key.label}</button>)}</div><textarea ref={notesRef} id="notebook-notes" className="notebook-textarea" placeholder={'Ejemplo:\nRegla de la cadena: derivar la función exterior y multiplicar por la derivada de la interior.\n\nMi procedimiento…'} value={value || ''} onChange={(event) => onChange(event.target.value)} /><div className="notebook-drawing-heading"><span>Dibuja con el mouse o el dedo</span><div><label htmlFor="drawing-color">Color</label><input id="drawing-color" type="color" value={ink} onChange={(event) => setInk(event.target.value)} /><button type="button" onClick={clearDrawing}>Borrar dibujo</button></div></div><canvas ref={canvasRef} className="notebook-drawing-canvas" width="1200" height="440" aria-label="Área para dibujar fórmulas matemáticas" onPointerDown={drawPointer} onPointerMove={drawPointer} onPointerUp={drawPointer} onPointerCancel={drawPointer} /><div className="notebook-paper-footer"><span>{(value || '').length} caracteres</span><span>Apuntes y dibujos privados, guardados en este navegador.</span></div></section>
      <aside className="scientific-calculator panel"><div className="calculator-heading"><span>∑</span><div><p className="eyebrow">HERRAMIENTA DE ESTUDIO</p><h2>Calculadora científica</h2></div></div><div className="calculator-display"><label htmlFor="calculator-expression">Expresión <div className="calculator-angle-toggle"><button type="button" className={angleUnit === 'rad' ? 'calculator-angle-active' : ''} aria-pressed={angleUnit === 'rad'} onClick={() => setAngleUnit('rad')}>Rad</button><button type="button" className={angleUnit === 'deg' ? 'calculator-angle-active' : ''} aria-pressed={angleUnit === 'deg'} onClick={() => setAngleUnit('deg')}>Deg</button></div></label><input id="calculator-expression" inputMode="decimal" value={expression} placeholder="2 × sin(π / 4)" onChange={(event) => setExpression(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') calculate(); }} /><div className={`calculator-result ${error ? 'calculator-error' : ''}`} aria-live="polite">{error || (result ? `= ${result}` : 'El resultado aparecerá aquí')}</div></div><div className="calculator-keypad">{calculatorKeys.flat().map((key, index) => <button key={`${key}-${index}`} type="button" className={`${['=', 'AC'].includes(key) ? 'calculator-key-special' : ''} ${['÷', '×', '−', '+', '^', '%', '!'].includes(key) ? 'calculator-key-operator' : ''}`} onClick={() => enterKey(key)}>{key}</button>)}</div><div className="calculator-functions">{calculatorFunctions.map((key) => <button type="button" key={key} onClick={() => enterKey(key)}>{key}</button>)}</div>{result && <button className="button button-soft calculator-insert" onClick={addResultToNotes}>Añadir operación al cuaderno</button>}{history.length > 0 && <div className="calculator-history"><span>RECIENTES</span>{history.map((item, index) => <button key={`${item.expression}-${index}`} onClick={() => { setExpression(item.expression); setResult(String(item.answer)); setLastAnswer(item.answer); }}>{item.expression} <b>= {item.answer}</b></button>)}</div>}</aside>
    </div>
  </div>;
}