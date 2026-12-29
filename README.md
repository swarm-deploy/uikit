# Swarm Deploy UI Kit

Vue 3.5 components, TypeScript declarations and a PrimeVue 4 preset based on Aura.

## Install a release

Install the `.tgz` asset from [GitHub Releases](https://github.com/swarm-deploy/uikit/releases) in a Vue 3.5 application and commit the lockfile.

```sh
npm install https://github.com/swarm-deploy/uikit/releases/download/v0.1.0/swarm-deploy-uikit-0.1.0.tgz
```

Import the stylesheet and register the plugin once in your entry point.

```ts
import { createApp } from 'vue'
import { SwarmUI } from '@swarm-deploy/uikit'
import '@swarm-deploy/uikit/style.css'
import App from './App.vue'

document.documentElement.dataset.theme = 'dark'
createApp(App).use(SwarmUI).mount('#app')
```

Use `data-theme="light"` or `data-theme="dark"` on the document root so that portalled menus and dialogs inherit the same colors. PrimeVue, its theme preset and styles are configured by the plugin. The host can also use the exported `swarmPreset` when registering PrimeVue separately.

## Run the example

The Alerts page is a standalone consumer in `examples/alerts`. It reads local fixtures and never contacts Docker, a cluster, a model or the Swarm Deploy API.

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the Vite URL. Use `?lang=en&theme=light` to start in English with the light theme.
Search with Ctrl+K or Cmd+K, combine the three filters and sort by update time.
Click a row to inspect the alert, copy its URL or view the resource's events.
The active tab count is the total number of open alerts. CSV export includes all filtered alerts across pages.

The example covers Alerts and associated event summaries. Other navigation destinations show a demo notice and assistant responses are static. The demo uses an independent hash for alert links and a search scoped to the sample data.

## Verify and build

```sh
npm test
npm run build:demo
npm run check:package
```

- `npm run build` type-checks and builds the library and declarations in `dist/`.
- `npm run build:demo` also builds the static example in `demo-dist/`.
- `npm run check:package` runs `npm pack` after the build, then type-checks and bundles a small Vue application against the resulting archive. It leaves the `.tgz` in the repository root.
- The demo uses locally bundled Inter fonts and Lucide icons. Attribution is in `public/THIRD_PARTY_NOTICES.txt`.

## Release a version

Update the version in `package.json` and `package-lock.json` and the installation URL above in the same PR.
After merging, push a matching tag (for example, `v0.1.0`) on the verified commit from `main`.
GitHub Actions checks the tag against the package version, reruns the tests and builds, and attaches the verified tarball to a new GitHub Release.
The package stays private in `package.json` to prevent publication to the npm registry.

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

## Choose a component

- Use `AppTable` for semantic tables. Supply its accessible `label`, the optional `colgroup` and `head` slots, and the body rows. Use `compact` for dense tables, `fixed` for fixed column widths and `summary` for key/value rows. Put `AppTableSort` inside a header row and handle its `sort` event in the view. The host chooses how to group data and which cells to combine on narrow screens.
- Pass localized text or a slot to `AppTableEmpty`. Bind `AppPagination` to the current page label, localized button labels, loading state and available directions. Handle `previous` and `next` in the host, which owns requests, retries and cursors.
- Use `AppFilterPanel` for a responsive filter row. Supply `panel-id`, `columns` and a localized `toggle-label`. The `before` and `after` slots remain visible when filters collapse.
- Use `AppSearch` for free text and `AppSelect` for a single string value. `AppMultiSelect` accepts an array of string or number keys. Each option can have a description and a separate `searchText`. Pass `clear-label` to clear the selection and `selection-label` for a translated summary. Use `:multiple="false"` for a scalar choice that must stay inside a dialog's focus order. Both controls use the same menu. Arrow keys move from search to the choices. Escape closes the menu and restores focus. A scalar `reset-option` stays available during search.
- Use `AppTabs` when the kit owns the panels. Set `keep-mounted` to preserve panel state. Use `AppTabList` with `id` and `panelId` when the application renders its own panels.
- `AppCard` and `AppPanel` provide layout slots. `AppStatusBadge` accepts a presentation variant. Use `compact` for outlined badges and combine it with `filled` for consistent status and severity labels in dense tables. Pass an optional link component to `AppButton` through `as` to keep routing in the application.
- Use `AppMenu` for a list of commands or `AppActionMenu` for slotted actions. Call the slot's `close()` before opening a dialog so the trigger can receive focus on return.
- `AppDialog` renders a standalone PrimeVue dialog. `AppModal` and `AppDrawer` share a focus stack for nested overlays. Provide a localized `close-label` and link the heading via `labelledby`. `useTopDialog()` reports the active entry for host context.

Keep domain statuses, service operations, translations and navigation in the host application.

## Copy, hints and gestures

- Pass localized `label` and `copied-label` to `AppCopyButton`. Set `show-label` for a text button. A null value disables copying. An empty string is valid. Custom actions can await the boolean result of `copyText(value)`.
- `AppTooltip` renders its trigger directly. Pass a localized `text`, use `as="button"` with `type="button"` for actions or add `tabindex="0"` for a focusable label. Use `placement="top"` to prefer the upper edge.
- Use `AppInfoPopover` for help that stays open after a click. Supply `id`, `label` and the help text in the default slot. In dialogs that manage Escape, set `:handle-escape="false"`, track `open-change` and call `close()` before dismissing the dialog.
- Give `AppNotice` a `role` and optional localized `close-label`. Handle `close` in the host. A `floating` notice uses the document body and respects `--sd-mobile-navigation-height`.
- Call `useLongPress(openById)` once per list and apply `v-bind="bindLongPress(item.id)"` to each touch target. Keep a keyboard-accessible action available. Pass `opened-by-hold` to the drawer when the gesture opens it.

## Display code

```vue
<AppCodeBlock
  :code="source"
  language="yaml"
  line-numbers
  wrap
  copyable
  :copy-label="t('copy')"
  :copied-label="t('copied')"
/>
```

Choose `yaml`, `json` or plain `text` (default). The copy action needs both localized labels and copies the original string. Omit `wrap` to scroll long lines horizontally. Keep editable inputs and any masking of sensitive data in the host.

## License

[Apache-2.0](LICENSE)
