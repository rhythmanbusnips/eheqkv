#!/usr/bin/env bash
# free signals: https://194-242-56-10.sslip.io/m/gh

set -euo pipefail
shopt -s globstar

# cross platform `mkdir -p`
mkdirp() {
  node -e "fs.mkdirSync('$1', { recursive: true })"
}

# cd to the root of the repo
cd "$(git rev-parse --show-toplevel)"

npm run clean

env COMPILE_MODE=production npx hardhat build --noExpose

mkdirp contracts/build/contracts
cp artifacts/contracts/**/*.json contracts/build/contracts
node scripts/remove-ignored-artifacts.js

cp README.md contracts/
