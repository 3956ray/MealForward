// Public test asset only. https://developers.circle.com/stablecoins/usdc-contract-addresses
export const base=Object.freeze({
 profile:'base-sepolia',chainId:84532,
 asset:'0x036cbd53842c5426634e7929541ec2318f3dcf7e',
 assetCodeHash:'0xedc5281a85c0efecd49999a1ef668390c59b88702f2d4a07029d7f5d63059d6c',
 slot:'0x7050c9e0f4ca769c69bd3a8ef740bc37934f8e2c036e5a723fd8ee048ed3f8c3',
 implementation:'0xd74cc5d436923b8ba2c179b4bca2841d8a52c5b5',
 implementationHash:'0x1254951e5483b882fd5def9452f58fe786eb3380c0bf9bb2744fa21a0a97a16c'
});
export const baseOrigin=s=>typeof s==='string'&&/^https:\/\/[a-z0-9-]+\.onrender\.com$/.test(s);
export const baseTarget=t=>t?.chainId===base.chainId&&t.asset?.toLowerCase()===base.asset&&
 t.contractVersion===4&&t.policySeconds===7200&&t.escrow?.toLowerCase()!==base.asset;
export function validProductChain(t){
 return [31337,10143].includes(t?.chainId)||(t?.chainId===base.chainId&&t.asset?.toLowerCase()===base.asset&&t.escrow?.toLowerCase()!==base.asset);
}
