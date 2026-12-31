#!/usr/bin/env python3
"""Offline V4 verification. Run with --full in a Python 3.12 Slither + Z3 venv for all checks."""
import argparse
from hashlib import sha256
from importlib.metadata import version
import json
import os
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parents[1]
SKILL = HERE.parent / ".agents/skills/verify-mealforward/scripts"
FORGE = "1.9.0"
REMAPPING = "@openzeppelin/contracts/=node_modules/@openzeppelin/contracts/"
# No deployment credentials, RPC URLs or user-supplied Forge overrides in test subprocesses.
ENV = {name: os.environ[name] for name in ("HOME", "PATH", "TMPDIR", "LANG", "LC_ALL") if name in os.environ}
ENV["FOUNDRY_OFFLINE"] = "true"


def check(ok, label):
    if not ok:
        raise SystemExit("Verification failed: " + label)


def run(*args, env=ENV):
    return subprocess.check_output(args, cwd=HERE, env=env, text=True)


def preflight():
    check(run("forge", "--version").splitlines()[0] == "forge Version: " + FORGE, "Forge version")
    cfg = json.loads(run("forge", "config", "--json"))
    expected = dict(src="contracts", test="test", solc="0.8.28", optimizer=True, optimizer_runs=200,
                    out="out", evm_version="cancun", offline=True, ffi=False, eth_rpc_url=None,
                    auto_detect_remappings=False, remappings=[REMAPPING])
    for key, value in expected.items():
        check(cfg.get(key) == value, "Foundry profile " + key)
    check(cfg["chain_id"] in [31337, "anvil-hardhat"], "local chain")
    oz = json.loads((HERE / "node_modules/@openzeppelin/contracts/package.json").read_text())
    check(oz["version"] == "5.6.1", "OpenZeppelin version")
    return {**expected, "chain_id": 31337, "forge": FORGE, "openzeppelin": oz["version"]}


def forge_tests(full, seed):
    runs = 1024 if full else 256
    # Collect Forge diagnostics separately as structured data, even on cached builds.
    run("forge", "build", "--offline", "--no-lint")
    lint = {}
    for line in run("forge", "lint", "--offline", "--json").splitlines():
        item = json.loads(line)
        check(item["level"] in ("warning", "note"), "Forge diagnostics")
        path = item["spans"][0]["file_name"]
        lint.setdefault(path, {}).setdefault(item["code"]["code"], []).append(item["spans"][0]["line_start"])
    for codes in lint.values():
        for lines in codes.values():
            lines.sort()
    pins = run("node", "scripts/escrow-digests.mjs")
    check(pins == (HERE / "escrow-digests.sha256").read_text(), "bytecode pins")
    args = [] if full else ["--match-contract", "^ProductEscrowV4"]
    suites = json.loads(run("forge", "test", "--offline", "--fuzz-seed", seed, "--fuzz-runs", str(runs),
                            "--json", *args))
    fuzz, invariants, passed = {}, {}, {}
    for name, suite in suites.items():
        contract = name.split(":")[-1]
        passed[contract] = len(suite["test_results"])
        for name, outcome in suite["test_results"].items():
            label = f"{contract}.{name}"
            check(outcome["status"] == "Success", label)
            kind = outcome["kind"]
            if "Fuzz" in kind:
                fuzz[label] = kind["Fuzz"]["runs"]
                check(fuzz[label] == runs, label + " input count")
            if "Invariant" in kind:
                campaign = kind["Invariant"]
                check(campaign["reverts"] == 0, label + " reverts")
                metrics = list(campaign["metrics"].values())
                check(len(metrics) == 1 and metrics[0]["calls"] == campaign["calls"]
                      and metrics[0]["discards"] == 0 and metrics[0]["reverts"] == 0, label + " coverage")
                invariants[label] = {"runs": campaign["runs"], **metrics[0]}
    check(passed.get("ProductEscrowV4SafetyTest", 0) >= 7 and len(fuzz) >= (16 if full else 8), "fuzz suites")
    for label, minimum in [("ProductEscrowV4LifecycleTest.invariant_unitModelMatchesEveryBalance()", 4096),
                           ("ProductEscrowV4LedgerTest.invariant_twoStoreBalances()", 2048)]:
        check(invariants.get(label, {}).get("calls", 0) >= minimum, label)
    return dict(seed=seed, passed=sum(passed.values()), bySuite=passed, fuzz=fuzz,
                invariants=invariants, escrowPins=pins.splitlines(), lint=lint)


def local_solc():
    home = Path.home()
    candidates = [home / root / "0.8.28/solc-0.8.28" for root in (".svm", "Library/Application Support/svm")]
    if os.environ.get("FOUNDRY_SOLC"):
        candidates = [Path(os.environ["FOUNDRY_SOLC"])]
    solc = next((p for p in candidates if p.is_file() and p.is_absolute()), None)
    check(solc and "Version: 0.8.28+" in run(str(solc), "--version"), "set FOUNDRY_SOLC to local solc 0.8.28")
    return str(solc)


def static_checks():
    solc = local_solc()
    # Crytic Compile also consults the Foundry environment when resolving the compiler.
    os.environ.clear()
    os.environ.update(ENV, FOUNDRY_SOLC=solc)
    from slither import Slither
    from slither.detectors import all_detectors as lint
    check(version("slither-analyzer") == "0.11.6" and version("z3-solver") == "4.12.6.0", "Slither/Z3 versions")
    project = Slither("contracts/ProductEscrowV4.sol", solc=solc, solc_remaps=[REMAPPING],
                      compile_force_framework="solc", exclude_dependencies=True, filter_paths="node_modules",
                      solc_args="--optimize --optimize-runs 200 --evm-version cancun")
    escrow, = project.get_contract_from_name("ProductEscrowV4")
    immutable = sorted(v.name for v in escrow.state_variables if v.is_immutable)
    check(immutable == ["asset", "claimAuthority", "policySeconds", "redemptionAuthority"], "immutable configuration")

    # Check intended capabilities on the compiled inherited implementation.
    required = {
        "registerStore": set(), "publish": {"_owner"}, "setListed": {"_owner"}, "supplement": {"_owner"},
        "fund": {"_consumeInventory"}, "closeStore": {"_owner"}, "refundUnused": {"_payUnused"},
        "claim": {"_overlapsService"}, "expire": {"_expire"}, "redeem": {"_owner", "_active", "_overlapsService"},
        "settle": {"_active", "batchReceiver"},
    }
    mutations = [f for f in escrow.functions_entry_points if not (f.view or f.pure or f.is_constructor)]
    check(sorted(f.name for f in mutations) == sorted(required), "V4 mutating interface")
    for f in mutations:
        check("nonReentrant" in {m.name for m in f.modifiers}, f.name + " reentrancy guard")
        needed = required[f.name] | (set() if f.name == "expire" else {"_original", "_complete"})
        calls = {ir.function.name for ir in f.all_internal_calls() if hasattr(ir, "function")}
        check(needed <= calls, f.name + " required calls")
    detectors = (lint.UnimplementedFunctionDetection, lint.UnusedStateVars, lint.DeadCode,
                 lint.CouldBeConstant, lint.CouldBeImmutable)
    for detector in detectors:
        project.register_detector(detector)
    results = project.run_detectors()
    check(len(results) == len(detectors), "lint coverage")
    lint_counts = {d.ARGUMENT: len(r) for d, r in zip(detectors, results)}
    check(not any(lint_counts.values()), "Slither lint " + str(lint_counts))
    # The existing checker reads compiled getter expressions and validates all five paths.
    proof = json.loads(run(sys.executable, "-I", str(SKILL / "check-v4-math.py"),
                           env={**ENV, "FOUNDRY_SOLC": solc}))
    check(len(proof["proofs"]) == 5 and all(p["domain"] == "sat" and p["disagreement"] == "unsat"
                                            for p in proof["proofs"]), "ledger read models")
    check(0 < proof["deployedBytecode"]["bytes"] <= 24576, "runtime size")
    return dict(immutable=immutable, nonReentrant=sorted(required), slitherLint=lint_counts, ledger=proof)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true", help="All contracts, 1024 fuzz runs each, Slither and Z3")
    parser.add_argument("--seed", default="0x1214", help="reproducible Forge fuzz seed")
    args = parser.parse_args()
    os.chdir(HERE)
    report = {"profile": preflight(), "scope": "full" if args.full else "V4"}
    report["sources"] = {name: sha256(Path(name).read_bytes()).hexdigest() for name in (
        "scripts/verify-v4.py", "test/ProductEscrowV4Lifecycle.t.sol", "test/ProductEscrowV4Safety.t.sol",
        "contracts/ProductEscrowV4.sol", "contracts/ProductFunding.sol", "contracts/ProductCatalog.sol",
        "foundry.toml", "package-lock.json"
    )}
    report["forge"] = forge_tests(args.full, args.seed)
    if args.full:
        report["sources"]["../.agents/skills/verify-mealforward/scripts/check-v4-math.py"] = sha256(
            (SKILL / "check-v4-math.py").read_bytes()).hexdigest()
        report["static"] = static_checks()
    print(json.dumps(report, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
