import { EMPTY_PROFILE, PROFILE_FIELDS, type Profile } from './documents';
import { readJSON, writeJSON } from './storage';

export const PROFILE_STORAGE_KEY = 'freela-clara:v1:profile';

/** Lê o perfil do prestador salvo apenas neste navegador (localStorage). */
export function loadProfile(): Profile {
  const stored = readJSON<Partial<Record<keyof Profile, unknown>>>(PROFILE_STORAGE_KEY, {});
  const profile: Profile = { ...EMPTY_PROFILE };
  for (const field of PROFILE_FIELDS) {
    const value = stored?.[field];
    if (typeof value === 'string') profile[field] = value;
  }
  return profile;
}

/** Salva o perfil apenas neste navegador. Retorna false se o storage estiver bloqueado/cheio. */
export function saveProfile(profile: Profile): boolean {
  const clean: Partial<Record<keyof Profile, string>> = {};
  for (const field of PROFILE_FIELDS) clean[field] = typeof profile[field] === 'string' ? profile[field] : '';
  return writeJSON(PROFILE_STORAGE_KEY, clean);
}
