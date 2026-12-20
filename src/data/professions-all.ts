import { professions as baseProfessions, type Profession } from './professions';
import { extraProfessions } from './professions-extra';

export type { Profession };

/** Lista completa de profissões com página própria de "quanto cobrar". */
export const professions: Profession[] = [...baseProfessions, ...extraProfessions];
