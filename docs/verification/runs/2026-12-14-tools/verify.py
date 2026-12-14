"""Check the archived local evidence only, using Python 3.12 from the repository root."""
import json
import re
import sys
from pathlib import Path
from hashlib import sha256

base = Path(__file__).resolve().parent
def read(name):
    return json.loads((base / name).read_text())

def check(ok, label):
    if not ok:
        sys.exit('Evidence mismatch: '+label)

for line in (base / 'SHA256SUMS').read_text().splitlines():
    digest, name = line.split('  ')
    check(sha256((base / name).read_bytes()).hexdigest() == digest, name)
layout = read('layout.json')
project = Path('mvp-contracts')
check(set(layout['sourceSHA256']) == {'contracts/Product'+c+'.sol' for c in ['Catalog','Funding','EscrowV4']},'scope')
for f, digest in layout['sourceSHA256'].items():
    check(sha256((project / f).read_bytes()).hexdigest() == digest, f)
pins = (project / 'escrow-digests.sha256').read_text().splitlines()
for label in ('bytecode', 'deployedBytecode'):
    check('SHA256 ProductEscrowV4 '+label+' '+layout['escrowSHA256'][label] in pins, label)
model = (base / 'Policy.t.sol').read_text()
for field, term, factor in [('SETTLEMENT_DELAY','WAIT',1),('UNUSED_REFUND_DELAY','AGE',86400)]:
    unit = ' days' if factor == 86400 else ''
    match = re.search(r'constant '+term+r' = (\d+)'+unit+';',model)
    check(match and int(match[1])*factor == layout['constants'][field],term)
report = read('halmos.json')
key = 'test/Policy.t.sol:Policy'
tests = report['test_results'][key]
check(report['exitcode']==0 and len(tests)==5 and {t['name'].split('(')[0] for t in tests}==
      {'check_deadlines','check_timing','check_disposition','check_partial_refund','check_two_stores'},'test list')
for t in tests:
    count, normal, blocked = t['num_paths']
    check(count >= normal > 0 and blocked == t['exitcode'] == t['num_models'] == t['num_bounded_loops'] == 0, t['name'])
control = read('negative-control.json')
bad, = control['test_results'][key]
check(control['exitcode']==bad['exitcode']==1 and bad['num_models']>0 and bad['name']=='check_timing(uint64,uint64)', 'negative control')
print('Archive matches 3 source files and 2 V4 pins. 5 model checks passed, 0 blocked paths. Expected negative control failure recorded.')
