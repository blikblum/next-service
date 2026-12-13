import { getServiceId, inject, resolve, service } from 'next-service'
import type { Equal, Expect } from './assert'

@service
class Session {}

@service('appStore', [Session, 'config'])
class AppStore {
  constructor(public session: Session, public config: string) {}
}

class Consumer {
  @inject appStore!: AppStore
  @inject(AppStore) store!: AppStore
  @inject('appStore') namedStore!: AppStore
}

const store = resolve(AppStore)
const named = resolve('appStore')
const id = getServiceId(AppStore)
const direct = service(Session)
const decorated = service('appStore')(AppStore)

type Checks = [
  Expect<Equal<typeof store, AppStore>>,
  Expect<Equal<typeof named, any>>,
  Expect<Equal<typeof id, string>>,
  Expect<Equal<typeof direct, void>>,
  Expect<Equal<typeof decorated, void>>,
]

// @ts-expect-error AppStore has no such property
store.nonexistent
