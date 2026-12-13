// Compare build artifacts across machines; deployed code has patched immutables.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

for (const name of ['ProductEscrow', 'ProductEscrowV3', 'ProductEscrowV4']) {
  const file = new URL(`../out/${name}.sol/${name}.json`, import.meta.url);
  const artifact = JSON.parse(await readFile(file, 'utf8'));
  for (const kind of ['bytecode', 'deployedBytecode']) {
    const hex = artifact[kind].object;
    if (!/^0x(?:[0-9a-fA-F]{2})+$/.test(hex)) throw Error(`Invalid ${name} ${kind}`);
    const digest = createHash('sha256').update(Buffer.from(hex.slice(2), 'hex')).digest('hex');
    console.log(`SHA256 ${name} ${kind} ${digest}`);
  }
}
