#!/usr/bin/env bash
# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh

set -euo pipefail

npm run generate
git diff -R --exit-code
