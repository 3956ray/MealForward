import {Interface,Transaction} from 'ethers';
import {chainReference} from './funding-wire.mjs';
export const refundInterface=new Interface(['function refundUnused(bytes32,bytes32,uint256[]) returns(uint256)','function UNUSED_REFUND_DELAY() view returns(uint256)','function refundAvailableAt(bytes32) view returns(uint256)','function canRefundUnit(bytes32,uint256) view returns(bool)','function unitRefunded(bytes32) view returns(bool)','event UnusedUnitsRefunded(bytes32 indexed batchId,address indexed payer,uint256 quantity,uint256 amount)']);
export const refundData=op=>refundInterface.encodeFunctionData('refundUnused',[chainReference(op.id),op.batchId,[op.unitIndex]]);
export function validateRefundPacket(op,target,packet){
 const tx=Transaction.from(packet.raw),fee=tx.gasPrice??tx.maxFeePerGas;
 if(target.contractVersion!==4||target.automaticRefund!==true||!tx.isSigned()||tx.hash?.toLowerCase()!==packet.hash?.toLowerCase()||tx.from?.toLowerCase()!==target.claimAuthority.toLowerCase()||tx.to?.toLowerCase()!==target.escrow.toLowerCase()||tx.chainId!==BigInt(target.chainId)||tx.value!==0n||tx.data!==refundData(op)||tx.gasLimit<=0n||tx.gasLimit>5000000n)throw Error('REFUND_PACKET_UNVERIFIED');
 if(fee===null||fee<=0n||fee>BigInt(target.maxFeePerGas)||tx.gasLimit*fee>BigInt(target.maxTransactionFee))throw Error('REFUND_GAS_BUDGET_EXCEEDED');return tx;
}
