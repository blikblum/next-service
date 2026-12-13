import { container, registry, resolve } from 'next-service'
import type { Equal, Expect } from './assert'

class AppStore {
  currentUser = 'Luiz'
}

declare module 'next-service' {
  interface ServiceMap {
    appStore: AppStore
    sessionStore: { active: boolean }
  }
}

declare const key: string
const store = resolve('appStore')
const session = resolve('sessionStore')
const byClass = resolve(AppStore)
const unknown = resolve('unknown')
const dynamic = resolve(key)

type Checks = [
  Expect<Equal<typeof store, AppStore>>,
  Expect<Equal<typeof session, { active: boolean }>>,
  Expect<Equal<typeof byClass, AppStore>>,
  Expect<Equal<typeof container.appStore, AppStore>>,
  Expect<Equal<typeof registry.container.appStore, AppStore>>,
  Expect<Equal<typeof unknown, any>>,
  Expect<Equal<typeof dynamic, any>>,
  Expect<Equal<typeof container.unknown, any>>,
]

// @ts-expect-error The registered service has no such property
store.nonexistent
// @ts-expect-error The container preserves the registered instance type
registry.container.appStore.nonexistent

registry.service('anotherStore', AppStore)
container.$list()
