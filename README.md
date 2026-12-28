# Swarm Deploy UI Kit

Vue 3.5 components, TypeScript declarations and a PrimeVue 4 preset based on Aura.
The Alerts page is a standalone consumer in `examples/alerts`. It reads local fixtures and never contacts Docker, a cluster, a model or the Swarm Deploy API.

## Run the example

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the Vite URL. Use `?lang=en&theme=light` to start in English with the light theme.
Search with Ctrl+K or Cmd+K, combine the three filters and sort by update time.
Click a row to inspect the alert, copy its URL or view the resource's events.
The active tab count is the total number of open alerts. CSV export includes all filtered alerts across pages.

The example covers Alerts and associated event summaries. Other navigation destinations show a demo notice and assistant responses are static. The prototype uses an independent hash for alert links and a search scoped to the sample data.

## Verify and build

```sh
npm test
npm run build:demo
npm pack
```

- `npm run build` type-checks and builds the library and declarations in `dist/`.
- `npm run build:demo` also builds the static example in `demo-dist/`.
- `npm pack` produces an installable local tarball. Publication is disabled for this prototype.
- The demo uses locally bundled Inter fonts and Lucide icons. Attribution is in `public/THIRD_PARTY_NOTICES.txt`.

## Use a pinned source revision

For Vue applications that compile single-file components with Vite, install a GitHub archive by full commit SHA.
Commit the resulting lockfile. No release or local checkout of the library is required.

```sh
npm install "https://codeload.github.com/swarm-deploy/uikit/tar.gz/$UIKIT_COMMIT"
```

```ts
import { SwarmUI } from '@swarm-deploy/uikit/source/plugin'
import { AppSelect, AppTable } from '@swarm-deploy/uikit/source'
```

Register the plugin once with `app.use(SwarmUI)`. The source plugin imports the base stylesheet.
Keep the source package out of Vite dependency pre-bundling and inline it in Vitest so the Vue plugin compiles its components.

## Use the built library

Install the packed tarball in a Vue 3.5 application and register the theme once.

```ts
import { createApp } from 'vue'
import { SwarmUI } from '@swarm-deploy/uikit'
import '@swarm-deploy/uikit/style.css'
import App from './App.vue'

document.documentElement.dataset.theme = 'dark'
createApp(App).use(SwarmUI).mount('#app')
```

Use `data-theme="light"` or `data-theme="dark"` on the document root so that portalled menus and dialogs inherit the same colors. PrimeVue, its theme preset and styles are configured by the plugin. The host can also use the exported `swarmPreset` when registering PrimeVue separately.

The public controls are `AppButton`, `AppSearch`, `AppSelect`, `AppStatusBadge`, `AppTabs`, `AppMenu`, `AppDialog` and `AppTable`. The select currently handles single string values. The table provides semantic HTML and slots. Grouping by date and choosing which fields to keep on narrow screens belong to the example. Domain statuses, translations, fixtures, navigation and CSV generation stay out of the kit.

This is an experimental component API. Integration with the main Swarm Deploy frontend requires checking its existing global button styles, multi-select behavior, focus handling and i18n.
