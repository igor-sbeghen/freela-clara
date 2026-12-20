/** Acesso seguro ao localStorage (fallback em memória quando o navegador bloqueia storage). */
const memory = new Map<string, string>();

function hasLocalStorage(): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    const probe = '__freela_probe__';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function readStored(key: string): string | null {
  try {
    if (hasLocalStorage()) return localStorage.getItem(key);
  } catch {
    /* usa memória */
  }
  return memory.get(key) ?? null;
}

export function writeStored(key: string, value: string): boolean {
  memory.set(key, value);
  try {
    if (hasLocalStorage()) {
      localStorage.setItem(key, value);
      return true;
    }
  } catch {
    /* quota ou bloqueio: mantém apenas em memória */
  }
  return false;
}

export function removeStored(key: string): void {
  memory.delete(key);
  try {
    if (hasLocalStorage()) localStorage.removeItem(key);
  } catch {
    /* ignora */
  }
}

export function readJSON<T>(key: string, fallback: T): T {
  const raw = readStored(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): boolean {
  try {
    return writeStored(key, JSON.stringify(value));
  } catch {
    return false;
  }
}
