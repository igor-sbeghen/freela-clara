import { providerDisplayName, type Profile } from '../lib/documents';
import { loadProfile, saveProfile, PROFILE_STORAGE_KEY } from '../lib/profile-store';

export interface ProfileEditor {
  getProfile(): Profile;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Não foi possível ler o arquivo.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Arquivo de imagem inválido.'));
    image.src = src;
  });
}

async function compressLogo(file: File): Promise<string> {
  if (!/^image\/(png|jpeg|webp)$/i.test(file.type)) {
    throw new Error('Use uma imagem PNG, JPG ou WebP.');
  }
  if (file.size > 1_500_000) {
    throw new Error('A imagem deve ter no máximo 1,5 MB.');
  }
  const rawDataUrl = await fileToDataUrl(file);
  const image = await loadImage(rawDataUrl);
  const maxW = 420;
  const maxH = 210;
  const scale = Math.min(1, maxW / image.naturalWidth, maxH / image.naturalHeight);
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Seu navegador não conseguiu processar a imagem.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', 0.86);
}

/**
 * Liga os campos [data-profile-field] ao perfil salvo no localStorage.
 * Também cuida do upload/remoção do logo e chama onChange para atualizar a prévia.
 */
export function initProfileEditor(onChange: () => void): ProfileEditor {
  const details = document.querySelector<HTMLDetailsElement>('[data-profile-details]');
  const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('[data-profile-field]'));
  const logoPreview = document.querySelector<HTMLImageElement>('[data-logo-preview-img]');
  const logoFallback = document.querySelector<HTMLElement>('[data-logo-preview-empty]');
  const logoRemove = document.querySelector<HTMLButtonElement>('[data-logo-remove]');
  const logoInput = document.querySelector<HTMLInputElement>('[data-logo-input]');

  const initial = loadProfile();
  for (const input of inputs) {
    const field = input.dataset.profileField as keyof Profile | undefined;
    if (!field) continue;
    input.value = initial[field] ?? '';
  }

  const paintLogo = (profile: Profile): void => {
    if (logoPreview) {
      if (profile.logoDataUrl) {
        logoPreview.src = profile.logoDataUrl;
        logoPreview.hidden = false;
      } else {
        logoPreview.hidden = true;
        logoPreview.removeAttribute('src');
      }
    }
    if (logoFallback) logoFallback.hidden = Boolean(profile.logoDataUrl);
    if (logoRemove) logoRemove.hidden = !profile.logoDataUrl;
  };

  paintLogo(initial);
  if (details && !providerDisplayName(initial) && !initial.name.trim()) details.open = true;

  for (const input of inputs) {
    const field = input.dataset.profileField as keyof Profile | undefined;
    if (!field) continue;
    input.addEventListener('input', () => {
      const profile = loadProfile();
      profile[field] = input.value;
      saveProfile(profile);
      onChange();
    });
  }

  logoInput?.addEventListener('change', () => {
    const file = logoInput.files?.[0];
    if (!file) return;
    void compressLogo(file)
      .then((dataUrl) => {
        const profile = loadProfile();
        profile.logoDataUrl = dataUrl;
        const saved = saveProfile(profile);
        if (!saved) window.FreelaClara?.toast('O logo não pôde ser salvo: o armazenamento do navegador está cheio ou bloqueado.');
        paintLogo(profile);
        onChange();
      })
      .catch((error: unknown) => {
        window.FreelaClara?.toast(error instanceof Error ? error.message : 'Não foi possível usar essa imagem.');
      })
      .finally(() => {
        logoInput.value = '';
      });
  });

  logoRemove?.addEventListener('click', () => {
    const profile = loadProfile();
    profile.logoDataUrl = '';
    saveProfile(profile);
    paintLogo(profile);
    if (logoInput) logoInput.value = '';
    onChange();
  });

  // Mantém a prévia coerente se o perfil for alterado em outra aba.
  window.addEventListener('storage', (event) => {
    if (event.key !== PROFILE_STORAGE_KEY) return;
    const profile = loadProfile();
    for (const input of inputs) {
      const field = input.dataset.profileField as keyof Profile | undefined;
      if (field) input.value = profile[field] ?? '';
    }
    paintLogo(profile);
    onChange();
  });

  return { getProfile: loadProfile };
}
