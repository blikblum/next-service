import Bottle = require('bottlejs')

export type Class = {
  new (...args: any[]): any
}

/** Augment this interface with service IDs and their instance types. */
export interface ServiceMap {}

export type ServiceContainer = Bottle.IContainer<string> & ServiceMap
export const registry: Bottle<string> & { container: ServiceContainer }
export const container: ServiceContainer

/** Register a class using its name as the service ID. */
export function service(target: Class): void
/** Register a class with an explicit ID and optional constructor dependencies. */
export function service(
  serviceId: string,
  dependencies?: (string | Class)[]
): (target: Class) => void

/** Inject a service using the field name as the service ID. */
export function inject(target: Object, fieldName: string): void
/** Inject a service by ID or class. */
export function inject(
  serviceKey: string | Class
): (target: any, fieldName: string) => void

export function resolve<K extends keyof ServiceMap & string>(
  serviceKey: K
): ServiceMap[K]
export function resolve<C extends Class>(serviceKey: C): InstanceType<C>
export function resolve(serviceKey: string): any

/** Return the registered service ID or the class name. */
export function getServiceId(serviceKey: string | Class): string
