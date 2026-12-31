import test from 'node:test';
import assert from 'node:assert/strict';
import { avatarOptions, customizationCategories, defaultProfile, normalizeProfile, randomizeProfile } from './profile.js';

test('el perfil normaliza espacios y conserva las opciones personalizadas', () => {
  assert.deepEqual(normalizeProfile({ name: '  Ana   María ', character: '😎', outfit: 'bata', color: '#39a98a' }), {
    ...defaultProfile,
    name: 'Ana María',
    character: '😎',
    outfit: 'bata',
    color: '#39a98a',
  });
});

test('el perfil usa opciones seguras y limita el nombre', () => {
  const profile = normalizeProfile({ name: 'A'.repeat(30), character: '<svg>', outfit: 'desconocido', color: 'red' });
  assert.equal(profile.name, 'A'.repeat(24));
  assert.equal(profile.character, defaultProfile.character);
  assert.equal(profile.outfit, defaultProfile.outfit);
  assert.equal(profile.color, defaultProfile.color);
  assert.equal(profile.hairStyle, defaultProfile.hairStyle);
});

test('un nombre vacío vuelve al nombre inicial', () => {
  assert.equal(normalizeProfile({ name: '   ' }).name, defaultProfile.name);
});

test('el personaje aleatorio conserva el nombre y utiliza opciones disponibles', () => {
  const profile = randomizeProfile({ ...defaultProfile, name: 'Luna' });
  assert.equal(profile.name, 'Luna');
  for (const [key, choices] of Object.entries(avatarOptions)) {
    assert.ok(choices.some((choice) => choice.value === profile[key]), key);
  }
  assert.equal(customizationCategories.length, 6);
});