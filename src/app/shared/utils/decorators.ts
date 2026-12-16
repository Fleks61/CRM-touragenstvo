// Лаб. №4: декораторы. Требуется "experimentalDecorators": true в tsconfig.json

/** Декоратор метода: пишет в консоль вызов метода и его аргументы */
export function Log(): MethodDecorator {
  return (target: object, key: string | symbol, descriptor: PropertyDescriptor) => {
    const original = descriptor.value as (...args: unknown[]) => unknown;
    descriptor.value = function (this: unknown, ...args: unknown[]) {
      console.debug(`[${target.constructor.name}.${String(key)}]`, ...args);
      return original.apply(this, args);
    };
    return descriptor;
  };
}

/** Декоратор класса: запрещает добавлять новые свойства экземпляру-прототипу */
export function Sealed(constructorFn: Function): void {
  Object.seal(constructorFn);
  Object.seal(constructorFn.prototype);
}
