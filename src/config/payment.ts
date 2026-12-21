/** Configuração pública do checkout do Freela Clara Pro (stablecoins em redes EVM de baixo custo). */

export type PaymentNetworkId = 'base-usdc' | 'polygon-usdt';
export type ProPaymentMethod = 'usdc-base' | 'usdt-polygon';
export type ProProofNetwork = 'base' | 'polygon';

export interface PaymentNetworkConfig {
  id: PaymentNetworkId;
  /** Nome curto para abas e textos: "USDC · Base" / "USDT · Polygon". */
  tabLabel: string;
  tabHint: string;
  /** Nome da rede: "Base" / "Polygon". */
  networkName: string;
  chainId: number;
  /** Moeda e token que o comprador envia. */
  tokenSymbol: string;
  tokenAddress: string;
  tokenDecimals: number;
  /** Observação sobre o nome do token na carteira (ex.: USDT0 na Polygon). */
  tokenNote: string;
  /** Taxa de rede: "ETH" na Base, "POL" na Polygon. */
  gasToken: string;
  /** Preço em unidades do token, já com as casas decimais (string para BigInt). */
  priceUnits: string;
  price: number;
  priceBrlReference: number;
  rpcUrls: readonly string[];
  /** RPCs usados só pelos scripts de ops (Node) para eth_getLogs em faixas grandes; não são chamados pelo navegador. */
  logsRpcUrls: readonly string[];
  explorerBase: string;
  explorerName: string;
  walletUrl: string;
  /** Método gravado no comprovante local do Pro. */
  method: ProPaymentMethod;
  proofNetwork: ProProofNetwork;
}

const BASE_USDC: PaymentNetworkConfig = {
  id: 'base-usdc',
  tabLabel: 'USDC · Base',
  tabHint: 'Taxa de rede em ETH',
  networkName: 'Base',
  chainId: 8453,
  tokenSymbol: 'USDC',
  tokenAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
  tokenDecimals: 6,
  tokenNote: '',
  gasToken: 'ETH',
  priceUnits: '6900000',
  price: 6.9,
  priceBrlReference: 39,
  rpcUrls: [
    'https://mainnet.base.org',
    'https://1rpc.io/base',
    'https://base.drpc.org',
    'https://base-rpc.publicnode.com',
  ],
  // O publicnode da Base aceita eth_getLogs em faixas de milhares de blocos (usado pelo painel).
  logsRpcUrls: ['https://base-rpc.publicnode.com', 'https://mainnet.base.org'],
  explorerBase: 'https://basescan.org',
  explorerName: 'Basescan',
  walletUrl: 'https://basescan.org/address/0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7',
  method: 'usdc-base',
  proofNetwork: 'base',
};

const POLYGON_USDT: PaymentNetworkConfig = {
  id: 'polygon-usdt',
  tabLabel: 'USDT · Polygon',
  tabHint: 'Taxa de rede em POL',
  networkName: 'Polygon',
  chainId: 137,
  tokenSymbol: 'USDT',
  // Contrato oficial do USDT na Polygon PoS, atualizado in-place para USDT0 (6 casas).
  // Na carteira, o token pode aparecer como "USDT0"; o endereço é o mesmo.
  tokenAddress: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
  tokenDecimals: 6,
  tokenNote: 'Na carteira, o token pode aparecer como USDT0; é o mesmo contrato oficial. ',
  gasToken: 'POL',
  priceUnits: '6900000',
  price: 6.9,
  priceBrlReference: 39,
  // Ordem testada no navegador a partir do domínio de produção e nos scripts de ops:
  // polygon.drpc.org responde recibo, bloco e logs; 1rpc.io/matic é o fallback de recibo.
  // polygon-rpc.com foi removido (401 "API key disabled") e publicnode ficou fora do
  // navegador porque responde 403 a hash inexistente/consulta de arquivo sem token.
  rpcUrls: [
    'https://polygon.drpc.org',
    'https://1rpc.io/matic',
  ],
  // eth_getLogs: drpc limita a 100 blocos e 1rpc a 50 no plano grátis; publicnode aceita faixas maiores.
  logsRpcUrls: ['https://polygon-bor-rpc.publicnode.com', 'https://polygon.drpc.org'],
  explorerBase: 'https://polygonscan.com',
  explorerName: 'Polygonscan',
  walletUrl: 'https://polygonscan.com/address/0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7',
  method: 'usdt-polygon',
  proofNetwork: 'polygon',
};

export const PAYMENT_NETWORKS: Record<PaymentNetworkId, PaymentNetworkConfig> = {
  'base-usdc': BASE_USDC,
  'polygon-usdt': POLYGON_USDT,
};

export const PAYMENT_NETWORK_LIST: readonly PaymentNetworkConfig[] = [BASE_USDC, POLYGON_USDT];
export const DEFAULT_PAYMENT_NETWORK_ID: PaymentNetworkId = 'base-usdc';
export const MERCHANT_ADDRESS = '0x71d66f16243D85E1dE55D1e4ca0C011FEFE894b7';

export const PAYMENT_CONFIG = {
  productName: 'Freela Clara Pro',
  planId: 'pro-lifetime',
  priceUsdc: BASE_USDC.price,
  /** USDC tem 6 casas decimais: 6,90 USDC = 6.900.000 unidades. */
  priceUnits: BASE_USDC.priceUnits,
  priceBrlReference: BASE_USDC.priceBrlReference,
  chainId: BASE_USDC.chainId,
  chainName: BASE_USDC.networkName,
  networkNote: 'Redes Base (USDC) ou Polygon (USDT) · stablecoins lastreadas em dólar',
  usdcAddress: BASE_USDC.tokenAddress,
  merchantAddress: MERCHANT_ADDRESS,
  explorerBase: BASE_USDC.explorerBase,
  /** RPCs públicos usados em cascata para conferir o recibo da transação (Base). */
  rpcUrls: BASE_USDC.rpcUrls,
  minConfirmations: 2,
  walletUrl: BASE_USDC.walletUrl,
  supportUrl: 'https://github.com/igor-sbeghen/freela-clara/issues',
  repoUrl: 'https://github.com/igor-sbeghen/freela-clara',
  networks: PAYMENT_NETWORKS,
  networkList: PAYMENT_NETWORK_LIST,
  defaultNetworkId: DEFAULT_PAYMENT_NETWORK_ID,
} as const;

export type PaymentConfig = typeof PAYMENT_CONFIG;
