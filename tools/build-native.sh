#!/bin/bash
# Tests native/ and builds it to src/native/textures.wasm. Commit the result: deploys do not run Blood.
# Needs Blood (https://github.com/anomalyco/blood) and either wasm-ld with clang, or Zig (ZIG=/path/to/zig).
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"; export PATH="$HOME/.blood/bin:$PATH"
cd "$root/native"
blood test
blood check
blood lint
if ! command -v wasm-ld >/dev/null; then export BLOOD_CC="$root/tools/zig/clang" BLOOD_WASM_LD="$root/tools/zig/wasm-ld"; command -v "${ZIG:-zig}" >/dev/null || { echo "Install Zig or LLVM first, or set ZIG=/path/to/zig" >&2; exit 1; }; fi
blood build gle.textures.root --target wasm32-unknown-unknown --emit cdylib -o "$root/src/native/textures.wasm"
chmod 644 "$root/src/native/textures.wasm"; ls -l "$root/src/native/textures.wasm"
