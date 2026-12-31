import test from 'node:test';
import assert from 'node:assert/strict';
import { getVideoLinks, levels, makeExercises, makeLevelExam, sessions } from './data.js';

test('la ruta contiene las 84 sesiones del plan distribuidas en nueve etapas', () => {
  assert.equal(sessions.length, 84);
  assert.equal(levels.length, 9);
  assert.deepEqual(levels.map((level) => level.sessions.length), [6, 8, 10, 13, 10, 2, 8, 15, 12]);
  assert.equal(sessions[0].number, 1);
  assert.equal(sessions.at(-1).number, 84);
  assert.ok(sessions.every((session) => session.explanation.length > 30));
});

test('cada etapa genera diez ejercicios con respuesta y explicación de corrección', () => {
  for (let level = 0; level < levels.length; level += 1) {
    const exercises = makeExercises(level, 1);
    assert.equal(exercises.length, 10, `nivel ${level}`);
    assert.ok(exercises.every((exercise) => exercise.prompt && Number.isFinite(exercise.answer) && exercise.solution));
  }
});

test('cada examen de nivel mezcla diez ejercicios de sus sesiones', () => {
  for (const level of levels) {
    const exam = makeLevelExam(level.id);
    assert.equal(exam.length, 10, `nivel ${level.id}`);
    assert.ok(exam.every((exercise) => exercise.prompt && Number.isFinite(exercise.answer) && exercise.solution));
    assert.ok(new Set(exam.map((exercise) => exercise.sessionTitle)).size > 1, `temas del nivel ${level.id}`);
  }
});

test('cada tema tiene un único video recomendado con enlace directo', () => {
  for (const session of sessions) {
    const links = getVideoLinks(session);
    assert.equal(links.length, 1, `sesión ${session.number}`);
    assert.match(links[0].href, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    assert.equal(links[0].id, session.videoId);
  }
});