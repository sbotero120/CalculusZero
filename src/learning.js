export const STORAGE_KEY = 'deriva-learning-v1';

export function getStreak(activityDates, today = new Date(), studyDays = null) {
  const active = new Set(activityDates || []);
  const scheduledDays = studyDays ? new Set(studyDays) : null;
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = toDateKey(date);
  if (!active.has(todayKey) && (!scheduledDays || scheduledDays.has(date.getDay()))) date.setDate(date.getDate() - 1);

  let streak = 0;
  let scannedDays = 0;
  while (scannedDays < 366) {
    if (scheduledDays && !scheduledDays.has(date.getDay())) {
      date.setDate(date.getDate() - 1);
      scannedDays += 1;
      continue;
    }
    if (!active.has(toDateKey(date))) break;
    streak += 1;
    date.setDate(date.getDate() - 1);
    scannedDays += 1;
  }
  return streak;
}

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getFocusTimerRemaining(timer, now = Date.now()) {
  if (!timer) return 0;
  const remaining = timer.running && Number.isFinite(timer.endAt)
    ? Math.ceil((timer.endAt - now) / 1000)
    : timer.remainingSeconds;
  return Math.max(0, Math.floor(Number(remaining) || 0));
}

export function startFocusTimer(timer, durationSeconds, now = Date.now()) {
  const remainingSeconds = getFocusTimerRemaining(timer, now);
  if (timer?.date === toDateKey(new Date(now)) && remainingSeconds > 0) {
    if (timer.running) return timer;
    return { ...timer, running: true, endAt: now + remainingSeconds * 1000, remainingSeconds, completed: false };
  }

  return {
    date: toDateKey(new Date(now)),
    running: true,
    endAt: now + durationSeconds * 1000,
    remainingSeconds: durationSeconds,
    completed: false,
  };
}

export function pauseFocusTimer(timer, now = Date.now()) {
  return {
    ...timer,
    running: false,
    endAt: null,
    remainingSeconds: getFocusTimerRemaining(timer, now),
  };
}

export function getCompletedCount(progress) {
  return Object.values(progress?.sessions || {}).filter((session) => session.completed).length;
}

export function parseAnswer(value) {
  const cleaned = String(value).trim().replace(/,/g, '.').replace(/[−–]/g, '-').replace(/\s/g, '');
  if (!cleaned) return null;
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : null;
}

export function answersMatch(value, expected) {
  const parsed = parseAnswer(value);
  return parsed !== null && Math.abs(parsed - expected) <= Math.max(0.0001, Math.abs(expected) * 0.0001);
}

export function scoreAnswers(answers, questions) {
  return questions.reduce((score, question, index) => score + (answersMatch(answers[index], question.answer) ? 1 : 0), 0);
}

export function getCurrentSession(sessions, progress) {
  return sessions.find((session) => getSessionStatus(session, sessions, progress) === 'available') || null;
}

export function getSessionStatus(session, sessions, progress) {
  const index = sessions.findIndex((item) => item.id === session.id);
  if (progress?.sessions?.[session.id]?.completed) return 'completed';
  if (index === 0) return 'available';
  const previous = sessions[index - 1];
  if (!progress?.sessions?.[previous.id]?.completed) return 'locked';
  if (previous.level !== session.level && !progress?.levelExams?.[previous.level]?.passed) return 'locked';
  return 'available';
}

export function getLevelExamStatus(level, sessions, progress) {
  const levelSessions = sessions.filter((session) => session.level === level.id);
  if (!levelSessions.length || !levelSessions.every((session) => progress?.sessions?.[session.id]?.completed)) return 'locked';

  const previousLevels = [...new Set(sessions.filter((session) => session.level < level.id).map((session) => session.level))];
  const previousLevelsReady = previousLevels.every((previousLevel) => (
    sessions.filter((session) => session.level === previousLevel).every((session) => progress?.sessions?.[session.id]?.completed)
    && progress?.levelExams?.[previousLevel]?.passed
  ));
  if (!previousLevelsReady) return 'locked';
  return progress?.levelExams?.[level.id]?.passed ? 'passed' : 'available';
}

export function getLevelProgress(level, sessions, progress) {
  const levelSessions = sessions.filter((session) => session.level === level.id);
  const completed = levelSessions.filter((session) => progress?.sessions?.[session.id]?.completed).length;
  return { completed, total: levelSessions.length, ratio: levelSessions.length ? completed / levelSessions.length : 0 };
}

export function readProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // The app remains usable when browser storage is unavailable.
  }
}