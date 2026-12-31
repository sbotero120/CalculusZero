export const characterFaces = ['😊', '😎', '🤓', '🥰'];

export const outfitOptions = [
  { id: 'camiseta', label: 'Camiseta', icon: '👕' },
  { id: 'sudadera', label: 'Sudadera', icon: '🧥' },
  { id: 'bata', label: 'Bata', icon: '🥼' },
  { id: 'sueter', label: 'Suéter', icon: '🧶' },
  { id: 'chaqueta', label: 'Chaqueta', icon: '🧥' },
];

export const outfitColors = [
  { value: '#7669e8', label: 'Violeta' },
  { value: '#39a98a', label: 'Verde menta' },
  { value: '#ed8b61', label: 'Coral' },
  { value: '#4385c5', label: 'Azul' },
  { value: '#d58a37', label: 'Dorado' },
  { value: '#d16f9e', label: 'Rosa' },
];

export const skinTones = [
  { value: '#f6d7bd', label: 'Vainilla' },
  { value: '#edc09b', label: 'Durazno' },
  { value: '#ce9169', label: 'Miel' },
  { value: '#a9684d', label: 'Canela' },
  { value: '#754b3d', label: 'Cacao' },
  { value: '#493b37', label: 'Ébano' },
];

export const avatarOptions = {
  hairStyle: [
    { value: 'short', label: 'Corto', icon: '✂️' },
    { value: 'long', label: 'Largo', icon: '💇' },
    { value: 'curly', label: 'Rizado', icon: '〰️' },
    { value: 'straight', label: 'Liso', icon: '🪮' },
    { value: 'bun', label: 'Recogido', icon: '🎀' },
  ],
  hairColor: ['#302838', '#614331', '#a7653f', '#e3b854', '#d7574d', '#985dcb', '#348b79'].map((value, index) => ({ value, label: ['Noche', 'Castaño', 'Cobre', 'Miel', 'Cereza', 'Lila', 'Menta'][index] })),
  highlightColor: ['#302838', '#8e6151', '#edb75f', '#f28d96', '#70c8b7'].map((value, index) => ({ value, label: ['Sin mechas', 'Avellana', 'Dorado', 'Rosa', 'Menta'][index] })),
  faceShape: [
    { value: 'oval', label: 'Ovalada', icon: '🥚' },
    { value: 'round', label: 'Redonda', icon: '⚪' },
    { value: 'soft', label: 'Suave', icon: '🌙' },
  ],
  eyeStyle: [
    { value: 'round', label: 'Redondos', icon: '👀' },
    { value: 'almond', label: 'Almendrados', icon: '👁️' },
    { value: 'happy', label: 'Sonrientes', icon: '😊' },
    { value: 'star', label: 'Estrellita', icon: '⭐' },
  ],
  eyebrowStyle: [
    { value: 'soft', label: 'Suaves', icon: '〰️' },
    { value: 'arched', label: 'Arqueadas', icon: '⌒' },
    { value: 'bold', label: 'Marcadas', icon: '➖' },
  ],
  noseStyle: [
    { value: 'small', label: 'Pequeña', icon: '•' },
    { value: 'button', label: 'Botón', icon: '◦' },
    { value: 'round', label: 'Redondita', icon: '◉' },
  ],
  mouthStyle: [
    { value: 'smile', label: 'Sonrisa', icon: '☺️' },
    { value: 'laugh', label: 'Risa', icon: '😄' },
    { value: 'calm', label: 'Serena', icon: '😌' },
    { value: 'playful', label: 'Traviesa', icon: '😜' },
  ],
  freckles: [
    { value: 'none', label: 'Sin pecas', icon: '○' },
    { value: 'few', label: 'Algunas', icon: '✳️' },
    { value: 'many', label: 'Muchas', icon: '✨' },
  ],
  makeup: [
    { value: 'none', label: 'Natural', icon: '🌿' },
    { value: 'blush', label: 'Rubor', icon: '🌸' },
    { value: 'sparkle', label: 'Brillitos', icon: '✨' },
  ],
  height: [
    { value: 'short', label: 'Bajita', icon: '↕️' },
    { value: 'medium', label: 'Media', icon: '↕️' },
    { value: 'tall', label: 'Alta', icon: '↕️' },
  ],
  bodyType: [
    { value: 'slim', label: 'Delgada', icon: '🧍' },
    { value: 'average', label: 'Media', icon: '🧍' },
    { value: 'soft', label: 'Curvy', icon: '🧍' },
  ],
  bottom: [
    { value: 'pants', label: 'Pantalón', icon: '👖' },
    { value: 'shorts', label: 'Shorts', icon: '🩳' },
    { value: 'skirt', label: 'Falda', icon: '👗' },
    { value: 'dress', label: 'Vestido', icon: '👗' },
  ],
  shoes: [
    { value: 'sneakers', label: 'Tenis', icon: '👟' },
    { value: 'boots', label: 'Botas', icon: '🥾' },
    { value: 'sandals', label: 'Sandalias', icon: '🩴' },
  ],
  pattern: [
    { value: 'plain', label: 'Liso', icon: '◻️' },
    { value: 'stripes', label: 'Rayas', icon: '▥' },
    { value: 'dots', label: 'Lunares', icon: '⠿' },
    { value: 'stars', label: 'Estrellas', icon: '✦' },
  ],
  glasses: [
    { value: 'none', label: 'Sin gafas', icon: '◯' },
    { value: 'round', label: 'Redondas', icon: '🤓' },
    { value: 'sun', label: 'De sol', icon: '😎' },
    { value: 'square', label: 'Cuadradas', icon: '🕶️' },
  ],
  hat: [
    { value: 'none', label: 'Sin sombrero', icon: '○' },
    { value: 'cap', label: 'Gorra', icon: '🧢' },
    { value: 'beanie', label: 'Gorro', icon: '🧶' },
    { value: 'hat', label: 'Sombrero', icon: '👒' },
  ],
  necklace: [
    { value: 'none', label: 'Ninguno', icon: '○' },
    { value: 'star', label: 'Estrella', icon: '⭐' },
    { value: 'heart', label: 'Corazón', icon: '💖' },
    { value: 'beads', label: 'Cuentas', icon: '📿' },
  ],
  earrings: [
    { value: 'none', label: 'Ninguno', icon: '○' },
    { value: 'stud', label: 'Broqueles', icon: '✨' },
    { value: 'hoops', label: 'Arracadas', icon: '💫' },
  ],
  backpack: [
    { value: 'none', label: 'Sin mochila', icon: '○' },
    { value: 'backpack', label: 'Mochila', icon: '🎒' },
  ],
  headphones: [
    { value: 'none', label: 'Sin audífonos', icon: '○' },
    { value: 'headphones', label: 'Audífonos', icon: '🎧' },
  ],
  wings: [
    { value: 'none', label: 'Sin alas', icon: '○' },
    { value: 'wings', label: 'Alitas', icon: '🪽' },
  ],
  special: [
    { value: 'none', label: 'Ninguno', icon: '○' },
    { value: 'halo', label: 'Halo', icon: '😇' },
    { value: 'star', label: 'Estrella', icon: '🌟' },
  ],
  environment: [
    { value: 'studio', label: 'Estudio', icon: '☁️' },
    { value: 'sunset', label: 'Atardecer', icon: '🌇' },
    { value: 'forest', label: 'Bosque', icon: '🌿' },
    { value: 'space', label: 'Espacio', icon: '🌌' },
  ],
};

export const customizationCategories = [
  { id: 'hair', label: 'Cabello', icon: '💇', groups: [{ key: 'hairStyle', label: 'Peinado' }, { key: 'hairColor', label: 'Color de cabello', type: 'color' }, { key: 'highlightColor', label: 'Mechas', type: 'color' }] },
  { id: 'face', label: 'Rostro', icon: '😊', groups: [{ key: 'character', label: 'Expresión', type: 'character' }, { key: 'faceShape', label: 'Forma del rostro' }, { key: 'eyeStyle', label: 'Ojos' }, { key: 'eyebrowStyle', label: 'Cejas' }, { key: 'noseStyle', label: 'Nariz' }, { key: 'mouthStyle', label: 'Boca' }, { key: 'freckles', label: 'Pecas' }, { key: 'makeup', label: 'Maquillaje' }] },
  { id: 'body', label: 'Cuerpo', icon: '🧍', groups: [{ key: 'skinTone', label: 'Tono de piel', type: 'color' }, { key: 'height', label: 'Altura' }, { key: 'bodyType', label: 'Complexión' }] },
  { id: 'clothes', label: 'Ropa', icon: '👕', groups: [{ key: 'outfit', label: 'Parte superior', type: 'outfit' }, { key: 'color', label: 'Color de ropa', type: 'color' }, { key: 'pattern', label: 'Estampado' }, { key: 'bottom', label: 'Parte inferior' }, { key: 'shoes', label: 'Calzado' }] },
  { id: 'accessories', label: 'Accesorios', icon: '🎒', groups: [{ key: 'glasses', label: 'Gafas' }, { key: 'hat', label: 'Sombreros' }, { key: 'necklace', label: 'Collares' }, { key: 'earrings', label: 'Aretes' }, { key: 'backpack', label: 'Mochila' }, { key: 'headphones', label: 'Audífonos' }, { key: 'wings', label: 'Alas' }, { key: 'special', label: 'Especiales' }] },
  { id: 'scene', label: 'Escenario', icon: '🌅', groups: [{ key: 'environment', label: 'Ambiente' }] },
];

export const defaultProfile = {
  name: 'Estudiante',
  character: characterFaces[0],
  outfit: 'sudadera',
  color: outfitColors[0].value,
  hairStyle: 'curly',
  hairColor: '#614331',
  highlightColor: '#edb75f',
  skinTone: skinTones[1].value,
  faceShape: 'oval',
  eyeStyle: 'round',
  eyebrowStyle: 'soft',
  noseStyle: 'small',
  mouthStyle: 'smile',
  freckles: 'few',
  makeup: 'none',
  height: 'medium',
  bodyType: 'average',
  bottom: 'pants',
  shoes: 'sneakers',
  pattern: 'plain',
  glasses: 'none',
  hat: 'none',
  necklace: 'star',
  earrings: 'none',
  backpack: 'none',
  headphones: 'none',
  wings: 'none',
  special: 'none',
  environment: 'studio',
};

const profileOptionGroups = customizationCategories.flatMap((category) => category.groups).filter((group) => group.type !== 'character' && group.type !== 'outfit');

export function normalizeProfile(profile = {}) {
  const name = typeof profile.name === 'string'
    ? profile.name.trim().replace(/\s+/g, ' ').slice(0, 24)
    : '';

  const normalized = {
    ...defaultProfile,
    ...profile,
    name: name || defaultProfile.name,
    character: characterFaces.includes(profile.character) ? profile.character : defaultProfile.character,
    outfit: outfitOptions.some((outfit) => outfit.id === profile.outfit) ? profile.outfit : defaultProfile.outfit,
    color: outfitColors.some((color) => color.value === profile.color) ? profile.color : defaultProfile.color,
  };

  for (const { key } of profileOptionGroups) {
    const options = key === 'skinTone' ? skinTones : key === 'color' ? outfitColors : avatarOptions[key];
    if (!options?.some((option) => option.value === profile[key])) normalized[key] = defaultProfile[key];
  }
  return normalized;
}

export function randomizeProfile(profile) {
  const randomized = { ...normalizeProfile(profile) };
  for (const category of customizationCategories) {
    for (const { key, type } of category.groups) {
      const options = type === 'character' ? characterFaces : type === 'outfit' ? outfitOptions : type === 'color' ? key === 'skinTone' ? skinTones : key === 'color' ? outfitColors : avatarOptions[key] : avatarOptions[key];
      const option = options[Math.floor(Math.random() * options.length)];
      randomized[key] = option.value ?? option.id ?? option;
    }
  }
  return normalizeProfile(randomized);
}