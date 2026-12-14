"""From mvp-contracts: check read-only V4 accounting projections on valid ledgers.
Uses the compiled Slither expression tree and follows each supported control-flow path.
No network, private state, fuzz inputs or contract deployments are required.
"""
from hashlib import sha256
from importlib.metadata import version
import json
import os
from pathlib import Path

from slither import Slither
from slither.core.expressions.binary_operation import BinaryOperation
from z3 import Int, IntVal, Or, Solver, simplify, sat, unsat

MAX = 2**256 - 1
NAME = 'ProductEscrowV4'
project = Slither('contracts/'+NAME+'.sol', solc=os.environ['FOUNDRY_SOLC'],
                  compile_force_framework='solc',
                  solc_remaps=['@openzeppelin/contracts/=node_modules/@openzeppelin/contracts/'],
                  solc_args='--optimize --optimize-runs 200 --evm-version cancun')
contract, = project.get_contract_from_name(NAME)
functions = {f.name: f for f in contract.functions}
report = {'slither': version('slither-analyzer'), 'z3': version('z3-solver'),
          'sources': {}, 'proofs': []}


def require(ok, label):
    if not ok:
        raise ValueError(label)


for c in [contract] + contract.inheritance:
    if c.name not in (NAME, 'ProductCatalog', 'ProductFunding'):
        continue
    report['sources'][c.name] = {
        'sha256': sha256(Path('contracts', c.name+'.sol').read_bytes()).hexdigest(),
        'declaredFunctions': len(c.functions_declared),
        'declaredEvents': len(c.events_declared),
    }
unit = contract.compilation_unit.crytic_compile_compilation_unit.source_units[contract.source_mapping.filename]
pins = Path('escrow-digests.sha256').read_text().splitlines()
for kind, hexcode in [('bytecode', unit.bytecode_init(NAME)), ('deployedBytecode', unit.bytecode_runtime(NAME))]:
    bytecode = bytes.fromhex(hexcode.removeprefix('0x'))
    h = sha256(bytecode).hexdigest()
    require('SHA256 '+NAME+' '+kind+' '+h in pins, kind)
    report[kind] = {'bytes': len(bytecode), 'sha256': h}
require([str(n.expression) for n in functions['liability'].nodes if n.expression] ==
        ['_outstandingAmount'], 'liability getter changed')

# Derived from a partition of legal balances, independently of the getter implementation.
def partition(suffix, closed):
    labels = ('available', 'claimed', 'handedOver', 'settled', 'refundPending', 'refunded')
    values = {key: Int(key+suffix) for key in labels}
    if closed is not None:
        for key in (('available','claimed') if closed else ('refundPending',)):
            values[key] = IntVal(0)
    values['funded'] = sum(values.values())
    return values


def obligation(method, closed):
    batch = method == 'getBatchAccounting'
    fields, expected, symbols, constraints = {}, {}, {}, []
    for suffix in ('Quantity', 'Amount'):
        if batch and suffix == 'Amount':
            continue
        v = partition(suffix, closed)
        constraints.extend(x >= 0 for x in v.values())
        constraints.append(v['funded'] <= MAX)
        if batch:
            price = Int('unitPrice')
            constraints.extend([price > 0, price <= MAX, v['funded'] > 0, v['funded'] * price <= MAX])
            symbols.update({'batch.quantity': v['funded'], 'batch.unitPrice': price,
                            '_batchRefundedQuantity[batchId]': v['refunded']})
            for label in ['handedOver', 'settled', 'claimed']:
                symbols['counters.'+label+'Quantity'] = v[label]
            for label in ['claimed','handedOver','settled','refunded','refundPending']:
                expected[label+'Quantity'] = v[label]
                expected[label+'Amount'] = v[label] * price
        else:
            expected.update({key+suffix: val for key,val in v.items()})
            if suffix == 'Amount':
                expected['liability'] = sum(v[k] for k in ['available','claimed','handedOver','refundPending'])
            if closed is None:
                symbols['totalFunded'+suffix] = v['funded']
                for key in ['claimed','handedOver','settled','refunded','refundPending']:
                    symbols['_'+key+suffix] = v[key]
            else:
                symbols['funded.'+suffix.lower()] = v['funded']
                symbols['counters.delivered'+suffix] = v['handedOver'] + v['settled']
                for key in ['settled','refunded','claimed']:
                    symbols['counters.'+key+suffix] = v[key]
    if closed is None:
        # Relation is a precondition on the stored total, not a proof of all updates.
        symbols['liability()'] = symbols['totalFundedAmount'] - symbols['_settledAmount'] - symbols['_refundedAmount']
    fields.update({key: IntVal(0) for key in expected})
    bounds = []

    def translate(expr):
        if isinstance(expr, BinaryOperation):
            left, right = translate(expr.expression_left), translate(expr.expression_right)
            op = str(expr.type)
            require(op in ('-', '*'), 'unexpected operation '+op)
            val = left - right if op == '-' else left * right
            bounds.extend([val < 0, val > MAX])
            return val
        key = str(expr)
        return fields[key[6:]] if key.startswith('value.') else symbols[key]

    f = functions[method]
    require(f.view and {v.name for v in f.return_type[0].type.elems_ordered} == set(expected), method)
    node = f.entry_point
    seen = set()
    while True:
        require(node.node_id not in seen, 'unexpected loop')
        seen.add(node.node_id)
        expr = node.expression
        kind = node.type.name
        if kind == 'RETURN':
            require(str(expr) == 'value', 'return')
            break
        if kind == 'IF':
            cond = str(expr)
            if batch and cond == 'batch.payer == address(0)':
                node = node.son_false  # Existing batches only.
            else:
                require(cond == ('storeClosed[batch.storeId]' if batch else 'storeClosed[storeId]'), cond)
                node = node.son_true if closed else node.son_false
            continue
        if kind == 'EXPRESSION':
            key = str(expr.expression_left)
            require(key.startswith('value.') and key[6:] in fields and str(expr.type) == '=', key)
            fields[key[6:]] = translate(expr.expression_right)
        elif kind == 'VARIABLE':
            require(str(expr) in ('batch = getBatch(batchId)', 'counters = _batchLifecycle[batchId]',
                                  'funded = _storeFunding[storeId]', 'counters = _storeLifecycle[storeId]'), str(expr))
        else:
            require(kind in ('ENTRYPOINT', 'ENDIF'), kind)
        node, = node.sons
    solver = Solver()
    solver.set(timeout=15000)
    solver.add(*constraints)
    require(solver.check() == sat, 'empty or unknown domain')
    discrepancies = [simplify(fields[k] != v) for k,v in expected.items()]
    solver.add(Or(*(discrepancies + bounds)))
    outcome = solver.check()
    require(outcome == unsat, method+' unproven '+str(outcome))
    report['proofs'].append(dict(method=method, closed=closed, fields=len(expected),
                                 rangeChecks=len(bounds), domain='sat', disagreement='unsat'))


obligation('accounting', None)
for projection in ('getStoreAccounting', 'getBatchAccounting'):
    for state in (False, True):
        obligation(projection, state)
print(json.dumps(report, indent=2))
