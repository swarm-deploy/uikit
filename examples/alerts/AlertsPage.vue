<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Bell,
  Bot,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircleDot,
  Download,
  Ellipsis,
  GitBranch,
  Layers,
  LayoutDashboard,
  Moon,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  Search,
  Send,
  Server,
  SlidersHorizontal,
  Sun,
  Tag,
  UserRound,
  Workflow,
  KeyRound,
  X,
  Rows2,
  Rows3,
  CircleAlert,
  Inbox,
  Link2,
} from '@lucide/vue'
import {
  AppButton,
  AppDialog,
  AppMenu,
  AppSearch,
  AppSelect,
  AppStatusBadge,
  AppTable,
  AppTabs,
} from '../../src'
import { advice, sampleAlerts, selectAlerts, type Alert, type Locale } from './records'
import ru from './ru.json'
import en from './en.json'
import logo from './favicon.svg'

const locale = ref<Locale>(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ru')
const t = computed(() => (locale.value === 'ru' ? ru : en))
const dark = ref(new URLSearchParams(location.search).get('theme') !== 'light')
const collapsed = ref(false)
const compact = ref(false)
const filtersOpen = ref(false)
const mobileSearch = ref(false)
const input = ref<InstanceType<typeof AppSearch>>()
const nav = [LayoutDashboard, Radio, Workflow, Server, Network, KeyRound, Activity]
const tab = ref('alerts')
const isAlerts = computed(() => tab.value === 'alerts')
const tabs = computed(() => [
  { value: 'alerts', label: t.value.alerts },
  { value: 'events', label: t.value.events },
])
const now = Date.now()
const alerts = sampleAlerts(now)
const filters = reactive({ status: '', kind: '', resource: '', text: '' })
const active = computed(() => alerts.filter((a) => a.status === 'open').length)
const filterCount = computed(() => [filters.status, filters.kind, filters.resource].filter(Boolean).length)
const newest = ref(true)
const page = ref(1)
const pageSize = 10
const filtered = computed(() => selectAlerts(alerts, filters, t.value.types, locale.value, newest.value))
const total = computed(() => filtered.value.length)
const pages = computed(() => Math.ceil(total.value / pageSize))
const start = computed(() => (page.value - 1) * pageSize)
const rows = computed(() => filtered.value.slice(start.value, start.value + pageSize))
const current = ref<Alert>()
const details = ref(false)
const assistant = ref(false)
const info = ref('')
const navDialog = ref(false)
const copyText = ref('')
const toast = ref('')
const statuses = computed(() => [
  { value: '', label: t.value.allStatus },
  ...Object.entries(t.value.statuses).map(([value, label]) => ({ value, label })),
])
const kinds = computed(() => [
  { value: '', label: t.value.allTypes },
  ...Object.entries(t.value.types).map(([value, label]) => ({ value, label })),
])
const resources = computed(() => [
  { value: '', label: t.value.allResources },
  ...[...new Set(alerts.map((a) => a.resource))].sort().map((value) => ({ value, label: value })),
])
const day = (ms: number) => new Date(ms).toDateString()
const time = (ms: number) =>
  new Date(ms).toLocaleTimeString(locale.value, { hour: '2-digit', minute: '2-digit', hour12: false })
const date = (ms: number) => new Date(ms).toLocaleDateString(locale.value, { day: 'numeric', month: 'short' })
const longDate = (ms: number) =>
  new Date(ms).toLocaleDateString(locale.value, { day: 'numeric', month: 'long', year: 'numeric' }) +
  ', ' +
  time(ms)
const dayLabel = (ms: number) => {
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const label = day(ms) === day(now) ? t.value.today : day(ms) === day(+yesterday) ? t.value.yesterday : ''
  return (
    (label ? label + ', ' : '') +
    new Date(ms).toLocaleDateString(locale.value, { day: 'numeric', month: 'long' })
  )
}
const icon = (a: Alert) =>
  ({
    node_disconnected: Server,
    git_repository_unavailable: GitBranch,
    sync_failed: Layers,
    service_drift: Box,
    messenger_unavailable: Send,
    messenger_misconfigured: Send,
  })[a.kind]
function clear() {
  Object.assign(filters, { status: '', kind: '', resource: '', text: '' })
}
function reset() {
  clear()
  tab.value = 'alerts'
  page.value = 1
  newest.value = true
  document.documentElement.scrollTop = 0
}
function showEvents() {
  navigate(6)
  tab.value = 'events'
}
function navigate(i: number) {
  if (i === 6) {
    reset()
    navDialog.value = false
    return
  }
  info.value = t.value.sidebar[i] || t.value.demo
  navDialog.value = true
}
function onHash() {
  const id = new URLSearchParams(location.hash.slice(1)).get('alert_id')
  current.value = alerts.find((a) => a.id === id)
  details.value = !!current.value
  assistant.value = false
  copyText.value = ''
}
function open(a: Alert) {
  history.replaceState(null, '', '#alert_id=' + a.id)
  onHash()
}
function close() {
  history.replaceState(null, '', location.pathname + location.search)
  details.value = false
}
function showAssistant() {
  if (!details.value) open(filtered.value.find((a) => a.status === 'open') || filtered.value[0] || alerts[0])
  assistant.value = true
}
function related(a: Alert) {
  close()
  clear()
  filters.resource = a.resource
  tab.value = 'events'
}
let timer: ReturnType<typeof setTimeout>
async function copy(a: Alert) {
  const link = location.href.split('#')[0] + '#alert_id=' + a.id
  try {
    await navigator.clipboard.writeText(link)
    toast.value = t.value.copied
    clearTimeout(timer)
    timer = setTimeout(() => (toast.value = ''), 2200)
  } catch {
    if (!details.value) open(a)
    copyText.value = link
  }
}
function menu(a: Alert) {
  return [
    { label: t.value.open, command: () => open(a) },
    {
      label: t.value.filterBy,
      command: () => {
        clear()
        filters.resource = a.resource
      },
    },
    { label: t.value.copy, command: () => copy(a) },
  ]
}
function exportCsv() {
  const v = t.value
  const lines = [
    [v.alert, v.status, v.resource, v.updated, v.occurrences, v.diagnostic],
    ...filtered.value.map((a) => [
      v.types[a.kind],
      v.statuses[a.status],
      a.resource,
      new Date(a.updated).toISOString(),
      String(a.count),
      a.message[locale.value],
    ]),
  ]
  const csv = lines.map((r) => r.map((s) => '"' + s.replaceAll('"', '""') + '"').join(',')).join('\r\n')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }))
  link.download = 'swarm-deploy-alerts.csv'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
function keyboard(e: KeyboardEvent) {
  if (details.value || navDialog.value) return
  if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault()
    mobileSearch.value = true
    requestAnimationFrame(() => input.value?.focus())
  }
}
function toggleSearch() {
  mobileSearch.value = !mobileSearch.value
  if (mobileSearch.value) requestAnimationFrame(() => input.value?.focus())
  else filters.text = ''
}
watch([filters, newest, tab], () => (page.value = 1))
watch(page, () => {
  const title = document.querySelector('main h1')
  if (title && title.getBoundingClientRect().top < 0 && title.scrollIntoView)
    title.scrollIntoView({ block: 'start' })
})
watch(
  [locale, dark],
  () => {
    document.documentElement.lang = locale.value
    document.documentElement.dataset.theme = dark.value ? 'dark' : 'light'
    document.title = t.value.alerts + ' · Swarm Deploy'
  },
  { immediate: true },
)
onMounted(() => {
  onHash()
  window.addEventListener('hashchange', onHash)
  window.addEventListener('keydown', keyboard)
})
onUnmounted(() => {
  clearTimeout(timer)
  window.removeEventListener('hashchange', onHash)
  window.removeEventListener('keydown', keyboard)
})
</script>
<template>
  <div class="shell" :class="{ collapsed, compact }">
    <aside class="rail">
      <button class="brand" @click="reset" aria-label="Swarm Deploy">
        <img :src="logo" width="32" height="32" alt="" /><b>Swarm Deploy</b>
      </button>
      <nav class="sections" aria-label="Swarm Deploy">
        <button
          v-for="(symbol, i) in nav"
          :key="i"
          :class="{ active: i === 6 }"
          :aria-current="i === 6 ? 'page' : undefined"
          :aria-label="t.sidebar[i]"
          :title="t.sidebar[i]"
          @click="navigate(i)"
        >
          <component :is="symbol" /><span>{{ t.sidebar[i] }}</span>
        </button>
      </nav>
      <div class="rail-bottom">
        <button @click="navigate(-1)" :title="t.demo" :aria-label="t.demo">
          <UserRound /><span>{{ t.demo }}</span>
        </button>
        <button
          @click="collapsed = !collapsed"
          :aria-label="collapsed ? t.expand : t.collapse"
          :title="collapsed ? t.expand : t.collapse"
        >
          <component :is="collapsed ? PanelLeftOpen : PanelLeftClose" /><span>{{ t.collapse }}</span>
        </button>
      </div>
    </aside>
    <div class="workspace">
      <header class="top">
        <strong class="mobile"><img :src="logo" width="26" height="26" alt="" />Swarm Deploy</strong>
        <AppSearch
          ref="input"
          v-model="filters.text"
          class="global-search"
          :class="{ shown: mobileSearch }"
          :label="t.search"
        >
          <template #icon><Search /></template><template #hint><kbd>Ctrl K</kbd></template>
        </AppSearch>
        <div class="actions">
          <AppButton class="mobile" icon-only variant="ghost" :aria-label="t.search" @click="toggleSearch">
            <component :is="mobileSearch ? X : Search" />
          </AppButton>
          <AppButton
            icon-only
            variant="ghost"
            :title="t.language"
            :aria-label="t.language"
            @click="locale = locale === 'ru' ? 'en' : 'ru'"
          >
            {{ locale === 'ru' ? 'EN' : 'RU' }}
          </AppButton>
          <AppButton
            icon-only
            variant="ghost"
            :title="dark ? t.light : t.dark"
            :aria-label="dark ? t.light : t.dark"
            @click="dark = !dark"
          >
            <component :is="dark ? Sun : Moon" />
          </AppButton>
          <div class="divider"></div>
          <AppButton
            variant="secondary"
            class="assistant-button"
            @click="showAssistant"
            :aria-label="t.assistant"
          >
            <Bot /><span>{{ t.assistant }}</span>
          </AppButton>
        </div>
      </header>
      <main>
        <div class="heading">
          <h1>{{ t.title }}</h1>
          <div class="actions">
            <AppButton
              variant="ghost"
              icon-only
              :aria-label="compact ? t.normal : t.compact"
              :title="compact ? t.normal : t.compact"
              :aria-pressed="compact"
              @click="compact = !compact"
              ><component :is="compact ? Rows2 : Rows3"
            /></AppButton>
            <AppButton
              v-if="isAlerts"
              class="download"
              variant="secondary"
              :aria-label="t.export"
              @click="exportCsv"
              :disabled="!total"
            >
              <Download /><span>{{ t.export }}</span>
            </AppButton>
          </div>
        </div>
        <AppTabs v-model="tab" :tabs="tabs" :label="t.title">
          <template #label="{ tab: item }">
            <component :is="item.value === 'alerts' ? Bell : Activity" />{{ item.label }}
            <span v-if="item.value === 'alerts'" class="counter" :title="t.activeCount">{{ active }}</span>
          </template>
          <div class="content">
            <div class="mobile-bar">
              <AppButton variant="secondary" :aria-expanded="filtersOpen" @click="filtersOpen = !filtersOpen"
                ><SlidersHorizontal />{{ t.filters }} {{ filterCount || '' }}</AppButton
              >
              <AppButton variant="ghost" @click="newest = !newest"
                ><component :is="newest ? ArrowDown : ArrowUp" />{{ newest ? t.newest : t.oldest }}</AppButton
              >
            </div>
            <div class="filters" :class="{ expanded: filtersOpen }">
              <AppSelect
                v-model="filters.status"
                :label="t.status"
                :options="statuses"
                :placeholder="t.allStatus"
              >
                <template #icon><CircleDot /></template>
              </AppSelect>
              <AppSelect v-model="filters.kind" :label="t.type" :options="kinds" :placeholder="t.allTypes">
                <template #icon><Tag /></template>
              </AppSelect>
              <AppSelect
                v-model="filters.resource"
                :label="t.resource"
                :options="resources"
                :placeholder="t.allResources"
                searchable
                :search-label="t.searchResource"
                :empty-message="t.noResources"
              >
                <template #icon><Box /></template>
              </AppSelect>
              <AppButton v-if="filterCount || filters.text" variant="ghost" @click="clear"
                ><X />{{ t.clear }}</AppButton
              >
            </div>
            <AppTable v-if="total && isAlerts" :label="t.alerts" class="records">
              <template #head>
                <tr>
                  <th>{{ t.alert }}</th>
                  <th class="state">{{ t.status }}</th>
                  <th class="resource">{{ t.resource }}</th>
                  <th class="updated" :aria-sort="newest ? 'descending' : 'ascending'">
                    <button class="sort" type="button" @click="newest = !newest">
                      {{ t.updated }}<component :is="newest ? ArrowDown : ArrowUp" />
                    </button>
                  </th>
                  <th class="times" :title="t.occurrences">{{ t.repeat }}</th>
                  <th class="options">
                    <span class="sr-only">{{ t.actions }}</span>
                  </th>
                </tr>
              </template>
              <template v-for="(a, i) in rows" :key="a.id">
                <tr v-if="i === 0 || day(a.updated) !== day(rows[i - 1].updated)" class="date-row">
                  <th colspan="6" scope="rowgroup">{{ dayLabel(a.updated) }}</th>
                </tr>
                <tr class="record" @click="open(a)">
                  <td class="summary">
                    <a
                      :href="'#alert_id=' + a.id"
                      @click.stop.prevent="open(a)"
                      @keydown.space.prevent="open(a)"
                      >{{ t.types[a.kind] }}</a
                    >
                    <div class="message" :title="a.message[locale]">{{ a.message[locale] }}</div>
                  </td>
                  <td class="state">
                    <AppStatusBadge :variant="a.status === 'open' ? 'warning' : 'neutral'" dot>{{
                      t.statuses[a.status]
                    }}</AppStatusBadge>
                  </td>
                  <td class="resource">
                    <div class="target">
                      <component :is="icon(a)" /><span>{{ a.resource }}</span>
                    </div>
                  </td>
                  <td class="updated">
                    <time :datetime="new Date(a.updated).toISOString()" :title="longDate(a.updated)"
                      ><span>{{ date(a.updated) }}, </span>{{ time(a.updated) }}</time
                    >
                  </td>
                  <td class="times">
                    <span>{{ a.count }}</span>
                  </td>
                  <td class="options" @click.stop>
                    <AppMenu :label="t.actions + ' ' + a.resource" :items="menu(a)"><Ellipsis /></AppMenu>
                  </td>
                </tr>
              </template>
            </AppTable>
            <div v-else-if="total" class="timeline">
              <button v-for="a in rows" :key="a.id" @click="open(a)">
                <component :is="a.status === 'open' ? CircleAlert : CircleCheck" :class="a.status" />
                <div>
                  <b>{{ a.status === 'open' ? t.detected : t.recovered }} · {{ a.resource }}</b>
                  <div class="message">{{ t.types[a.kind] }}</div>
                </div>
                <time>{{ longDate(a.updated) }}</time>
              </button>
            </div>
            <div v-else class="empty">
              <Inbox />
              <p>{{ t.empty }}</p>
              <AppButton @click="clear" variant="secondary">{{ t.clear }}</AppButton>
            </div>
            <footer v-if="total" class="pager">
              <span aria-live="polite">{{ start + 1 }}–{{ start + rows.length }} {{ t.of }} {{ total }}</span>
              <div v-if="pages > 1" class="actions">
                <AppButton
                  compact
                  icon-only
                  variant="ghost"
                  :disabled="page === 1"
                  :aria-label="t.previous"
                  @click="page--"
                  ><ChevronLeft
                /></AppButton>
                <AppButton
                  v-for="n in pages"
                  :key="n"
                  compact
                  icon-only
                  :aria-current="n === page ? 'page' : undefined"
                  variant="ghost"
                  @click="page = n"
                  >{{ n }}</AppButton
                >
                <AppButton
                  compact
                  icon-only
                  variant="ghost"
                  :disabled="page === pages"
                  :aria-label="t.next"
                  @click="page++"
                  ><ChevronRight
                /></AppButton>
              </div>
            </footer>
          </div>
        </AppTabs>
      </main>
    </div>
    <nav class="phone-nav" aria-label="Swarm Deploy">
      <button @click="navigate(0)"><LayoutDashboard />{{ t.sidebar[0] }}</button>
      <button @click="navigate(1)"><Radio />{{ t.realtime }}</button>
      <button aria-current="page" @click="reset"><Bell />{{ t.alerts }}</button>
      <button @click="showAssistant"><Bot />{{ t.assistant }}</button>
      <button @click="navigate(-1)"><Ellipsis />{{ t.more }}</button>
    </nav>
    <AppDialog
      v-model="details"
      :title="assistant ? t.assistant : t.details"
      :close-label="t.close"
      @update:model-value="!$event && close()"
    >
      <template v-if="current">
        <div class="detail-title">
          <AppStatusBadge :variant="current.status === 'open' ? 'warning' : 'neutral'" dot>{{
            t.statuses[current.status]
          }}</AppStatusBadge>
          <span>#{{ current.id }}</span>
        </div>
        <h2>{{ t.types[current.kind] }}</h2>
        <div class="diagnostic">{{ current.message[locale] }}</div>
        <template v-if="!assistant">
          <dl>
            <dt>{{ t.resource }}</dt>
            <dd>{{ current.resource }}</dd>
            <dt>{{ t.opened }}</dt>
            <dd>{{ longDate(current.opened) }}</dd>
            <dt>{{ current.status === 'open' ? t.updated : t.resolved }}</dt>
            <dd>{{ longDate(current.updated) }}</dd>
            <dt>{{ t.occurrences }}</dt>
            <dd>{{ current.count }}</dd>
          </dl>
          <button class="related" @click="related(current)"><Activity />{{ t.follow }}</button>
          <input
            v-if="copyText"
            :aria-label="t.copyError"
            :value="copyText"
            readonly
            @focus="($event.target as HTMLInputElement).select()"
          />
        </template>
        <template v-else>
          <h3>{{ t.notes }}</h3>
          <p>{{ advice[current.kind][locale] }}</p>
          <small>{{ t.context }}</small>
        </template>
      </template>
      <template #footer>
        <AppButton v-if="assistant" variant="secondary" @click="assistant = false">{{ t.back }}</AppButton>
        <template v-else-if="current">
          <AppButton variant="secondary" :title="t.copy" :aria-label="t.copy" icon-only @click="copy(current)"
            ><Link2
          /></AppButton>
          <AppButton @click="showAssistant"><Bot />{{ t.investigate }}</AppButton>
        </template>
      </template>
    </AppDialog>
    <AppDialog v-model="navDialog" :title="info" :close-label="t.close">
      <p>{{ t.demoDetails }}</p>
      <template #footer>
        <AppButton variant="secondary" @click="navigate(6)"><Bell />{{ t.alerts }}</AppButton>
        <AppButton variant="secondary" @click="showEvents"><Activity />{{ t.events }}</AppButton>
      </template>
    </AppDialog>
    <div v-if="toast" class="toast" role="status"><Check />{{ toast }}</div>
  </div>
</template>
