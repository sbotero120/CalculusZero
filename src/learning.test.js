import test from 'node:test';
import assert from 'node:assert/strict';
import { getCompletedCount, getCurrentSession, getFocusTimerRemaining, getLevelExamStatus, getLevelProgress, getSessionStatus, getStreak, parseAnswer, pauseFocusTimer, scoreAnswers, startFocusTimer, toDateKey } from './learning.js';

const sessions = [
  { id: 's1', level: 0 },
  { id: 's2', level: 0 },
  { id: 's3', level: 1 },
];

test('la racha cuenta días consecutivos hasta hoy o ayer, pero no salta días', () => {
  assert.equal(getStreak(['2026-12-28', '2026-12-29', '2026-12-30'], new Date(2026, 11, 30)), 3);
  assert.equal(getStreak(['2026-12-28', '2026-12-29'], new Date(2026, 11, 30)), 2);
  assert.equal(getStreak(['2026-12-27', '2026-12-28'], new Date(2026, 11, 30)), 0);
});

test('la racha omite los días de descanso configurados', () => {
  assert.equal(getStreak(['2026-12-28', '2026-12-29'], new Date(2026, 11, 30), [1, 2, 3, 4, 5, 6]), 2);
  assert.equal(getStreak(['2026-12-26'], new Date(2026, 11, 28), [1, 2, 3, 4, 5, 6]), 1);
});

test('la ruta desbloquea las sesiones en orden y señala la siguiente pendiente', () => {
  const progress = { sessions: { s1: { completed: true } } };
  assert.equal(getSessionStatus(sessions[0], sessions, progress), 'completed');
  assert.equal(getSessionStatus(sessions[1], sessions, progress), 'available');
  assert.equal(getSessionStatus(sessions[2], sessions, progress), 'locked');
  assert.equal(getCurrentSession(sessions, progress).id, 's2');
});

test('el examen del nivel es obligatorio antes de abrir el siguiente tema', () => {
  const progress = { sessions: { s1: { completed: true }, s2: { completed: true } } };
  assert.equal(getLevelExamStatus({ id: 0 }, sessions, progress), 'available');
  assert.equal(getSessionStatus(sessions[2], sessions, progress), 'locked');
  assert.equal(getCurrentSession(sessions, progress), null);

  const passed = { ...progress, levelExams: { 0: { passed: true, score: 9 } } };
  assert.equal(getLevelExamStatus({ id: 0 }, sessions, passed), 'passed');
  assert.equal(getSessionStatus(sessions[2], sessions, passed), 'available');
  assert.equal(getCurrentSession(sessions, passed).id, 's3');
});

test('el examen aprueba ocho respuestas y acepta decimales con coma', () => {
  const questions = Array.from({ length: 10 }, (_, index) => ({ answer: index + 0.5 }));
  const answers = questions.map((question, index) => index < 8 ? String(question.answer).replace('.', ',') : '');
  assert.equal(parseAnswer('−2,5'), -2.5);
  assert.equal(scoreAnswers(answers, questions), 8);
  assert.equal(scoreAnswers(answers.slice(0, 7).concat(['', '', '']), questions), 7);
});

test('un examen no aprobado sigue disponible para volver a presentarlo', () => {
  const progress = { sessions: { s1: { completed: true }, s2: { completed: true } }, levelExams: { 0: { score: 6, passed: false } } };
  assert.equal(getLevelExamStatus({ id: 0 }, sessions, progress), 'available');
  assert.equal(getSessionStatus(sessions[2], sessions, progress), 'locked');
});

test('el examen de un nivel no aparece disponible mientras queden sesiones', () => {
  assert.equal(getLevelExamStatus({ id: 0 }, sessions, { sessions: { s1: { completed: true } } }), 'locked');
});

test('el progreso por nivel y el total solo cuentan sesiones dominadas', () => {
  const progress = { sessions: { s1: { completed: true }, s2: { completed: false } } };
  assert.deepEqual(getLevelProgress({ id: 0 }, sessions, progress), { completed: 1, total: 2, ratio: 0.5 });
  assert.equal(getCompletedCount(progress), 1);
});

test('las fechas del calendario usan una clave local estable', () => {
  assert.equal(toDateKey(new Date(2026, 0, 5)), '2026-01-05');
});

test('el cronómetro de estudio inicia, pausa y reanuda conservando el tiempo restante', () => {
  const start = new Date(2026, 11, 30, 10).getTime();
  const running = startFocusTimer(null, 7200, start);
  assert.equal(getFocusTimerRemaining(running, start + 60_000), 7140);
  const paused = pauseFocusTimer(running, start + 60_000);
  assert.equal(paused.running, false);
  assert.equal(getFocusTimerRemaining(paused), 7140);
  const resumed = startFocusTimer(paused, 7200, start + 120_000);
  assert.equal(getFocusTimerRemaining(resumed, start + 180_000), 7080);
});

test('el cronómetro comienza un nuevo bloque tras completar el anterior o cambiar de día', () => {
  const start = new Date(2026, 11, 30, 22).getTime();
  const running = startFocusTimer(null, 7200, start);
  assert.equal(getFocusTimerRemaining(running, start + 7_200_000), 0);
  const nextDay = startFocusTimer(running, 7200, start + 86_400_000);
  assert.equal(getFocusTimerRemaining(nextDay, start + 86_400_000), 7200);
});