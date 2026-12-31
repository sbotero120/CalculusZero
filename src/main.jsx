import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { answersMatch, getCompletedCount, getCurrentSession, getFocusTimerRemaining, getLevelExamStatus, getLevelProgress, getSessionStatus, getStreak, pauseFocusTimer, readProgress, saveProgress, scoreAnswers, startFocusTimer, toDateKey } from './learning.js';
import { getVideoLinks, levels, makeExercises, makeLevelExam, sessions, weeklyPlan } from './data.js';
import { avatarOptions, characterFaces, customizationCategories, defaultProfile, normalizeProfile, outfitColors, outfitOptions, randomizeProfile, skinTones } from './profile.js';
import { InteractiveExplorer, NotebookView, VideoLibrary } from './study-tools.jsx';
import './styles.css';

const Avatar3D = React.lazy(() => import('./avatar3d.jsx').then((module) => ({ default: module.Avatar3D })));

const navigation = [
  { id: 'inicio', label: 'Inicio', icon: 'home' },
  { id: 'ruta', label: 'Ruta de estudio', icon: 'route' },
  { id: 'calendario', label: 'Calendario', icon: 'calendar' },
  { id: 'progreso', label: 'Mi progreso', icon: 'chart' },
  { id: 'videos', label: 'Videos por tema', icon: 'video' },
  { id: 'cuaderno', label: 'Mi cuaderno', icon: 'book' },
];

const defaultStudyDays = [1, 2, 3, 4, 5, 6];
const dayLabels = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
const fullDayLabels = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

function formatTimer(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function initialProgress() {
  const saved = readProgress();
  const sharedProfile = sharedProfileFromHash();
  return {
    ...saved,
    sessions: saved.sessions || {},
    activityDates: saved.activityDates || [],
    settings: {
      hoursPerDay: 2,
      studyDays: defaultStudyDays,
      reminderTime: '19:00',
      notifications: false,
      startDate: toDateKey(new Date()),
      ...(saved.settings || {}),
    },
    profile: normalizeProfile({ ...defaultProfile, ...(saved.profile || {}), ...(sharedProfile || {}) }),
    savedLooks: (Array.isArray(saved.savedLooks) ? saved.savedLooks : []).filter((look) => look?.id && look.profile).map((look) => ({ ...look, profile: normalizeProfile(look.profile) })).slice(0, 8),
    notebook: typeof saved.notebook === 'string' ? saved.notebook : '',
    notebookDrawing: typeof saved.notebookDrawing === 'string' ? saved.notebookDrawing : '',
    videoSeen: saved.videoSeen && typeof saved.videoSeen === 'object' && !Array.isArray(saved.videoSeen) ? saved.videoSeen : {},
    focusTimer: saved.focusTimer && typeof saved.focusTimer === 'object' ? saved.focusTimer : null,
  };
}

function sharedProfileFromHash() {
  try {
    const shared = new URLSearchParams(window.location.hash.slice(1)).get('avatar');
    return shared ? JSON.parse(shared) : null;
  } catch {
    return null;
  }
}

function Icon({ name, size = 20, className = '' }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    route: <><circle cx="5" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 6h5a3 3 0 0 1 3 3v3a3 3 0 0 0 3 3h1" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    chart: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    back: <><path d="M19 12H5M11 18l-6-6 6-6" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    flame: <><path d="M12 22c4.5 0 7-3.1 7-7.3 0-2.7-1.6-5.3-4.1-7.7.2 2.7-.8 4.1-1.9 4.6C13.5 7.8 12 4.9 9 2c.4 4.2-4 7.1-4 12.4C5 18.5 8 22 12 22Z" /><path d="M12 22c-2.1 0-3.4-1.5-3.4-3.5 0-1.3.8-2.5 2-3.7-.1 1.3.4 2 1 2.2.7-1.4 1.3-2.6 2.4-3.7-.2 2 1.4 3.4 1.4 5.3 0 2-1.4 3.4-3.4 3.4Z" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    book: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M4 4.5v17M8 6h8M8 10h8" /></>,
    play: <path d="m8 5 12 7-12 7z" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    video: <><rect x="3" y="5" width="13" height="14" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3ZM19 15l1 2.5 2.5 1-2.5 1L19 22l-1-2.5-2.5-1 2.5-1L19 15Z" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    checkCircle: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  };
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.spark}</svg>;
}

function ProgressBar({ value, dark = false }) {
  return <div className={`progress-track ${dark ? 'progress-track-dark' : ''}`}><span style={{ width: `${Math.min(100, Math.max(0, value * 100))}%` }} /></div>;
}

function CharacterAvatar({ profile, large = false }) {
  const outfit = profile.outfit;
  const color = profile.color;
  const outfitLabel = outfitOptions.find((option) => option.id === outfit)?.label || 'vestuario';

  return <span className={`character-avatar ${large ? 'character-avatar-large' : ''}`} role="img" aria-label={`${profile.name}, ${outfitLabel}`}>
    <svg viewBox="0 0 80 88" aria-hidden="true">
      {outfit === 'bata' && <path d="M26 44 14 49 8 82h64l-7-33-11-5-14 10z" fill="#fff" stroke={color} strokeWidth="2" />}
      {outfit === 'bata' && <path d="m31 46 9 10 9-10v36H31z" fill={color} />}
      {outfit !== 'bata' && <path d="M26 44 14 49 8 82h64l-7-33-11-5-14 10z" fill={color} />}
      {outfit === 'sudadera' && <><path d="M31 47c0-13 18-13 18 0" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" /><path d="M29 67h22v8H29z" fill="#fff" fillOpacity=".22" /><path d="M40 57v4" stroke="#fff" strokeOpacity=".7" strokeWidth="2" /></>}
      {outfit === 'camiseta' && <path d="m32 47 8 7 8-7" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />}
      {outfit === 'sueter' && <><path d="M13 64h54M11 70h58" stroke="#fff" strokeOpacity=".38" strokeWidth="3" /><path d="M35 48h10" stroke="#fff" strokeOpacity=".65" strokeWidth="3" /></>}
      {outfit === 'chaqueta' && <><path d="M40 54v28M32 47l8 7 8-7" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="2" /><path d="m22 53 5 1-3 12-5-1zM53 54l5-1 3 12-5 1z" fill="#fff" fillOpacity=".3" /></>}
      {outfit === 'bata' && <><path d="m25 54 9 2-3 10-8-2M55 54l-9 2 3 10 8-2" fill="none" stroke="#d7d9e8" strokeWidth="2" /><path d="M49 61v3M49 69v3" stroke="#aab0c2" strokeWidth="2" /></>}
      <circle cx="40" cy="26" r="18" fill="#f2c9a5" />
      <path d="M23 23c1-14 30-18 35-1-5-3-9-7-12-11-4 6-12 9-23 12" fill="#49394e" />
      <text x="40" y="34" textAnchor="middle" fontSize="18">{profile.character}</text>
    </svg>
  </span>;
}

function ProfileOptionGroup({ group, profile, onSelect }) {
  let options;
  if (group.type === 'character') options = characterFaces.map((value, index) => ({ value, label: ['Alegre', 'Cool', 'Curiosa', 'Dulce'][index], icon: value }));
  else if (group.type === 'outfit') options = outfitOptions.map(({ id: value, label, icon }) => ({ value, label, icon }));
  else if (group.key === 'skinTone') options = skinTones;
  else if (group.key === 'color') options = outfitColors;
  else options = avatarOptions[group.key];

  return <fieldset className={`avatar-option-group ${group.type === 'color' ? 'avatar-option-group-colors' : ''}`}>
    <legend>{group.label}</legend>
    <div className="avatar-option-list">{options.map((option) => <button key={option.value} type="button" className={`avatar-choice ${profile[group.key] === option.value ? 'avatar-choice-active' : ''} ${group.type === 'color' ? 'avatar-color-choice' : ''}`} style={group.type === 'color' ? { '--swatch-color': option.value } : undefined} aria-label={option.label} aria-pressed={profile[group.key] === option.value} title={option.label} onClick={() => onSelect({ [group.key]: option.value })}>{group.type === 'color' ? <span className="avatar-swatch" /> : <><span className="avatar-choice-icon">{option.icon}</span><small>{option.label}</small></>}</button>)}</div>
  </fieldset>;
}

function ProfileDialog({ profile, savedLooks, onChange, onClose, onSave, onSaveLook, onLoadLook, onDeleteLook, notify }) {
  const [categoryId, setCategoryId] = useState('hair');
  const [pose, setPose] = useState('idle');
  const sceneRef = useRef(null);
  const category = customizationCategories.find((item) => item.id === categoryId) || customizationCategories[0];
  const update = (patch) => onChange((current) => normalizeProfile({ ...current, ...patch }));
  const reset = () => update({ ...defaultProfile, name: profile.name });
  const downloadPortrait = () => {
    const canvas = sceneRef.current?.renderer.domElement;
    if (!canvas) return notify('El visor 3D todavía se está preparando.', 'warning');
    const link = document.createElement('a');
    link.download = `${profile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-avatar.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  const shareAvatar = async () => {
    const url = new URL(window.location.href);
    url.hash = `avatar=${encodeURIComponent(JSON.stringify(profile))}`;
    try {
      await navigator.clipboard.writeText(url.toString());
      notify('Enlace del personaje copiado. Al abrirlo se cargará este diseño.');
    } catch {
      window.prompt('Copia este enlace para compartir tu personaje:', url.toString());
    }
  };

  return <div className="profile-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="profile-dialog profile-dialog-3d" role="dialog" aria-modal="true" aria-labelledby="profile-title">
      <form className="avatar-profile-form" onSubmit={onSave}>
      <header className="avatar-builder-header"><div><p className="eyebrow">TU PERSONAJE, A TU MANERA</p><h2 id="profile-title">Creador de avatar</h2></div><label className="avatar-name-field" htmlFor="profile-name"><span>Nombre</span><input id="profile-name" value={profile.name} maxLength={24} autoComplete="nickname" required onChange={(event) => update({ name: event.target.value })} /></label><button className="profile-close" type="button" aria-label="Cerrar perfil" onClick={onClose}><Icon name="close" size={19} /></button></header>
      <div className="avatar-builder-form">
        <nav className="avatar-category-list" aria-label="Categorías de personalización">{customizationCategories.map((item) => <button key={item.id} type="button" className={`avatar-category-button ${categoryId === item.id ? 'avatar-category-active' : ''}`} aria-pressed={categoryId === item.id} onClick={() => setCategoryId(item.id)}><span>{item.icon}</span><small>{item.label}</small></button>)}</nav>
        <section className="avatar-preview-column">
          <div className="avatar-preview-card"><div className="avatar-preview-label"><span><i /> VISTA PREVIA EN VIVO</span><button type="button" onClick={() => sceneRef.current?.resetRotation()} aria-label="Volver a la vista frontal">⟳</button></div><React.Suspense fallback={<div className="avatar-scene-fallback"><span>🌟</span><strong>Preparando tu avatar…</strong></div>}><Avatar3D profile={profile} pose={pose} sceneRef={sceneRef} /></React.Suspense><div className="avatar-zoom-controls"><button type="button" onClick={() => sceneRef.current?.zoom(-0.45)} aria-label="Acercar personaje">+</button><button type="button" onClick={() => sceneRef.current?.zoom(0.45)} aria-label="Alejar personaje">−</button><span>arrastra para girar 360°</span></div></div>
          <div className="avatar-pose-row"><span>ANIMACIÓN</span>{[['idle', 'Quieto'], ['wave', 'Saludar'], ['walk', 'Caminar'], ['dance', 'Bailar']].map(([value, label]) => <button key={value} type="button" className={pose === value ? 'avatar-pose-active' : ''} aria-pressed={pose === value} onClick={() => setPose(value)}>{label}</button>)}</div>
          <div className="avatar-share-row"><button type="button" onClick={downloadPortrait}>↓ Descargar imagen</button><button type="button" onClick={shareAvatar}>↗ Compartir diseño</button></div>
        </section>
        <section className="avatar-options-panel"><div className="avatar-options-heading"><div><p className="eyebrow">PERSONALIZA</p><h3>{category.label}</h3></div><span>Vista instantánea</span></div>
          <div className="avatar-groups-scroll">{category.groups.map((group) => <ProfileOptionGroup key={group.key} group={group} profile={profile} onSelect={update} />)}</div>
          <div className="saved-look-section"><div className="saved-look-heading"><strong>Mis diseños guardados</strong><button type="button" onClick={() => onSaveLook(profile)}>＋ Guardar este look</button></div>{savedLooks.length ? <div className="saved-look-list">{savedLooks.map((look) => <div className="saved-look-chip" key={look.id}><button type="button" onClick={() => onLoadLook(look.profile)}><span style={{ '--saved-color': look.profile.color }} />{look.profile.name} · {outfitOptions.find((item) => item.id === look.profile.outfit)?.label}</button><button type="button" aria-label={`Eliminar diseño de ${look.profile.name}`} onClick={() => onDeleteLook(look.id)}>×</button></div>)}</div> : <p>Aquí aparecerán tus conjuntos favoritos.</p>}</div>
        </section>
        <footer className="avatar-builder-footer"><span>Las modificaciones se guardan en este dispositivo.</span><div><button className="button button-outline" type="button" onClick={reset}>Reiniciar</button><button className="button button-outline" type="button" onClick={() => update(randomizeProfile(profile))}>Sorpréndeme ✨</button><button className="button button-primary" type="submit">Guardar personaje</button></div></footer>
      </div>
      </form>
    </section>
  </div>;
}

function Sidebar({ view, setView, open, onClose, completed, streak }) {
  return <>
    {open && <button className="mobile-scrim" aria-label="Cerrar menú" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <a className="brand" href="#inicio" onClick={(event) => { event.preventDefault(); setView('inicio'); onClose(); }}>
        <span className="brand-mark"><span>∫</span></span>
        <span><strong>deriva</strong><small>APRENDE CÁLCULO</small></span>
      </a>
      <div className="sidebar-label">TU ESPACIO</div>
      <nav className="side-nav" aria-label="Navegación principal">
        {navigation.map((item) => <button key={item.id} className={`nav-item ${view === item.id ? 'nav-item-active' : ''}`} onClick={() => { setView(item.id); onClose(); }}>
          <Icon name={item.icon} size={19} /><span>{item.label}</span>{item.id === 'progreso' && completed > 0 && <span className="nav-count">{completed}</span>}
        </button>)}
      </nav>
      <div className="sidebar-rule" />
      <div className="sidebar-label">TU APRENDIZAJE</div>
      <div className="sidebar-mini-progress">
        <div className="mini-progress-copy"><span>Curso completo</span><strong>{completed}<small> / 84</small></strong></div>
        <ProgressBar value={completed / sessions.length} dark />
        <button onClick={() => { setView('ruta'); onClose(); }}>Ver mi ruta <Icon name="arrow" size={14} /></button>
      </div>
      <div className="sidebar-bottom">
        <div className="streak-pill"><Icon name="flame" size={18} /><span><strong>{streak} días</strong><small>racha de estudio</small></span></div>
        <div className="sidebar-tip"><Icon name="spark" size={16} /><p>Un paso a la vez.<br /><strong>Tu constancia suma.</strong></p></div>
      </div>
    </aside>
  </>;
}

function Topbar({ title, subtitle, onMenu, onCalendar, profile, onProfile, focusRemaining, focusRunning, focusGoalHours, onToggleFocusTimer }) {
  return <header className="topbar">
    <button className="icon-button menu-button" aria-label="Abrir menú" onClick={onMenu}><Icon name="menu" /></button>
    <div className="topbar-title"><span>{subtitle}</span><strong>{title}</strong></div>
    <div className="topbar-actions">
      <button className={`topbar-focus-timer ${focusRunning ? 'topbar-focus-timer-running' : ''}`} type="button" onClick={onToggleFocusTimer}><Icon name="clock" size={16} /><span>{focusRunning || focusRemaining > 0 ? formatTimer(focusRemaining) : `Estudiar ${focusGoalHours} h`}</span></button>
      <button className="topbar-reminder" onClick={onCalendar}><Icon name="bell" size={17} /><span>Organiza tu estudio</span></button>
      <button className="profile-trigger" type="button" aria-label={`Personalizar perfil de ${profile.name}`} onClick={onProfile}><CharacterAvatar profile={profile} /><span>{profile.name}</span></button>
    </div>
  </header>;
}

function Dashboard({ progress, streak, currentSession, readyExam, onStart, onStartExam, onNavigate, profile }) {
  const completed = getCompletedCount(progress);
  const percentage = Math.round(completed / sessions.length * 100);
  const activeLevel = currentSession ? levels[currentSession.level] : readyExam || levels[8];
  const today = new Date();
  const hour = today.getHours();
  const greeting = hour < 12 ? '¡Buenos días!' : hour < 19 ? '¡Buenas tardes!' : '¡Buenas noches!';
  const studyDays = progress.settings.studyDays || defaultStudyDays;
  const completedDaysThisWeek = (progress.activityDates || []).filter((key) => {
    const date = new Date(`${key}T12:00:00`);
    const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return date >= monday && date <= today;
  }).length;

  return <div className="page dashboard-page">
    <div className="welcome-row"><div><p className="eyebrow">TU RINCÓN DE APRENDIZAJE</p><h1>{greeting} <span className="wave">✳</span></h1><p className="muted">Cada concepto que dominas te acerca más al cálculo, {profile.name}.</p></div><div className="date-chip"><Icon name="calendar" size={16} />{new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(today)}</div></div>

    <section className="hero-card">
      <div className="hero-content"><div className="hero-tag"><Icon name="spark" size={14} /> TU CAMINO, A TU RITMO</div><h2>El cálculo se aprende<br />paso a <em>paso.</em></h2><p>No se trata de avanzar rápido, sino de construir una base sólida para entender cada tema que viene después.</p><button className="button button-white" onClick={() => currentSession && onStart(currentSession)}>{currentSession ? <>Continuar aprendiendo <Icon name="arrow" size={17} /></> : <>Ver mi recorrido <Icon name="arrow" size={17} /></>}</button></div>
      <div className="hero-art" aria-hidden="true"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-graph"><span>y</span><svg viewBox="0 0 250 190"><path d="M16 157 C52 154 52 128 86 119 C119 110 128 45 169 44 C198 43 198 88 232 88" /></svg><i className="graph-point point-one" /><i className="graph-point point-two" /></div><div className="math-note note-top">f′(x)</div><div className="math-note note-bottom">lim<small>x → a</small></div><div className="art-dot dot-one" /><div className="art-dot dot-two" /></div>
      <div className="hero-progress"><div><span>Tu avance en la ruta</span><strong>{completed}<small> / 84 sesiones</small></strong></div><div className="hero-progress-bar"><span style={{ width: `${percentage}%` }} /></div><span className="hero-percent">{percentage}%</span></div>
    </section>

    <div className="stats-row">
      <StatCard icon="flame" iconClass="stat-orange" label="Racha actual" value={`${streak} días`} note={streak ? '¡Sigue así, vas genial!' : 'Hoy puede ser el día 1'} />
      <StatCard icon="target" iconClass="stat-lilac" label="Sesiones completadas" value={`${completed} / 84`} note="El dominio llega con práctica" />
      <StatCard icon="clock" iconClass="stat-teal" label="Tu meta semanal" value={`${completedDaysThisWeek} / ${studyDays.length} días`} note={`${progress.settings.hoursPerDay} h por día de estudio`} />
    </div>

    <div className="dashboard-grid">
      <section className="panel next-session-panel">
        <div className="section-heading"><div><p className="eyebrow">SIGUIENTE EN TU RUTA</p><h3>{currentSession ? currentSession.title : readyExam ? `Examen · ${readyExam.short}` : '¡Ruta completada!'}</h3></div><span className="session-number">{currentSession ? `SESIÓN ${String(currentSession.number).padStart(2, '0')}` : readyExam ? <Icon name="target" /> : <Icon name="checkCircle" />}</span></div>
        {currentSession ? <><div className="next-level"><span className="level-dot" />{activeLevel.short}<span className="dot-separator">·</span> Aproximadamente 2 horas</div><p className="next-objective">{currentSession.objective}</p><div className="study-blocks-mini"><span><b>40</b> min · Entiende</span><span><b>50</b> min · Practica</span><span><b>30</b> min · Corrige</span></div><button className="button button-primary" onClick={() => onStart(currentSession)}>Empezar sesión <Icon name="arrow" size={16} /></button></> : readyExam ? <><div className="next-level"><span className={`level-dot level-dot-${readyExam.id}`} />{readyExam.short}<span className="dot-separator">·</span> Último paso antes de avanzar</div><p className="next-objective">Terminaste las sesiones de este nivel. Demuestra lo que aprendiste con 10 preguntas; necesitas 8 correctas para continuar.</p><button className="button button-primary" onClick={() => onStartExam(readyExam)}>Presentar examen <Icon name="arrow" size={16} /></button></> : <p className="next-objective">Has completado los temas y exámenes del curso. ¡Felicidades!</p>}
      </section>
      <section className="panel streak-panel">
        <div className="section-heading"><div><p className="eyebrow">HÁBITO DE ESTUDIO</p><h3>Tu semana</h3></div><span className="streak-icon"><Icon name="flame" size={19} /></span></div>
        <p className="muted small-copy">{completedDaysThisWeek} de {studyDays.length} días de estudio completados</p>
        <div className="week-dots">{['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((day, index) => {
          const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
          date.setDate(date.getDate() - ((date.getDay() + 6) % 7) + index);
          const key = toDateKey(date);
          const todayIndex = (date.getDay());
          const isDone = (progress.activityDates || []).includes(key);
          const isScheduled = studyDays.includes(todayIndex);
          return <div className="week-day" key={day}><span>{day}</span><i className={`${isDone ? 'day-done' : ''} ${!isScheduled ? 'day-rest' : ''} ${key === toDateKey(today) ? 'day-today' : ''}`}>{isDone ? <Icon name="check" size={14} /> : !isScheduled ? <span className="rest-dot">·</span> : ''}</i></div>;
        })}</div>
        <button className="text-button" onClick={() => onNavigate('calendario')}>Ver calendario <Icon name="arrow" size={14} /></button>
      </section>
    </div>

    <section className="bottom-grid">
      <div className="panel route-preview">
        <div className="section-heading"><div><p className="eyebrow">TU RECORRIDO</p><h3>Del primer número a la derivada</h3></div><button className="text-button" onClick={() => onNavigate('ruta')}>Ver toda la ruta <Icon name="arrow" size={14} /></button></div>
        <div className="level-preview-list">{levels.slice(0, 5).map((level) => {
          const result = getLevelProgress(level, sessions, progress);
          return <div className="level-preview" key={level.id}><span className={`level-number level-color-${level.id}`}>{String(level.id).padStart(2, '0')}</span><div className="level-preview-main"><div><strong>{level.title}</strong><small>{level.duration}</small></div><ProgressBar value={result.ratio} /></div><span className="level-fraction">{result.completed}/{result.total}</span></div>;
        })}</div>
      </div>
      <div className="weekly-plan-card"><div className="plan-card-icon"><Icon name="book" size={21} /></div><p className="eyebrow">UNA RUTA DE 14 SEMANAS</p><h3>Aprende con<br />buenos cimientos.</h3><p>Avanza a tu ritmo. Cada semana tiene una meta y cada sesión, una práctica para comprobar lo aprendido.</p><button className="text-button" onClick={() => onNavigate('ruta')}>Explorar el plan <Icon name="arrow" size={14} /></button><div className="plan-curve" aria-hidden="true">∫</div></div>
    </section>
    <footer className="page-footer">Una herramienta de estudio independiente · El dominio se construye con práctica constante.</footer>
  </div>;
}

function StatCard({ icon, iconClass, label, value, note }) {
  return <div className="stat-card"><span className={`stat-icon ${iconClass}`}><Icon name={icon} size={19} /></span><div className="stat-main"><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>;
}

function RouteView({ progress, currentSession, onStart, onStartExam }) {
  const readyExam = levels.find((level) => getLevelExamStatus(level, sessions, progress) === 'available');
  const [expanded, setExpanded] = useState(currentSession?.level ?? readyExam?.id ?? 0);
  useEffect(() => { if (currentSession) setExpanded(currentSession.level); }, [currentSession?.level]);
  const completed = getCompletedCount(progress);

  return <div className="page route-page">
    <PageIntro eyebrow="EL MAPA COMPLETO" title="Tu ruta de aprendizaje" description="Empieza por los fundamentos y avanza solo cuando puedas resolver ejercicios por tu cuenta. Sin atajos, con confianza." />
    <div className="route-rule"><span className="route-rule-icon"><Icon name="target" size={19} /></span><div><strong>Avanza cuando domines el nivel</strong><p>Aprueba cada práctica con 8/10 y corrige tus errores. Al terminar las sesiones del nivel, resuelve su examen final con 8/10 para desbloquear el tema siguiente.</p></div><span className="route-count">{completed} <small>/ 84</small></span></div>
    <div className="route-level-list">{levels.map((level) => {
      const result = getLevelProgress(level, sessions, progress);
      const levelSessions = sessions.filter((session) => session.level === level.id);
      const firstStatus = getSessionStatus(levelSessions[0], sessions, progress);
      const locked = firstStatus === 'locked';
      const examStatus = getLevelExamStatus(level, sessions, progress);
      const isExpanded = expanded === level.id;
      return <section className={`route-level-card ${locked ? 'route-level-locked' : ''}`} key={level.id}>
        <button className="route-level-header" onClick={() => !locked && setExpanded(isExpanded ? -1 : level.id)} aria-expanded={isExpanded}>
          <span className={`level-number level-color-${level.id}`}>{String(level.id).padStart(2, '0')}</span><div className="route-level-main"><div className="route-title-row"><div><span className="eyebrow">{level.eyebrow}</span><h3>{level.title}</h3></div>{locked ? <span className="locked-pill"><Icon name="lock" size={13} /> Bloqueado</span> : examStatus === 'passed' ? <span className="mastered-pill"><Icon name="checkCircle" size={14} /> Aprobado</span> : result.completed === result.total ? <span className="exam-pending-pill">Examen pendiente</span> : <span className="level-duration">{level.duration}</span>}</div><p>{level.description}</p><div className="route-level-progress"><ProgressBar value={result.ratio} /><span>{result.completed} / {result.total} sesiones</span></div></div><span className={`route-chevron ${isExpanded ? 'route-chevron-open' : ''}`}><Icon name="chevron" /></span>
        </button>
        {isExpanded && !locked && <div className="session-list">{levelSessions.map((session, sessionIndex) => {
          const status = getSessionStatus(session, sessions, progress);
          const saved = progress.sessions?.[session.id];
          return <div className={`session-row session-${status}`} key={session.id}><span className="session-row-icon">{status === 'completed' ? <Icon name="checkCircle" size={18} /> : status === 'locked' ? <Icon name="lock" size={17} /> : <span>{String(sessionIndex + 1).padStart(2, '0')}</span>}</span><div className="session-row-text"><strong>{session.title}</strong><small>Sesión {String(session.number).padStart(2, '0')} · {saved?.completed ? 'Completada' : status === 'available' ? 'Lista para comenzar' : 'Completa la anterior para desbloquear'}</small></div>{status === 'available' && <button className="session-open-button" onClick={() => onStart(session)}>Empezar <Icon name="arrow" size={15} /></button>}{status === 'completed' && <span className="session-done-label">Dominada</span>}</div>;
        })}{examStatus === 'available' && <div className="level-exam-card"><span className="level-exam-icon">✦</span><div><strong>Examen de dominio</strong><small>10 preguntas · necesitas 8 correctas para desbloquear el siguiente tema.</small></div><button className="button button-primary" onClick={() => onStartExam(level)}>Presentar examen <Icon name="arrow" size={14} /></button></div>}{examStatus === 'passed' && <div className="level-exam-passed"><Icon name="checkCircle" size={18} /><span>¡Tema dominado! Examen: <strong>{progress.levelExams?.[level.id]?.score}/10</strong>. El siguiente nivel está desbloqueado.</span></div>}</div>}
      </section>;
    })}</div>
    <section className="weekly-table-wrap"><div className="section-heading"><div><p className="eyebrow">PLAN ORIENTATIVO</p><h3>Un curso en 14 semanas</h3></div><span className="table-note">2 h al día · 6 días a la semana</span></div><div className="weekly-table">{weeklyPlan.map(([week, theme]) => <div key={week} className="weekly-row"><span>Semana {week}</span><strong>{theme}</strong></div>)}</div><p className="table-footnote">La duración es una referencia, no una fecha límite. Si un tema necesita más práctica, quédate en él: aprender con solidez es más importante que cumplir el calendario.</p></section>
  </div>;
}

function PageIntro({ eyebrow, title, description, children }) {
  return <div className="page-intro"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">{description}</p></div>{children}</div>;
}

function CalendarView({ progress, updateProgress, notify, onStartFocus, focusRemaining, focusRunning }) {
  const [shownMonth, setShownMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const settings = progress.settings;
  const year = shownMonth.getFullYear();
  const month = shownMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const monthDays = new Date(year, month + 1, 0).getDate();
  const todayKey = toDateKey(new Date());
  const studyDates = new Set(progress.activityDates || []);
  const startDate = new Date(`${settings.startDate || todayKey}T12:00:00`);
  const calendarCells = [...Array(firstDay).fill(null), ...Array.from({ length: monthDays }, (_, index) => index + 1)];
  while (calendarCells.length % 7) calendarCells.push(null);
  const scheduledForMonth = calendarCells.filter((day) => {
    if (!day) return false;
    const date = new Date(year, month, day);
    return date >= startDate && settings.studyDays.includes(date.getDay());
  }).length;
  const studiedForMonth = calendarCells.filter((day) => day && studyDates.has(toDateKey(new Date(year, month, day)))).length;

  const changeSettings = (patch) => updateProgress((value) => ({ ...value, settings: { ...value.settings, ...patch } }));
  const toggleStudyDay = (day) => {
    const selected = settings.studyDays.includes(day) ? settings.studyDays.filter((item) => item !== day) : [...settings.studyDays, day].sort((a, b) => a - b);
    if (selected.length) changeSettings({ studyDays: selected });
  };
  const requestNotifications = async () => {
    if (!('Notification' in window)) {
      notify('Este navegador no permite notificaciones web. Puedes usar el calendario para mantener tu rutina.', 'warning');
      return;
    }
    const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
    if (permission === 'granted') {
      changeSettings({ notifications: true });
      notify('Recordatorios activados. Recibirás el aviso a la hora elegida mientras Deriva esté abierto.', 'success');
    } else {
      changeSettings({ notifications: false });
      notify('No se autorizó el permiso. Puedes activarlo después en los ajustes del navegador.', 'warning');
    }
  };

  return <div className="page calendar-page">
    <PageIntro eyebrow="CONSTRUYE TU HÁBITO" title="Hazle espacio al cálculo." description="Elige cuánto tiempo quieres dedicar y organiza tus días. Tu calendario se adapta a ti, no al revés."><span className="calendar-goal-chip"><Icon name="clock" size={16} />{settings.hoursPerDay} h · {settings.studyDays.length} días/semana</span></PageIntro>
    <div className="calendar-layout">
      <section className="panel calendar-panel">
        <div className="calendar-heading"><div><p className="eyebrow">TU PLAN DE ESTUDIO</p><h2>{new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' }).format(shownMonth)}</h2></div><div className="month-controls"><button className="icon-button" aria-label="Mes anterior" onClick={() => setShownMonth(new Date(year, month - 1, 1))}><Icon name="back" size={17} /></button><button className="icon-button" aria-label="Mes siguiente" onClick={() => setShownMonth(new Date(year, month + 1, 1))}><Icon name="chevron" size={17} /></button></div></div>
        <div className="calendar-grid calendar-weekdays">{['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((day) => <span key={day}>{day}</span>)}</div>
        <div className="calendar-grid calendar-days">{calendarCells.map((day, index) => {
          if (!day) return <span className="calendar-empty" key={`empty-${index}`} />;
          const date = new Date(year, month, day);
          const key = toDateKey(date);
          const isStudyDay = date >= startDate && settings.studyDays.includes(date.getDay());
          const isDone = studyDates.has(key);
          const isRest = !isStudyDay;
          return <div key={key} className={`calendar-date ${isStudyDay ? 'calendar-study' : 'calendar-rest'} ${isDone ? 'calendar-done' : ''} ${key === todayKey ? 'calendar-today' : ''} ${date < startDate ? 'calendar-past' : ''}`}><span>{day}</span>{isDone ? <Icon name="check" size={13} /> : isStudyDay ? <i /> : null}</div>;
        })}</div>
        <div className="calendar-legend"><span><i className="legend-study" />Estudio planeado</span><span><i className="legend-done"><Icon name="check" size={11} /></i>Sesión completada</span><span><i className="legend-rest" />Descanso</span></div>
        <div className="calendar-month-summary"><div><strong>{studiedForMonth}</strong><span>sesiones terminadas</span></div><span className="summary-divider" /><div><strong>{scheduledForMonth}</strong><span>días planeados</span></div><span className="summary-note">Una sesión cuenta cuando completas sus tres pasos.</span></div>
      </section>
      <aside className="calendar-side">
        <section className="panel schedule-panel"><div className="section-heading"><div><p className="eyebrow">TU RUTINA</p><h3>Personaliza el plan</h3></div><span className="settings-icon"><Icon name="sun" size={18} /></span></div>
          <label className="form-label" htmlFor="hours-per-day">Tiempo que quieres dedicar al día</label><div className="hours-control"><input id="hours-per-day" type="number" min="0.5" max="8" step="0.5" value={settings.hoursPerDay} onChange={(event) => changeSettings({ hoursPerDay: Math.min(8, Math.max(0.5, Number(event.target.value) || 0.5)) })} /><span>horas por día</span></div><p className="field-help">Tu meta semanal: <strong>{settings.hoursPerDay * settings.studyDays.length} horas</strong>. La sesión guía propone 40 min de teoría, 50 de práctica y 30 de corrección.</p>
          <button className="button button-primary focus-start-button" type="button" onClick={onStartFocus}><Icon name="clock" size={16} />{focusRunning ? `Cronómetro activo · ${formatTimer(focusRemaining)}` : focusRemaining ? `Reanudar · ${formatTimer(focusRemaining)}` : `Comenzar mis ${settings.hoursPerDay} h de estudio`}</button>
          <label className="form-label days-label">¿Qué días quieres estudiar?</label><div className="day-picker">{fullDayLabels.map((label, day) => <button key={day} className={settings.studyDays.includes(day) ? 'day-selected' : ''} onClick={() => toggleStudyDay(day)} title={label}>{dayLabels[day]}</button>)}</div><div className="rest-hint"><Icon name="spark" size={14} />Después de seis días de estudio, reserva un día para descansar.</div>
          <label className="form-label reminder-label" htmlFor="reminder-time">Hora del recordatorio</label><div className="reminder-input-row"><input id="reminder-time" type="time" value={settings.reminderTime} onChange={(event) => changeSettings({ reminderTime: event.target.value })} /><button className={`button ${settings.notifications ? 'button-soft' : 'button-outline'}`} onClick={requestNotifications}><Icon name="bell" size={16} />{settings.notifications ? 'Avisos activos' : 'Activar avisos'}</button></div><p className="notification-note">El navegador debe permitir las notificaciones y la página debe permanecer abierta a la hora elegida. No se envían avisos cuando el sitio está cerrado.</p>
        </section>
        <div className="plan-note-card"><span><Icon name="book" size={18} /></span><div><strong>La constancia, no la prisa</strong><p>El curso estima 14 semanas a 2 horas al día y 6 días por semana. Si necesitas más tiempo, tu ruta espera.</p></div></div>
      </aside>
    </div>
  </div>;
}

function ProgressView({ progress, streak, onNavigate }) {
  const completed = getCompletedCount(progress);
  const notes = Object.entries(progress.sessions || {}).filter(([, value]) => value.completed && value.reflection).sort((a, b) => b[1].completedAt?.localeCompare(a[1].completedAt || '') || 0);
  const percentage = Math.round(completed / sessions.length * 100);
  const masteredLevels = levels.filter((level) => getLevelExamStatus(level, sessions, progress) === 'passed').length;
  return <div className="page progress-page">
    <PageIntro eyebrow="CADA PASO CUENTA" title="Mira todo lo que has logrado." description="Tu progreso no es una carrera. Aquí puedes reconocer lo que ya dominas y encontrar en qué enfocarte después."><button className="button button-primary" onClick={() => onNavigate('ruta')}>Seguir mi ruta <Icon name="arrow" size={16} /></button></PageIntro>
    <section className="progress-overview-card"><div className="progress-overview-copy"><span className="eyebrow">TU CAMINO HASTA AHORA</span><h2>{percentage === 100 ? '¡Lo lograste!' : `${percentage}% del camino recorrido`}</h2><p>{completed === 0 ? 'Tu primer día de estudio puede ser hoy.' : `Has completado ${completed} de las 84 sesiones. Sigue construyendo sobre lo que ya aprendiste.`}</p><ProgressBar value={completed / sessions.length} dark /><span className="progress-counter">{completed} / 84 sesiones</span></div><div className="progress-big-number">{String(percentage).padStart(2, '0')}<small>%</small></div></section>
    <div className="stats-row progress-stats"><StatCard icon="flame" iconClass="stat-orange" label="Racha de estudio" value={`${streak} días`} note="Descansa en los días que no programas" /><StatCard icon="checkCircle" iconClass="stat-teal" label="Niveles dominados" value={`${masteredLevels} / ${levels.length}`} note="Los niveles se abren en orden" /><StatCard icon="target" iconClass="stat-lilac" label="Prácticas aprobadas" value={completed.toString()} note="Cada sesión requiere 8/10 y corrección" /></div>
    <section className="panel progress-levels-panel"><div className="section-heading"><div><p className="eyebrow">TU DOMINIO POR TEMA</p><h3>Progreso por nivel</h3></div><span className="level-duration">{levels.length} etapas</span></div><div className="progress-level-list">{levels.map((level) => {
      const result = getLevelProgress(level, sessions, progress);
      const locked = getSessionStatus(sessions.find((session) => session.level === level.id), sessions, progress) === 'locked';
      const examStatus = getLevelExamStatus(level, sessions, progress);
      return <div className={`progress-level-row ${locked ? 'progress-level-row-locked' : ''}`} key={level.id}><span className={`level-number level-color-${level.id}`}>{String(level.id).padStart(2, '0')}</span><div className="progress-level-text"><strong>{level.title}</strong><ProgressBar value={result.ratio} /></div><span className="progress-level-count">{locked ? 'Bloqueado' : examStatus === 'passed' ? 'Aprobado' : result.completed === result.total ? 'Examen pendiente' : `${result.completed} / ${result.total}`}</span></div>;
    })}</div></section>
    <section className="panel journal-panel"><div className="section-heading"><div><p className="eyebrow">APRENDE DE TUS ERRORES</p><h3>Mi cuaderno de reflexión</h3></div><span className="journal-count">{notes.length} notas</span></div>{notes.length ? <div className="journal-list">{notes.slice(0, 8).map(([id, entry]) => {
      const session = sessions.find((item) => item.id === id);
      return <article className="journal-entry" key={id}><span className="journal-date">{entry.completedAt ? new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' }).format(new Date(`${entry.completedAt}T12:00:00`)) : '—'}</span><div><strong>{session?.title || 'Sesión'}</strong><p>{entry.reflection}</p></div></article>;
    })}</div> : <div className="empty-journal"><span><Icon name="book" size={20} /></span><p>Cuando completes una sesión, guarda aquí la regla que recordarás o el error que corregiste.</p></div>}</section>
    <footer className="page-footer">Los datos de estudio se guardan en este navegador. No se envían a ningún servidor.</footer>
  </div>;
}

function SessionWorkspace({ session, level, savedSession, onSave, onFinish, onClose, focusRemaining, focusRunning, onToggleFocusTimer, progress, updateProgress }) {
  const questions = useMemo(() => makeExercises(level.id, session.number), [level.id, session.number]);
  const [study, setStudy] = useState(() => ({
    phase: 0,
    answers: Array(questions.length).fill(''),
    submitted: false,
    score: null,
    bestScore: 0,
    corrections: {},
    correctionsChecked: false,
    correctionsDone: false,
    reflection: '',
    elapsed: [0, 0, 0],
    ...savedSession,
  }));
  const [answerError, setAnswerError] = useState('');
  const [correctionError, setCorrectionError] = useState('');
  const phaseLabels = ['Entiende', 'Practica', 'Corrige'];
  const activeQuestions = study.score >= 8 ? questions.map((item, index) => ({ ...item, index })).filter((_, index) => !answersMatch(study.answers[index], questions[index].answer)) : [];

  useEffect(() => { onSave(session.id, study); }, [session.id, study]);

  const phase = study.phase || 0;
  const store = (patch) => setStudy((value) => ({ ...value, ...patch }));
  const changeAnswer = (index, value) => store({ answers: study.answers.map((answer, answerIndex) => answerIndex === index ? value : answer) });
  const submitPractice = (event) => {
    event.preventDefault();
    if (study.answers.some((answer) => !String(answer).trim())) {
      setAnswerError('Completa los 10 ejercicios antes de corregir. Inténtalos sin mirar ejemplos.');
      return;
    }
    const score = questions.reduce((total, item, index) => total + (answersMatch(study.answers[index], item.answer) ? 1 : 0), 0);
    store({ submitted: true, score, bestScore: Math.max(study.bestScore || 0, score), correctionsChecked: false, correctionsDone: false });
    setAnswerError('');
  };
  const retryPractice = () => {
    store({ answers: Array(questions.length).fill(''), submitted: false, score: null, corrections: {}, correctionsChecked: false, correctionsDone: false });
    setAnswerError('');
  };
  const submitCorrections = (event) => {
    event.preventDefault();
    const missed = questions.map((item, index) => ({ ...item, index })).filter((item) => !answersMatch(study.answers[item.index], item.answer));
    if (missed.some((item) => !String(study.corrections?.[item.index] ?? '').trim())) {
      setCorrectionError('Anota la corrección de cada ejercicio que te salió mal.');
      return;
    }
    const allCorrect = missed.every((item) => answersMatch(study.corrections[item.index], item.answer));
    store({ correctionsChecked: true, correctionsDone: allCorrect });
    setCorrectionError(allCorrect ? '' : 'Revisa la corrección de nuevo. Ya puedes ver el procedimiento correcto y volver a intentarlo.');
  };
  const finishTheory = () => {
    store({ theoryDone: true, phase: 1 });
  };
  const finishPractice = () => {
    if (study.bestScore < 8 || !study.correctionsDone && activeQuestions.length > 0) return;
    store({ practiceDone: true, phase: 2 });
  };
  const finishStudy = (event) => {
    event.preventDefault();
    if (study.reflection.trim().length < 12) {
      setAnswerError('Escribe al menos una frase corta para registrar lo que aprendiste.');
      return;
    }
    onFinish(session.id, { ...study, completed: true, completedAt: toDateKey(new Date()) });
  };

  if (savedSession?.completed) {
    return <div className="workspace-backdrop"><div className="session-workspace completed-workspace"><button className="workspace-close" aria-label="Cerrar sesión" onClick={onClose}><Icon name="close" /></button><div className="completion-burst"><Icon name="checkCircle" size={36} /></div><p className="eyebrow">SESIÓN DOMINADA</p><h2>¡Buen trabajo!</h2><p className="completed-summary">Terminaste <strong>{session.title}</strong> y guardaste tu reflexión. Sigue avanzando en orden: la próxima sesión ya estará lista.</p><div className="completed-score"><span>Práctica</span><strong>{savedSession.score ?? savedSession.bestScore}/10</strong></div><button className="button button-primary" onClick={onClose}>Volver a mi ruta <Icon name="arrow" size={16} /></button></div></div>;
  }

  return <div className="workspace-backdrop" role="presentation">
    <section className="session-workspace" role="dialog" aria-modal="true" aria-labelledby="workspace-title">
      <header className="workspace-header"><button className="workspace-back" onClick={onClose}><Icon name="back" size={17} /><span>Volver a mi ruta</span></button><span className="workspace-course">{level.short} <i>·</i> Sesión {String(session.number).padStart(2, '0')} de 84</span><button className="workspace-close" aria-label="Cerrar sesión" onClick={onClose}><Icon name="close" /></button></header>
      <div className="workspace-progress-steps">{phaseLabels.map((label, index) => <div className={`workspace-step ${phase === index ? 'workspace-step-active' : ''} ${phase > index ? 'workspace-step-done' : ''}`} key={label}><span>{phase > index ? <Icon name="check" size={14} /> : `0${index + 1}`}</span><div><strong>{label}</strong><small>{[40, 50, 30][index]} minutos</small></div>{index < 2 && <i />}</div>)}</div>
      <div className="workspace-body">
        <main className="workspace-main">
          <div className="workspace-eyebrow"><span className={`level-dot level-dot-${level.id}`} />{level.eyebrow}</div><h1 id="workspace-title">{session.title}</h1><p className="workspace-objective">{session.objective}</p>
          <div className="focus-timer"><div><span className="eyebrow">TIEMPO DE ESTUDIO · META DIARIA</span><strong>{formatTimer(focusRemaining)}</strong><small>{focusRunning ? 'Tu cronómetro de estudio está en marcha.' : focusRemaining === 0 ? 'Terminó tu tiempo de estudio.' : 'El cronómetro está pausado.'}</small></div><div className="timer-controls"><button className={`timer-play ${focusRunning ? 'timer-running' : ''}`} type="button" onClick={onToggleFocusTimer} aria-label={focusRunning ? 'Pausar cronómetro de estudio' : 'Reanudar cronómetro de estudio'}><Icon name={focusRunning ? 'clock' : 'play'} size={18} /></button><span>{focusRunning ? 'En curso' : 'Reanudar'}</span></div></div>

          {phase === 0 && <section className="lesson-phase"><div className="phase-title"><span className="phase-badge">01</span><div><p className="eyebrow">ENTIENDE · 40 MIN</p><h2>Primero, construye la idea</h2></div></div><div className="lesson-explanation"><p>{session.explanation}</p><div className="formula-box"><span>IDEA CLAVE</span><strong>{level.formula}</strong></div><InteractiveExplorer /><div className="objective-box"><Icon name="target" size={18} /><p><strong>Al final de esta sesión:</strong> {session.objective}</p></div></div><div className="video-recommendations"><div className="video-heading"><Icon name="video" size={17} /><strong>Explora otra explicación</strong></div>{getVideoLinks(session).map((link) => {
            const videoKey = `${session.id}:${link.id}`;
            const seen = Boolean(progress.videoSeen?.[videoKey]);
            return <div className="video-recommendation-row" key={link.label}><a href={link.href} target="_blank" rel="noreferrer"><span>{link.label}</span><Icon name="arrow" size={15} /></a><button className={seen ? 'video-seen-button video-seen-button-active' : 'video-seen-button'} type="button" aria-pressed={seen} onClick={() => updateProgress((current) => ({ ...current, videoSeen: { ...current.videoSeen, [videoKey]: !seen } }))}>{seen ? 'Visto ✓' : 'Marcar visto'}</button></div>;
          })}</div><div className="phase-action"><p>Escribe las ideas principales con tus propias palabras. Cuando termines tu bloque de teoría, continúa a la práctica.</p><button className="button button-primary" onClick={finishTheory}>Terminé la teoría <Icon name="arrow" size={16} /></button></div></section>}

          {phase === 1 && <section className="lesson-phase practice-phase"><div className="phase-title"><span className="phase-badge phase-badge-orange">02</span><div><p className="eyebrow">PRACTICA SIN AYUDA · 50 MIN</p><h2>Tu turno: 10 ejercicios</h2></div></div><p className="practice-intro">Intenta resolver cada problema en una hoja, sin consultar ejemplos ni soluciones. Escribe el resultado final; acepta decimales con punto o coma. Necesitas <strong>8 de 10</strong> para demostrar dominio, y después corregirás los errores.</p>
            <form onSubmit={submitPractice} noValidate><div className="exercise-list">{questions.map((item, index) => <div className={`exercise-item ${study.submitted ? answersMatch(study.answers[index], item.answer) ? 'exercise-correct' : 'exercise-incorrect' : ''}`} key={`${session.id}-${index}`}><span className="exercise-number">{String(index + 1).padStart(2, '0')}</span><label htmlFor={`answer-${index}`}>{item.prompt}</label><input id={`answer-${index}`} inputMode="decimal" autoComplete="off" placeholder="Tu respuesta" value={study.answers[index] || ''} disabled={study.submitted} onChange={(event) => changeAnswer(index, event.target.value)} />{study.submitted && <div className="answer-feedback">{answersMatch(study.answers[index], item.answer) ? <span className="feedback-right"><Icon name="checkCircle" size={15} /> Correcto</span> : <span className="feedback-wrong">Respuesta: {item.answer}</span>}<p>{item.solution}</p></div>}</div>)}</div>{answerError && <p className="form-error">{answerError}</p>}{!study.submitted && <button className="button button-primary submit-quiz" type="submit">Corregir mis 10 respuestas <Icon name="arrow" size={16} /></button>}</form>
            {study.submitted && <div className="quiz-result"><div className={`quiz-score ${study.score >= 8 ? 'score-pass' : 'score-retry'}`}><strong>{study.score}/10</strong><span>{study.score >= 8 ? '¡Base sólida!' : 'Aún necesitas practicar'}</span></div><div className="quiz-result-action">{study.score < 8 ? <><p>Repasa el tema, vuelve a intentarlo y no te apresures. Si no alcanzas 8, revisa la teoría antes de avanzar.</p><button className="button button-outline" type="button" onClick={retryPractice}>Intentar de nuevo</button></> : activeQuestions.length > 0 && !study.correctionsDone ? <div className="correction-box"><h3>Antes de avanzar, corrige tus errores</h3><p>Vuelve a resolverlos en tu cuaderno y escribe el resultado correcto. Las soluciones ya están disponibles para comparar tu procedimiento.</p><form onSubmit={submitCorrections}>{activeQuestions.map((item) => <div className="correction-input" key={item.index}><label htmlFor={`correction-${item.index}`}>Ejercicio {item.index + 1}: {item.prompt}</label><input id={`correction-${item.index}`} inputMode="decimal" value={study.corrections?.[item.index] || ''} onChange={(event) => store({ corrections: { ...study.corrections, [item.index]: event.target.value }, correctionsChecked: false })} placeholder="Resultado corregido" />{study.correctionsChecked && !answersMatch(study.corrections?.[item.index], item.answer) && <small className="feedback-wrong">Comprueba: {item.solution}</small>}</div>)}{correctionError && <p className="form-error">{correctionError}</p>}<button className="button button-outline" type="submit">Comprobar correcciones</button></form></div> : <div className="passed-note"><Icon name="checkCircle" size={18} /><span>Práctica dominada. Ya puedes pasar a registrar qué aprendiste.</span></div>}</div></div>}
            {study.bestScore >= 8 && study.submitted && study.score >= 8 && (activeQuestions.length === 0 || study.correctionsDone) && <div className="phase-action phase-action-end"><p>Has demostrado que puedes resolver los ejercicios y corregiste los errores que encontraste.</p><button className="button button-primary" onClick={finishPractice}>Terminé la práctica <Icon name="arrow" size={16} /></button></div>}
          </section>}

          {phase === 2 && <section className="lesson-phase reflection-phase"><div className="phase-title"><span className="phase-badge phase-badge-lilac">03</span><div><p className="eyebrow">CORRIGE Y REFLEXIONA · 30 MIN</p><h2>¿Qué te llevas de hoy?</h2></div></div><p className="reflection-intro">Revisa tus procedimientos y anota la regla que recordarás o el error que no quieres repetir. Esta nota quedará en tu cuaderno de progreso.</p><div className="reflection-prompt"><Icon name="spark" size={18} /><span>“El error que corregí fue… / La idea clave que me llevo es…”</span></div><form onSubmit={finishStudy}><label className="form-label" htmlFor="reflection">Tu nota de aprendizaje</label><textarea id="reflection" rows="5" maxLength={400} placeholder="Escribe una frase con tus propias palabras…" value={study.reflection || ''} onChange={(event) => store({ reflection: event.target.value })} /><div className="textarea-footer"><span>Mínimo 12 caracteres</span><span>{(study.reflection || '').length}/400</span></div>{answerError && <p className="form-error">{answerError}</p>}<div className="phase-action phase-action-end"><p>Sesión completa cuando terminaste la teoría, lograste 8/10 y corregiste tus errores.</p><button className="button button-primary" type="submit">Guardar y terminar sesión <Icon name="check" size={16} /></button></div></form></section>}
        </main>
        <aside className="workspace-aside"><div className="aside-card"><span className="aside-card-icon"><Icon name="book" size={18} /></span><p className="eyebrow">TU NIVEL</p><strong>{level.title}</strong><p>{level.description}</p></div><div className="aside-checklist"><p className="eyebrow">AL TERMINAR, PODRÁS…</p><div><Icon name={phase > 0 ? 'checkCircle' : 'clock'} size={16} /><span>Explicar la idea con tus palabras</span></div><div><Icon name={phase > 1 ? 'checkCircle' : 'clock'} size={16} /><span>Resolver ejercicios sin mirar ejemplos</span></div><div><Icon name={savedSession?.completed ? 'checkCircle' : 'clock'} size={16} /><span>Registrar y corregir tus errores</span></div></div><div className="aside-reminder"><Icon name="spark" size={17} /><p>No hay prisa: el tiempo es una guía. Si lo necesitas, repite esta sesión antes de seguir.</p></div><div className="session-mini-count"><span>PROGRESO TOTAL</span><strong>{String(getCompletedCount(readProgress())).padStart(2, '0')} <small>/ 84</small></strong></div></aside>
      </div>
    </section>
  </div>;
}

function LevelExamWorkspace({ level, progress, onFinish, onClose }) {
  const questions = useMemo(() => makeLevelExam(level.id), [level.id]);
  const [answers, setAnswers] = useState(Array(questions.length).fill(''));
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const previous = progress.levelExams?.[level.id];

  const submitExam = (event) => {
    event.preventDefault();
    if (answers.some((answer) => !String(answer).trim())) {
      setError('Responde las 10 preguntas antes de entregar el examen.');
      return;
    }
    const score = scoreAnswers(answers, questions);
    const passed = score >= 8;
    setResult({ score, passed });
    setError('');
    onFinish(level.id, { score, passed, attemptedAt: toDateKey(new Date()) });
  };

  const retry = () => {
    setAnswers(Array(questions.length).fill(''));
    setResult(null);
    setError('');
  };

  return <div className="exam-backdrop"><section className="exam-dialog" role="dialog" aria-modal="true" aria-labelledby="level-exam-title">
    <header className="exam-header"><button className="workspace-back" onClick={onClose}><Icon name="back" size={17} /><span>Volver a mi ruta</span></button><span>{level.short} · EXAMEN FINAL</span><button className="workspace-close" aria-label="Cerrar examen" onClick={onClose}><Icon name="close" /></button></header>
    <div className="exam-content"><div className="exam-intro"><span className="exam-medal">✦</span><p className="eyebrow">PRUEBA DE DOMINIO</p><h1 id="level-exam-title">¿Listo para el siguiente tema?</h1><p>Este examen mezcla ejercicios de <strong>{level.title}</strong>. Resuélvelo sin consultar las respuestas; necesitas 8 de 10 para desbloquear la etapa siguiente.</p>{previous && !previous.passed && <span className="exam-previous-score">Intento anterior: {previous.score}/10 · puedes volver a intentarlo.</span>}</div>
      <form className="level-exam-form" onSubmit={submitExam} noValidate><div className="exam-question-list">{questions.map((question, index) => <label className={`exam-question ${result ? answersMatch(answers[index], question.answer) ? 'exam-question-right' : 'exam-question-wrong' : ''}`} key={`${level.id}-${question.sessionTitle}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{question.prompt}</strong>{result && <small>{answersMatch(answers[index], question.answer) ? 'Correcto' : `Respuesta: ${question.answer}. ${question.solution}`}</small>}</div><input aria-label={`Respuesta de la pregunta ${index + 1}`} inputMode="decimal" disabled={Boolean(result)} value={answers[index] || ''} onChange={(event) => setAnswers((current) => current.map((value, answerIndex) => answerIndex === index ? event.target.value : value))} /></label>)}</div>{error && <p className="form-error">{error}</p>}
        {result ? <div className={`exam-result ${result.passed ? 'exam-result-pass' : 'exam-result-retry'}`}><span>{result.passed ? '🎉' : '🌱'}</span><div><strong>{result.passed ? '¡Sí, estás preparado!' : 'Todavía no: sigue practicando'}</strong><p>{result.passed ? `Sacaste ${result.score}/10. El siguiente tema ya está desbloqueado.` : `Sacaste ${result.score}/10. Repasa los ejercicios marcados y vuelve a intentarlo cuando te sientas listo.`}</p></div><b>{result.score}/10</b></div> : null}
        <div className="exam-actions">{!result && <button className="button button-primary" type="submit">Entregar examen <Icon name="arrow" size={16} /></button>}{result?.passed && <button className="button button-primary" type="button" onClick={onClose}>Ir al siguiente tema <Icon name="arrow" size={16} /></button>}{result && !result.passed && <><button className="button button-outline" type="button" onClick={onClose}>Volver a estudiar</button><button className="button button-primary" type="button" onClick={retry}>Intentarlo de nuevo</button></>}</div>
      </form>
    </div>
  </section></div>;
}

function ConfettiBurst() {
  const colors = ['#8678ef', '#f4bd63', '#ef8693', '#65c9a2', '#58a7df', '#fff'];
  return <div className="confetti-burst" aria-hidden="true">{Array.from({ length: 42 }, (_, index) => <i key={index} style={{ '--confetti-x': `${(index * 37 + 11) % 100}%`, '--confetti-delay': `${(index % 9) * 0.045}s`, '--confetti-color': colors[index % colors.length], '--confetti-turn': `${(index * 83) % 360}deg` }} />)}</div>;
}

function App() {
  const [progress, setProgress] = useState(initialProgress);
  const [view, setView] = useState('inicio');
  const [activeSession, setActiveSession] = useState(null);
  const [activeExam, setActiveExam] = useState(null);
  const [focusComplete, setFocusComplete] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileDraft, setProfileDraft] = useState(progress.profile);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [celebration, setCelebration] = useState(0);
  const [now, setNow] = useState(new Date());
  const notifiedToday = useRef('');
  const currentSession = getCurrentSession(sessions, progress);
  const readyExam = levels.find((level) => getLevelExamStatus(level, sessions, progress) === 'available');
  const completed = getCompletedCount(progress);
  const streak = getStreak(progress.activityDates, now, progress.settings.studyDays || defaultStudyDays);
  const focusRemaining = getFocusTimerRemaining(progress.focusTimer, now.getTime());
  const sectionTitles = { inicio: ['TU ESPACIO', 'Inicio'], ruta: ['EL MAPA COMPLETO', 'Ruta de estudio'], calendario: ['CONSTRUYE TU HÁBITO', 'Calendario'], progreso: ['CADA PASO CUENTA', 'Mi progreso'], videos: ['APRENDE CON OTRAS VOCES', 'Videos por tema'], cuaderno: ['TU ESPACIO DE TRABAJO', 'Mi cuaderno'] };
  const [subtitle, title] = sectionTitles[view];

  const updateProgress = (transform) => setProgress((value) => {
    const next = transform(value);
    saveProgress(next);
    return next;
  });
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 4200);
  };
  const startFocus = () => updateProgress((current) => ({
    ...current,
    focusTimer: startFocusTimer(current.focusTimer, Math.round((Number(current.settings.hoursPerDay) || 2) * 3600)),
  }));
  const toggleFocusTimer = () => updateProgress((current) => ({
    ...current,
    focusTimer: current.focusTimer?.running
      ? pauseFocusTimer(current.focusTimer)
      : startFocusTimer(current.focusTimer, Math.round((Number(current.settings.hoursPerDay) || 2) * 3600)),
  }));
  const saveSession = (id, value) => updateProgress((current) => ({ ...current, sessions: { ...current.sessions, [id]: value } }));
  const openProfile = () => {
    setProfileDraft({ ...progress.profile });
    setProfileOpen(true);
  };
  const saveProfile = (event) => {
    event.preventDefault();
    const profile = normalizeProfile(profileDraft);
    updateProgress((current) => ({ ...current, profile }));
    setProfileOpen(false);
    showToast(`¡Listo, ${profile.name}! Tu personaje ya está personalizado.`);
  };
  const saveProfileLook = (profile) => {
    const savedLook = { id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`, profile: normalizeProfile(profile) };
    updateProgress((current) => ({ ...current, savedLooks: [savedLook, ...(current.savedLooks || [])].slice(0, 8) }));
    showToast(`¡Diseño de ${profile.name} guardado en tus conjuntos!`);
  };
  const deleteProfileLook = (id) => updateProgress((current) => ({ ...current, savedLooks: (current.savedLooks || []).filter((look) => look.id !== id) }));
  const finishSession = (id, value) => {
    const today = toDateKey(new Date());
    const session = sessions.find((item) => item.id === id);
    const levelDone = sessions.filter((item) => item.level === session?.level).every((item) => item.id === id || progress.sessions?.[item.id]?.completed);
    updateProgress((current) => ({
      ...current,
      sessions: { ...current.sessions, [id]: value },
      activityDates: [...new Set([...(current.activityDates || []), today])],
    }));
    setActiveSession(null);
    setView(levelDone ? 'ruta' : 'inicio');
    setCelebration((current) => current + 1);
    showToast(levelDone ? '¡Nivel completo! Celebra tu avance y presenta el examen de dominio.' : '¡Sesión dominada! La siguiente práctica ya te espera.');
  };
  const startLevelExam = (level) => {
    if (getLevelExamStatus(level, sessions, progress) !== 'available') {
      showToast('Completa las sesiones de este nivel antes de presentar el examen.', 'warning');
      return;
    }
    setActiveExam(level);
  };
  const finishLevelExam = (levelId, result) => {
    updateProgress((current) => ({ ...current, levelExams: { ...current.levelExams, [levelId]: result } }));
    if (result.passed) {
      setCelebration((current) => current + 1);
      showToast('¡Estás preparado! El siguiente tema quedó desbloqueado.');
    } else showToast('Sigue practicando: necesitas 8 de 10 para avanzar.', 'warning');
  };

  useEffect(() => { saveProgress(progress); }, [progress]);
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), progress.focusTimer?.running ? 1000 : 30000);
    return () => window.clearInterval(interval);
  }, [progress.focusTimer?.running]);
  useEffect(() => {
    if (!progress.focusTimer?.running || focusRemaining > 0) return;
    updateProgress((current) => ({
      ...current,
      focusTimer: { ...current.focusTimer, running: false, endAt: null, remainingSeconds: 0, completed: true },
    }));
    setFocusComplete(true);
  }, [progress.focusTimer?.running, focusRemaining]);
  useEffect(() => {
    const settings = progress.settings;
    if (!settings.notifications || !('Notification' in window) || Notification.permission !== 'granted') return undefined;
    const check = () => {
      const date = new Date();
      const key = toDateKey(date);
      const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
      if (settings.studyDays.includes(date.getDay()) && time === settings.reminderTime && notifiedToday.current !== key && !(progress.activityDates || []).includes(key)) {
        new Notification('Tu momento de cálculo', { body: 'Tu sesión de estudio te espera. Un paso a la vez; abre Deriva para continuar.' });
        notifiedToday.current = key;
      }
    };
    check();
    const interval = window.setInterval(check, 30000);
    return () => window.clearInterval(interval);
  }, [progress.settings, progress.activityDates]);

  const startSession = (session) => {
    if (getSessionStatus(session, sessions, progress) === 'locked') {
      showToast('Completa primero la sesión anterior para avanzar en orden.', 'warning');
      return;
    }
    startFocus();
    setActiveSession(session);
  };

  let pageContent;
  switch (view) {
    case 'ruta':
      pageContent = <RouteView progress={progress} currentSession={currentSession} onStart={startSession} onStartExam={startLevelExam} />;
      break;
    case 'calendario':
      pageContent = <CalendarView progress={progress} updateProgress={updateProgress} notify={showToast} onStartFocus={startFocus} focusRemaining={focusRemaining} focusRunning={Boolean(progress.focusTimer?.running)} />;
      break;
    case 'progreso':
      pageContent = <ProgressView progress={progress} streak={streak} onNavigate={setView} />;
      break;
    case 'videos':
      pageContent = <VideoLibrary progress={progress} updateProgress={updateProgress} />;
      break;
    case 'cuaderno':
      pageContent = <NotebookView value={progress.notebook} onChange={(notebook) => updateProgress((current) => ({ ...current, notebook }))} drawing={progress.notebookDrawing} onDrawingChange={(notebookDrawing) => updateProgress((current) => ({ ...current, notebookDrawing }))} />;
      break;
    default:
      pageContent = <Dashboard progress={progress} streak={streak} currentSession={currentSession} readyExam={readyExam} onStart={startSession} onStartExam={startLevelExam} onNavigate={setView} profile={progress.profile} />;
  }

  return <div className="app-shell">
    <Sidebar view={view} setView={setView} open={menuOpen} onClose={() => setMenuOpen(false)} completed={completed} streak={streak} />
    <div className="main-shell">
      <Topbar title={title} subtitle={subtitle} onMenu={() => setMenuOpen(true)} onCalendar={() => setView('calendario')} profile={progress.profile} onProfile={openProfile} focusRemaining={focusRemaining} focusRunning={Boolean(progress.focusTimer?.running)} focusGoalHours={progress.settings.hoursPerDay} onToggleFocusTimer={toggleFocusTimer} />
      {pageContent}
    </div>
    {activeSession && <SessionWorkspace session={activeSession} level={levels[activeSession.level]} savedSession={progress.sessions?.[activeSession.id]} onSave={saveSession} onFinish={finishSession} onClose={() => setActiveSession(null)} focusRemaining={focusRemaining} focusRunning={Boolean(progress.focusTimer?.running)} onToggleFocusTimer={toggleFocusTimer} progress={progress} updateProgress={updateProgress} />}
    {activeExam && <LevelExamWorkspace level={activeExam} progress={progress} onFinish={finishLevelExam} onClose={() => setActiveExam(null)} />}
    {profileOpen && <ProfileDialog profile={profileDraft} savedLooks={progress.savedLooks} onChange={setProfileDraft} onClose={() => setProfileOpen(false)} onSave={saveProfile} onSaveLook={saveProfileLook} onLoadLook={setProfileDraft} onDeleteLook={deleteProfileLook} notify={showToast} />}
    {focusComplete && <div className="focus-complete-backdrop"><section className="focus-complete-dialog" role="dialog" aria-modal="true" aria-labelledby="focus-complete-title"><span><Icon name="checkCircle" size={25} /></span><p className="eyebrow">META DIARIA COMPLETADA</p><h2 id="focus-complete-title">Ya terminaste, puedes descansar</h2><p>Completaste tus {progress.settings.hoursPerDay} horas de estudio de hoy. ¡Buen trabajo!</p><button className="button button-primary" onClick={() => setFocusComplete(false)}>Gracias, voy a descansar</button></section></div>}
    {toast && <div className={`toast ${toast.type === 'warning' ? 'toast-warning' : ''}`} role="status"><Icon name={toast.type === 'warning' ? 'spark' : 'checkCircle'} size={18} /><span>{toast.message}</span><button aria-label="Cerrar aviso" onClick={() => setToast(null)}><Icon name="close" size={15} /></button></div>}
    {celebration > 0 && <ConfettiBurst key={celebration} />}
  </div>;

  return <div className="app-shell"><Sidebar view={view} setView={setView} open={menuOpen} onClose={() => setMenuOpen(false)} completed={completed} streak={streak} /><div className="main-shell"><Topbar title={title} subtitle={subtitle} onMenu={() => setMenuOpen(true)} onCalendar={() => setView('calendario')} profile={progress.profile} onProfile={openProfile} />{view === 'inicio' && <Dashboard progress={progress} streak={streak} currentSession={currentSession} readyExam={readyExam} onStart={startSession} onStartExam={startLevelExam} onNavigate={setView} profile={progress.profile} />}{view === 'ruta' && <RouteView progress={progress} currentSession={currentSession} onStart={startSession} onStartExam={startLevelExam} />}{view === 'calendario' && <CalendarView progress={progress} updateProgress={updateProgress} notify={showToast} />}{view === 'progreso' && <ProgressView progress={progress} streak={streak} onNavigate={setView} />}{view === 'videos' && <VideoLibrary />}{view === 'cuaderno' && <NotebookView value={progress.notebook} onChange={(notebook) => updateProgress((current) => ({ ...current, notebook }))} />}</div>{activeSession && <SessionWorkspace key={activeSession.id} session={activeSession} level={levels[activeSession.level]} savedSession={progress.sessions?.[activeSession.id]} onSave={saveSession} onFinish={finishSession} onClose={() => setActiveSession(null)} />}{activeExam && <LevelExamWorkspace key={activeExam.id} level={activeExam} progress={progress} onFinish={finishLevelExam} onClose={() => setActiveExam(null)} />}{profileOpen && <ProfileDialog profile={profileDraft} savedLooks={progress.savedLooks || []} onChange={setProfileDraft} onClose={() => setProfileOpen(false)} onSave={saveProfile} onSaveLook={saveProfileLook} onLoadLook={(profile) => setProfileDraft(normalizeProfile(profile))} onDeleteLook={deleteProfileLook} notify={showToast} />}{celebration > 0 && <ConfettiBurst key={celebration} />}{toast && <div className={`toast toast-${toast.type}`} role="status"><Icon name={toast.type === 'warning' ? 'spark' : 'checkCircle'} size={19} /><span>{toast.message}</span><button aria-label="Cerrar aviso" onClick={() => setToast(null)}><Icon name="close" size={16} /></button></div>}</div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);