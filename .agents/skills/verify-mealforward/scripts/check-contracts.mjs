// Read-only Pstack check. Only consumes local build artifacts and runner evidence.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const runs = 'docs/verification/runs';
const archive = join(runs, '2026-12-14-contracts');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const json = path => JSON.parse(readFileSync(path, 'utf8'));
const baseline = json(join(archive, 'evidence.json'));
const args = process.argv.slice(2);
const recorded = args.length === 1 && args[0] === '--recorded';
const ledger = args.length === 1 && args[0] === '--ledger';
const archived = recorded || ledger;
assert(archived || [2, 3, 4].includes(args.length) && !args[0].startsWith('--'),
  'Usage: check-contracts.mjs --recorded | --ledger | <forge.json> <verify-v4 ID> [verify ID [verify-closure-v4 ID]]');
const folder = join(runs, '2026-12-14-v4-ledger');
const manifest = ledger ? json(join(folder,'manifest.json')) : null;
const head = archived ? (manifest?.head ?? baseline.head) : execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const suites = recorded ? baseline.suites : json(ledger ? join(folder,'tests.json') : args[0]);
// Archive mode verifies pre-window V4 against its original Git objects.
// Fresh runs always read the working tree and require the new inclusion cases.
const pinFile = 'mvp-contracts/escrow-digests.sha256';
function source(file) {
  if (archived && ([pinFile,'mvp-contracts/contracts/ProductEscrowV4.sol','mvp-contracts/test/ProductEscrowV4.t.sol'].includes(file)
      || recorded && file === 't1-intents/product-v2/acceptance-stack.mjs')) {
    assert.match(head, /^[a-f0-9]{40}$/);
    return execFileSync('git',['show',head+':'+file]);
  }
  return readFileSync(file);
}
const sourceDigest = file => sha(source(file));
if (!archived) {
  const safety = suites['test/ProductEscrowV4Safety.t.sol:ProductEscrowV4SafetyTest']?.test_results;
  for (const name of ['testFuzzTemporaryTokenBalanceDoesNotGrantCredit(uint128,uint96)',
    'testFuzzFundingRollbackAndExactRetry(uint8,uint8)','testFuzzPayoutRollbackAndExactRetry(bool,uint8)',
    'testFuzzPermitRejectsAnotherNetwork(uint32)']) {
    assert(safety?.[name]?.kind?.Fuzz?.runs>=256, 'Missing safety fuzz proof '+name);
  }
  for (const name of ['testInsolvencyStopsEveryMoneyMovement()',
    'testOnlyIssuerAndOwnerWithFreshVerifierPermitCanHandover()',
    'testDeploymentRejectsMissingAssetAuthoritiesAndInvalidDuration()']) {
    assert.equal(safety?.[name]?.status,'Success',name);
  }
  const unit = suites['test/ProductEscrowV4Lifecycle.t.sol:ProductEscrowV4LifecycleTest']
    ?.test_results?.['invariant_unitModelMatchesEveryBalance()']?.kind?.Invariant;
  assert(unit?.runs>=128 && unit.calls>=4096 && unit.reverts===0, 'Missing six-unit lifecycle campaign');
  const cases = suites['test/ProductEscrowV4.t.sol:ProductEscrowV4Test']?.test_results;
  for (const test of ['testClaimCheckedAtInclusionAndReplaysKeepOriginalVoucher()',
    'testClaimNeedsPositiveOverlapAndRedemptionStillNeedsOpenService()',
    'testNextDayWindowUsesFundedVersion()', 'testLongPolicyStillRequiresPickupWithinTwoHours()']) {
    assert.equal(cases?.[test]?.status, 'Success', 'Missing claim-window proof '+test);
  }
}
if (ledger) {
  for (const [file, hash] of Object.entries(manifest.sources)) assert.equal(sourceDigest(file),hash,file);
  for (const [file, hash] of Object.entries(manifest.files)) assert.equal(sha(readFileSync(join(folder,file))),hash,file);
  const report = json(join(folder,'proof.json'));
  assert.deepEqual(report.proofs.map(p=>[p.method,p.closed,p.fields]), [
    ['accounting',null,15],['getStoreAccounting',false,15],['getStoreAccounting',true,15],
    ['getBatchAccounting',false,10],['getBatchAccounting',true,10]]);
  for (const p of report.proofs) {
    assert.equal(p.domain,'sat');
    assert.equal(p.disagreement,'unsat');
    assert(p.rangeChecks>0);
  }
}
if (!recorded) {
  const tests = suites['test/ProductEscrowV4Ledger.t.sol:ProductEscrowV4LedgerTest']?.test_results;
  for (const test of ['testFuzzHandoverAndSettlement(uint16,uint16,bool)',
                      'testFuzzTwoStoresDifferentDeadlines(uint16,uint8,uint8)',
                      'testFuzzRefundPages(uint8,uint8)','testFuzzActiveVoucherExpiry(uint16,uint8)']) {
    assert(tests?.[test]?.kind?.Fuzz?.runs >= 256, 'Missing 256 fuzz runs for '+test);
  }
  for (const test of ['testClosureReleasesClaimAndPreservesSecondStore()','testExpiryReturnsPortionToOriginalBatch()']) {
    assert.equal(tests[test]?.status,'Success',test);
  }
  const inv = tests['invariant_twoStoreBalances()']?.kind?.Invariant;
  assert(inv?.runs>=64 && inv.calls>=2048 && inv.reverts===0,'Insufficient invariant coverage');
  const step = inv.metrics['test/ProductEscrowV4Ledger.t.sol:LedgerDonor.step'];
  assert(step.calls === inv.calls && step.discards === 0 && step.reverts === 0);
}
let passed = 0;
for (const [name, required] of Object.entries(baseline.suites)) {
  const tests = recorded ? suites[name] : suites[name]?.test_results;
  for (const test of Object.keys(required)) assert(Object.hasOwn(tests ?? {}, test), 'Missing '+name+' '+test);
}
for (const [name, data] of Object.entries(suites)) {
  for (const [test, outcome] of Object.entries(recorded ? data : data.test_results)) {
    assert.equal(recorded ? outcome : outcome.status, 'Success', name+' '+test);
    passed++;
  }
}
const pin = source(pinFile).toString('utf8');
if (archived) {
  assert.equal(readFileSync(join(archive,'escrow.sha256'),'utf8'), pin);
  assert.equal(sha(pin), baseline.digests);
  for (const [file, hash] of Object.entries(baseline.sources)) {
    if (ledger && file === 't1-intents/product-v2/acceptance-stack.mjs') continue;
    assert.equal(sourceDigest(file), hash, file+' differs from archive. Run fresh verification.');
  }
  const timing = baseline.timing;
  assert.equal(timing.rejectedAt - timing.handover, 179);
  assert.equal(timing.settledAt - timing.handover, 180);
  assert.equal(timing.settlementAvailableAt, timing.settledAt);
  assert.equal(timing.reason, 'SettlementTooEarly');
  assert.equal(timing.amountBaseUnits, 7000000);
} else {
  const lines = [];
  for (const name of ['ProductEscrow','ProductEscrowV3','ProductEscrowV4']) {
    const artifact = json('mvp-contracts/out/'+name+'.sol/'+name+'.json');
    for (const kind of ['bytecode','deployedBytecode']) {
      const hex = artifact[kind].object;
      assert.match(hex, /^0x(?:[\da-fA-F]{2})+$/);
      lines.push(['SHA256', name, kind, sha(Buffer.from(hex.slice(2),'hex'))].join(' '));
    }
  }
  assert.equal(lines.join('\n')+'\n', pin, 'Escrow build mismatch');
}

const ids = archived ? (manifest?.runs ?? baseline.runs) : args.slice(1);
assert.equal(ids.length, ledger ? 3 : recorded ? 2 : args.length-1);
for (const [index, id] of ids.entries()) {
  assert.match(id, /^\d{4}-\d\d-\d\dT\d\d-\d\d-\d\d-\d{3}Z-[a-f0-9]{8}$/);
  const dir = join(runs,id);
  const cleanup = json(join(dir,'cleanup.json'));
  if (ledger) assert.equal(sha(readFileSync(join(dir,'cleanup.json'))),manifest.cleanup[id]);
  assert.equal(cleanup.status,'STOPPED');
  for (const field of ['httpClosed','rpcClosed','pgStopped','scratchRemoved','evidenceSurvived']) {
    assert.equal(cleanup[field], true, id+' '+field);
  }
  const [meta, doctor, result] = ['provenance.json','doctor.json','result.json'].map(file => {
    const bytes = readFileSync(join(dir,file));
    assert.equal(sha(bytes),cleanup.hashes[file], id+' '+file);
    return JSON.parse(bytes.toString('utf8'));
  });
  assert.equal(meta.head,head);
  assert.equal(meta.mode,['verify-v4','verify','verify-closure-v4'][index]);
  assert.equal(doctor.contractVersion,index===1 ? 2 : 4);
  assert.equal(doctor.chainId,31337);
  assert.equal(doctor.uiStatus,200);
  assert.equal(doctor.catalogStatus,200);
  assert.equal(doctor.status.phase,'READY');
  assert.equal(doctor.status.workerError,null);
  const bundle = 't1-intents/public/product-v2/catalog.mjs';
  assert.match(doctor.servedBundleHash,/^[a-f0-9]{64}$/);
  assert.equal(doctor.servedBundleHash,meta.hashes[bundle]);
  for (const file of ['mvp-contracts/contracts/ProductEscrowV4.sol','t1-intents/product-v2/acceptance-stack.mjs',...(archived ? [] : [bundle,'t1-intents/public/product-v2/catalog.css']),...(recorded ? [] : ['.agents/skills/verify-mealforward/scripts/run.mjs'])]) {
    assert.equal(sourceDigest(file),meta.hashes[file],file);
  }
  assert.equal(result.result,'PASS');
  const expected = ['expiry refund and automatic settlement','permanent closure cancels unused voucher',
                    'V4 automatic payout after closure and balances across two kitchens'];
  assert(result.checks.some(s=>s.includes(expected[index])), 'Expected scenario missing');
  if (index===2) assert.deepEqual(result.amounts, {fundedAmount:'26000000',settledAmount:'7000000',
    refundedAmount:'14000000',claimedAmount:'5000000',liability:'5000000'});
}
console.log(JSON.stringify({mode:archived?'archive consistency':'local regression',head,passed,escrowDigests:6,
  v4:true,compatibility:ids.length>=2,closureV4:ids.length===3,archivedProofs:ledger?5:0}));
