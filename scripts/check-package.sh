#!/usr/bin/env bash
set -euo pipefail

archive=$(npm pack --silent)
# Use the locked dependencies from npm ci, but resolve the kit from the tarball.
consumer=$(mktemp -d "$PWD/consumer.XXXXXXXX")
trap 'rm -rf "$consumer"' EXIT
kit="$consumer/node_modules/@swarm-deploy/uikit"
mkdir -p "$kit"
tar -xzf "$archive" -C "$kit" --strip-components=1
test -s "$kit/LICENSE"
node - "$kit" <<'JS'
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const kit = process.argv[2]
assert(!existsSync(kit + '/src'), 'Unexpected src/ in the release archive')
for (const path of Object.keys(require(kit + '/package.json').exports)) {
  assert(!/^\.\/source(\/|$)/.test(path), `Unexpected source export: ${path}`)
}
JS

cd "$consumer"
echo '{"type":"module"}' > package.json
echo '<div id="app"></div><script type="module" src="./main.ts"></script>' > index.html
cat > main.ts <<'TS'
import { createApp, h } from 'vue'
import { AppCodeBlock, SwarmUI } from '@swarm-deploy/uikit'
import '@swarm-deploy/uikit/style.css'

createApp({ render: () => h(AppCodeBlock, { code: 'hello' }) }).use(SwarmUI).mount('#app')
TS
tsc --ignoreConfig --noEmit --strict --skipLibCheck --target es2022 --module esnext --moduleResolution bundler --types vite/client main.ts
vite build
