import type { OpenCheckoutOptions } from '../scripts/checkout';

declare global {
  interface Window {
    FreelaClara?: {
      openCheckout: (opts?: OpenCheckoutOptions) => void;
      openRestore: () => void;
      isPro: () => boolean;
      toast: (message: string) => void;
      refreshPro: () => void;
    };
  }
}

export {};
