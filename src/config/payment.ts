/** Configuração pública do checkout do Freela Clara Pro (USDC na rede Base). */
export const PAYMENT_CONFIG = {
  productName: 'Freela Clara Pro',
  planId: 'pro-lifetime',
  priceUsdc: 6.9,
  /** USDC tem 6 casas decimais: 6,90 USDC = 6.900.000 unidades. */
  priceUnits: '6900000',
  priceBrlReference: 39,
  chainId: 8453,
  chainName: 'Base',
  networkNote: 'Rede Base (chainId 8453) · apenas USDC',
  usdcAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  merchantAddress: '0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7',
  explorerBase: 'https://basescan.org',
  /** RPCs públicos usados em cascata para conferir o recibo da transação. */
  rpcUrls: [
    'https://mainnet.base.org',
    'https://1rpc.io/base',
    'https://base.drpc.org',
    'https://base-rpc.publicnode.com',
  ],
  minConfirmations: 2,
  walletUrl: 'https://basescan.org/address/0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7',
  supportUrl: 'https://github.com/igor-sbeghen/freela-clara/issues',
  repoUrl: 'https://github.com/igor-sbeghen/freela-clara',
} as const;

export type PaymentConfig = typeof PAYMENT_CONFIG;
