// Cria a carteira de recebimento do Freela Clara (USDC na rede Base).
// A chave privada é gravada FORA do repositório público, em C:\dev\freela-clara-vault.
// Uso: node ops/create-wallet.mjs
import { Wallet } from 'ethers';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const vaultDir = process.env.FREELA_VAULT_DIR || 'C:/dev/freela-clara-vault';
const walletFile = path.join(vaultDir, 'merchant-wallet.json');

if (fs.existsSync(walletFile)) {
  const existing = JSON.parse(fs.readFileSync(walletFile, 'utf8'));
  console.log('Carteira já existe. Endereço público:', existing.address);
  process.exit(0);
}

const wallet = Wallet.createRandom();
fs.mkdirSync(vaultDir, { recursive: true });
const record = {
  address: wallet.address,
  privateKey: wallet.privateKey,
  mnemonic: wallet.mnemonic?.phrase ?? null,
  network: 'Base (chainId 8453)',
  token: 'USDC (0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913)',
  createdAt: new Date().toISOString(),
  note: 'Carteira de recebimento do Freela Clara. Nunca versione este arquivo. Faça backup offline.',
};
fs.writeFileSync(walletFile, JSON.stringify(record, null, 2), { encoding: 'utf8', mode: 0o600 });

// Restringe a leitura ao usuário atual no Windows (se disponível).
try {
  const { execFileSync } = await import('node:child_process');
  execFileSync('icacls', [walletFile, '/inheritance:r', '/grant:r', `${os.userInfo().username}:F`], { stdio: 'ignore' });
} catch {
  // Ambiente sem icacls: o arquivo continua fora do repositório.
}

console.log('Carteira criada.');
console.log('Endereço público (Base):', wallet.address);
console.log('Arquivo protegido (fora do repositório):', walletFile);
console.log('Guarde o backup do arquivo e da frase secreta em local offline. Nunca compartilhe.');
