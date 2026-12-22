#!/usr/bin/env bash
set -e

echo "Enabling corepack to enforce pnpm@10.26.1..."
corepack enable
corepack prepare pnpm@10.26.1 --activate

echo "pnpm version: $(pnpm --version)"
