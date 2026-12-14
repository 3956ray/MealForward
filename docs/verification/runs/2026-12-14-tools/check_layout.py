"""Run from mvp-contracts with a local solc. Only reads the named project metadata."""
from pathlib import Path
from importlib.metadata import version
import os, hashlib, json, subprocess, tomllib
from slither import Slither

name = 'ProductEscrowV4'
solc = os.environ['FOUNDRY_SOLC']
settings = tomllib.loads(Path('foundry.toml').read_text())['profile']['default']
sl = Slither('contracts/'+name+'.sol', solc=solc, solc_remaps=settings['remappings'],
             compile_force_framework='solc',solc_args='--optimize --optimize-runs 200 --evm-version cancun')
c, = sl.get_contract_from_name(name)

def require(test, label):
    if not test:
        raise ValueError(label)

require(settings['optimizer'] and settings['optimizer_runs']==200 and settings['evm_version']=='cancun'
        and settings['solc_version']=='0.8.28', 'build profile')
require('0.8.28+' in subprocess.check_output([solc,'--version'],text=True), 'compiler')
expected = dict(UTC_OFFSET_MINUTES=480, SETTLEMENT_DELAY=180, UNUSED_REFUND_DELAY=15_552_000,
                DISPLAY_LIFETIME=120, MAX_REFUND_UNITS=50)
constants = {v.name:int(str(v.expression)) for v in c.state_variables if v.is_constant and v.name in expected}
require(constants == expected, 'policy constants')
functions = {f.name:f for f in c.functions_declared}
require([str(n.expression) for n in functions['contractVersion'].nodes if n.expression]==['4'], 'version')
records = {s.name:{v.name:str(v.type) for v in s.elems_ordered} for s in c.structures if 'Accounting' in s.name}
for method,kind in [('accounting','Accounting'), ('getStoreAccounting','Accounting'), ('getBatchAccounting','BatchAccounting')]:
    require(list(map(str,functions[method].return_type))==[name+'.'+kind], method)
    categories = ['claimed','handedOver','settled','refundPending','refunded']
    if kind == 'Accounting':
        categories += ['funded','available']
    fields = {k+suffix for k in categories for suffix in ('Amount','Quantity')}
    if kind=='Accounting':
        fields.add('liability')
    require(records[kind] == {k:'uint256' for k in fields}, kind)
unit = c.compilation_unit.crytic_compile_compilation_unit.source_units[c.source_mapping.filename]
runtime = bytes.fromhex(unit.bytecode_runtime(name).removeprefix('0x'))
require(len(runtime)>0, 'empty compile')
files = {}
for contract in ['ProductCatalog','ProductFunding',name]:
    path = Path('contracts',contract+'.sol')
    require(sl.get_contract_from_name(contract)[0] in [c]+c.inheritance, contract)
    files[str(path)] = hashlib.sha256(path.read_bytes()).hexdigest()
pins = {}
for label, bytecode in [('bytecode',bytes.fromhex(unit.bytecode_init(name).removeprefix('0x'))),
                        ('deployedBytecode',runtime)]:
    digest = hashlib.sha256(bytecode).hexdigest()
    require('SHA256 ' + name + ' ' + label + ' ' + digest in
            Path('escrow-digests.sha256').read_text().splitlines(), label + ' pin')
    pins[label] = digest
print(json.dumps(dict(escrowSHA256=pins,slither=version('slither-analyzer'),solc=settings['solc_version'],sourceSHA256=files,
                      constants=constants,contractVersion=4,accountingFields=records,
                      optimizedRuntimeBytes=len(runtime),compiledDefinitionsIncludingDependencies=len(sl.contracts),
                      checks='policy literals, inheritance, accounting schema, compilation size and both V4 pins'),indent=2))
