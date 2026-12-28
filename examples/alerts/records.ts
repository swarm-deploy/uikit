import type ru from './ru.json'

export type Locale = 'ru' | 'en'
type Kind = keyof typeof ru.types
export type Alert = {
  id: string
  resource: string
  kind: Kind
  status: 'open' | 'resolved'
  count: number
  updated: number
  opened: number
  message: Record<Locale, string>
}
const node = 'node_disconnected',
  sync = 'sync_failed',
  git = 'git_repository_unavailable'
const drift = 'service_drift',
  messenger = 'messenger_unavailable',
  config = 'messenger_misconfigured'
const records: [Kind, string, number, number, number, boolean, string, string][] = [
  [node, 'worker-03', 2, 14, 3, true, 'Узел Swarm не готов к работе', 'Swarm node is not ready'],
  [
    sync,
    'payments_api',
    9,
    25,
    5,
    true,
    'Не удалось получить образ payments/api:2.8.1',
    'Failed to pull image payments/api:2.8.1',
  ],
  [
    git,
    'prod-infra',
    17,
    7,
    2,
    false,
    'Превышено время ожидания ответа от Git',
    'Timed out waiting for the Git server',
  ],
  [
    drift,
    'storefront_web',
    31,
    31,
    1,
    true,
    'Число реплик отличается от заданного в Git',
    'Replica count differs from the configuration in Git',
  ],
  [
    messenger,
    'telegram',
    53,
    12,
    4,
    false,
    'Не удалось отправить уведомление в Telegram',
    'Could not deliver a Telegram notification',
  ],
  [node, 'worker-02', 92, 3, 1, false, 'Узел Swarm снова подключён', 'Swarm node reconnected'],
  [
    sync,
    'gateway_nginx',
    144,
    16,
    2,
    false,
    'Не найден конфиг nginx.conf',
    'Config nginx.conf was not found',
  ],
  [node, 'manager-01', 221, 4, 1, false, 'Узел Swarm снова подключён', 'Swarm node reconnected'],
  [git, 'prod-infra', 398, 19, 3, false, 'Git вернул ошибку авторизации', 'Git authentication failed'],
  [
    sync,
    'reports_worker',
    620,
    4,
    1,
    false,
    'Истекло время ожидания запуска задачи',
    'Timed out waiting for task startup',
  ],
  [config, 'telegram', 812, 26, 6, false, 'Неверный идентификатор чата', 'Invalid chat ID'],
  [
    drift,
    'analytics_background-processing-worker-eu-west-01',
    1060,
    5,
    1,
    false,
    'Версия образа отличается от указанной в Git',
    'Image version differs from the one configured in Git',
  ],
  [node, 'worker-03', 1260, 8, 2, false, 'Узел Swarm снова подключён', 'Swarm node reconnected'],
  [
    sync,
    'payments_api',
    1490,
    13,
    4,
    false,
    'Реестр образов временно недоступен',
    'Image registry temporarily unavailable',
  ],
  [
    git,
    'platform-infra',
    1707,
    29,
    3,
    false,
    'Превышено время ожидания ответа от Git',
    'Timed out waiting for the Git server',
  ],
  [
    sync,
    'notify_worker',
    2446,
    8,
    2,
    false,
    'Не найден секрет smtp-password',
    'Secret smtp-password not found',
  ],
  [node, 'worker-01', 2550, 22, 3, false, 'Узел Swarm снова подключён', 'Swarm node reconnected'],
  [drift, 'billing_api', 2898, 4, 1, false, 'Изменены ограничения памяти', 'Memory constraints have changed'],
]

export function sampleAlerts(now: number): Alert[] {
  return records.map(([kind, resource, offset, duration, count, open, ru, en], index) => {
    const updated = now - offset * 60000
    return {
      id: String(1078 - index),
      resource,
      kind,
      status: open ? 'open' : 'resolved',
      count,
      updated,
      opened: updated - duration * 60000,
      message: { ru, en },
    }
  })
}

export const advice: Record<Kind, Record<Locale, string>> = {
  [node]: {
    ru: 'Проверьте доступность узла с менеджера Swarm и журнал Docker на узле. Сопоставьте время отключения с перезапусками задач.',
    en: 'Check the node from the Swarm manager and inspect the Docker daemon logs. Compare disconnection times with task restarts.',
  },
  [sync]: {
    ru: 'Сверьте образ, конфиги и секреты в последнем коммите с ошибкой развёртывания. Проверьте доступность зависимостей со стороны узла.',
    en: 'Compare the image, configs and secrets in the latest commit with the deployment error. Check dependency availability from the node.',
  },
  [git]: {
    ru: 'Проверьте доступность Git из контейнера swarm-deploy и время последнего успешного чтения репозитория.',
    en: 'Check Git connectivity from the swarm-deploy container and the last successful fetch time.',
  },
  [drift]: {
    ru: 'Сравните спецификацию сервиса в Swarm с последней принятой конфигурацией Git. Уточните, не приостанавливали ли синхронизацию.',
    en: 'Compare the Swarm service spec with the last accepted Git configuration and check for a sync pause.',
  },
  [messenger]: {
    ru: 'Проверьте подключение к API Telegram из swarm-deploy. Ошибка доставки сама по себе не указывает на сбой сервиса бота.',
    en: 'Check the Telegram API connection from swarm-deploy. A delivery error alone does not implicate the bot service.',
  },
  [config]: {
    ru: 'Сверьте идентификатор чата в конфигурации уведомлений и проверьте доступ бота к чату.',
    en: 'Verify the chat ID in the notification configuration and check bot access to the chat.',
  },
}

export type Filters = { status: string; kind: string; resource: string; text: string }
export function selectAlerts(
  rows: Alert[],
  filters: Filters,
  labels: typeof ru.types,
  lang: Locale,
  newest: boolean,
) {
  const q = filters.text.trim().toLocaleLowerCase(lang)
  return rows
    .filter(
      (a) =>
        (!filters.kind || a.kind === filters.kind) &&
        (!filters.status || a.status === filters.status) &&
        (!filters.resource || a.resource === filters.resource) &&
        [a.resource, labels[a.kind], a.message[lang], a.kind, a.id].some((s) =>
          s.toLocaleLowerCase(lang).includes(q),
        ),
    )
    .sort((a, b) => (newest ? b.updated - a.updated : a.updated - b.updated))
}
